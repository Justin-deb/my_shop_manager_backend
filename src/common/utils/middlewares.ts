import { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import EnvVars, { NodeEnvs } from "../constants/env.js";
import { AppError } from "../../exceptions/AppError.js";

export const errorHandler = (err:unknown,_req:Request,res:Response,_next:NextFunction)=>{
    const statusCode = err instanceof AppError ? err.statusCode : 500;
    
    const message = err instanceof Error 
                ? err.message 
                : "Internal server error";

    console.error(err);

    const bodyResponse = {
        message: message,
        ...(EnvVars.NodeEnv !== NodeEnvs.PRODUCTION && {
            stack: err instanceof Error ? err.stack : undefined,
        }),
    }
    
    res.status(statusCode).json(bodyResponse);
}

const allowedOrigins = new Set([
  'http://localhost:3000', //frontend
]);

export const corsMiddleware =  cors({
    origin: (origin, callback) => {
      callback(null, !origin || allowedOrigins.has(origin));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });