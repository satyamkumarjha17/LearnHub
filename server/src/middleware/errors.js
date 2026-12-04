import { ZodError } from 'zod';
export function notFound(req,res){res.status(404).json({success:false,message:`Route ${req.method} ${req.originalUrl} not found`});}
export function errorHandler(err,req,res,_next){const status=err.status|| (err instanceof ZodError?400:500);if(status>=500) console.error(err);res.status(status).json({success:false,message:err instanceof ZodError?'Validation failed':(err.message||'Internal server error'),...(err instanceof ZodError?{errors:err.issues.map(x=>({field:x.path.join('.'),message:x.message}))}:{}),...(err.details?{details:err.details}:{})});}
