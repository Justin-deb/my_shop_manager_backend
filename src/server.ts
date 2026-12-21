import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import logger from 'jet-logger';
import morgan from 'morgan';
import { corsMiddleware, errorHandler } from "./common/utils/middlewares.js";

import EnvVars, { NodeEnvs } from "./common/constants/env.js";
import router from "./router/Index.js";

/******************************************************************************
                                Setup
******************************************************************************/

const app = express();

app.disable('x-powered-by');

// **** Middleware **** //

// Basic middleware
app.use(express.json({limit:'100kb'}));
app.use(express.urlencoded({ extended: true }));

// Show routes called in console during development
if (EnvVars.NodeEnv === NodeEnvs.DEV) {
  app.use(morgan('dev'));
}

// Security
if (EnvVars.NodeEnv === NodeEnvs.PRODUCTION) {
  app.use(helmet());
}

//Cors security
app.use(corsMiddleware);

// Add APIs, must be after middleware
// app.use(Paths._, BaseRouter);
app.use('/api',router);

// Add error handler
app.use(errorHandler);

/******************************************************************************
                                Export default
******************************************************************************/

export default app;
