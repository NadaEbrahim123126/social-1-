import { NextFunction , Request, Response} from "express";
import { LanguageEnum } from "../common/enum";
import { BadRequestException } from "../common/exception";
import { validate, z } from "zod";




type validationSchemaType = (lang: LanguageEnum) => z.ZodType
export const validation = (schema: validationSchemaType) => {
    return (req:Request, res:Response, next:NextFunction): void =>{

        const lang =Number (req.headers[`lang`])  || LanguageEnum.EN
        const validationResult = schema(lang).safeParse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        if (!validationResult.success) {
            throw new BadRequestException("validation error" , validationResult.error.issues)
        }   
        req.validate = validationResult.data
        next()
    }
}