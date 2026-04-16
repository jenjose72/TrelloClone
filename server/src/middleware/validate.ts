import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';

export const validate = (schema: AnyZodObject) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            console.log(`Validating ${req.method} ${req.url}`);
            const result = schema.parse({
                body: req.body,
                query: req.query,
                params: req.params,
            });
            // ONLY update body, skip query/params
            if (result.body) {
                req.body = result.body;
            }
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                return res.status(400).json({
                    error: 'Validation failed',
                    details: error.format(),
                });
            }
            next(error);
        }
    };
};
