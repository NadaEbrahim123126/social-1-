import { z } from "zod";
import mongoose from "mongoose";
import { LanguageEnum } from "../enum";


export const translateObj = {
    username: {
        ar: "عفوا لا يمكن ادخال اسم المستخدم اقل من حرفين",
        en: "minimum username length is 2 char"
    }
};


const matchFields = ({ original, copy, data, ctx, lang }: { original: string; copy: string; data: any; ctx: z.RefinementCtx; lang: LanguageEnum }) => {
    if (data[original] !== data[copy]) {
        ctx.addIssue({
            code: "custom",
            path: [copy],
            message: lang === LanguageEnum.AR
                ? `فشل التطابق بين' ${original} و ${copy}`
                : `fail to match between ${original} and ${copy}`
        });
    }
};

export const generalValidationFields = {
    matchFields,
    email: (lang: LanguageEnum) => z.email(),
    otp: (lang: LanguageEnum) =>
         z.string().regex(/^\d{6}$/, { error: "invalid code" }),
     password: (lang: LanguageEnum) =>
        z.string().regex(
         /^(?=.*[a-z])(?=.*\s{0,})(?=.*[A-Z])(?=.*\d)(?=.*[!@#_$%^&*()]).{8,16}$/
         ),
         confirmPassword: (lang: LanguageEnum) => z.string().min(1, { message: "confirm password is required" }),
    username: (lang: LanguageEnum) =>
         z.string().min(2, {
            message:
              lang === LanguageEnum.AR
               ? translateObj.username.ar
             : translateObj.username.en,
         }),
    phone: (lang: LanguageEnum) => z.e164(),
    id: (lang: LanguageEnum) =>
         z.string().refine(
           (data) => {
              return mongoose.Types.ObjectId.isValid(data);
             },
            { message: "invalid Id format" }
          ),
     file: (lang: LanguageEnum) =>
         z.strictObject({
            fieldname: z.string(),
             originalname: z.string(),
            encoding: z.string(),
            mimetype: z.string(),
            buffer: z.instanceof(Buffer),
            size: z.number(),
          path: z.string(),
       }),
};