"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const zod_1 = require("zod");
const validate = (schema) => {
    return (req, res, next) => {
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
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                return res.status(400).json({
                    error: 'Validation failed',
                    details: error.format(),
                });
            }
            next(error);
        }
    };
};
exports.validate = validate;
//# sourceMappingURL=validate.js.map