import { Router } from "express";
import * as userAuthController from '../../../controller/security/user/UserAuthController.js';
import * as schemas from '../../../schema/security/AuthSchemas.js';
import { createUser } from "../../../schema/user/UserSchemas.js";
import { validateCookie, validateSchema } from "../../../common/utils/ValidationMiddleware.js";

const userAuthRouter = Router();

userAuthRouter.post('/user/register',
                        validateSchema(createUser),
                        userAuthController.registerUser);

userAuthRouter.post('/user/login',
                        validateSchema(schemas.loginSchema),
                        userAuthController.loginUser);

userAuthRouter.post('/user/refresh/:userId',
                        validateCookie(schemas.refreshSchema),
                        userAuthController.refreshSessionToken);

export default userAuthRouter;