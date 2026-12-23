import { Request,Response,NextFunction } from "express";
import jwt from 'jsonwebtoken';
import { UnauthroizeError } from "../../exceptions/UnauthroizeError.js";
import { PayloadJWT } from "../../models/security/PayloadJWT.js";
import { sessionStorage } from "../../redis/RedisClients.js";

const SECRET_KEY = process.env.SECRET_KEY;

export const authenticate = async (req:Request,res:Response,next:NextFunction) =>{
    //Get the header from the request
    const authHeader = req.headers['authorization'];

    if(!authHeader){
        return next(new UnauthroizeError("No Token Provided"));
    }else if(!authHeader!.startsWith('Bearer ')){
        return next(new UnauthroizeError("Bad Token Provided"));
    }
    try {
        //Get the token from the header
        const token = authHeader?.split(' ')[1];

        const storedUser = await sessionStorage.hGetAll(`sessionToken:${token}`);
        const decoded = jwt.verify(token!,SECRET_KEY!) as PayloadJWT;

        if(Object.keys(storedUser).length === 0){
            return next(new UnauthroizeError('The Token Provided does not exists'));
        }

        if(storedUser.userId !== decoded.userId.toString()){
            return next(new UnauthroizeError('The token provided does not belong to the user'));
        }

        res.locals.userId = storedUser.userId;
        res.locals.isAdmin = Boolean(storedUser.isAdmin);
        res.locals.isShopOwner = Boolean(storedUser.isShopOwner);
        
        return next();
    } catch (error) {
        return next(error);
    }
}

export const authorizeAdmin = (req:Request,res:Response,next:NextFunction) =>{
    if(!res.locals.isAdmin){
        return next(new UnauthroizeError('Access denied'))
    }

    return next();
}

export const authorizeShopOwner = (req:Request,res:Response,next:NextFunction) =>{
    if(!res.locals.isShopOwner){
        return next(new UnauthroizeError('Access denied'))
    }

    return next();
}