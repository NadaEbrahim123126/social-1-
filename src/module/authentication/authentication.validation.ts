import { z } from "zod";

import { LanguageEnum } from "../../common/enum/security.enum";
import { generalValidationFields } from "../../common/utils/validation";

const credentials = (lang: LanguageEnum) => z.strictObject({
    email: generalValidationFields.email(lang),
    password: generalValidationFields.password(lang),
});

export const login = (lang: LanguageEnum) => z.object({
    body: credentials(lang),
});

export const signup = (lang: LanguageEnum) => z.object({
    body: z.strictObject({
        username: generalValidationFields.username(lang).refine((value) => value.trim().split(/\s+/).length >= 2, {
            message: "Enter first and last name",
        }),
        email: generalValidationFields.email(lang),
        password: generalValidationFields.password(lang),
        confirmPassword: generalValidationFields.confirmPassword(lang),
        phone: generalValidationFields.phone(lang),
    }).refine((data) => data.password === data.confirmPassword, {
        message: "Password and confirm password must match",
        path: ["confirmPassword"],
    }),
});

export const googleSignup = (lang: LanguageEnum) => z.object({
    body: z.strictObject({ idToken: z.string().min(1) }),
});

export const resendConfirmEmail = (lang: LanguageEnum) => z.object({
    body: z.strictObject({ email: generalValidationFields.email(lang) }),
});

export const confirmEmail = (lang: LanguageEnum) => z.object({
    body: z.strictObject({
        email: generalValidationFields.email(lang),
        otp: generalValidationFields.otp(lang),
    }),
});

export const forgotPassword = (lang: LanguageEnum) => z.object({
    body: z.strictObject({ email: generalValidationFields.email(lang) }),
});

export const resetPassword = (lang: LanguageEnum) => z.object({
    body: z.strictObject({
        email: generalValidationFields.email(lang),
        otp: generalValidationFields.otp(lang),
        password: generalValidationFields.password(lang),
        confirmPassword: generalValidationFields.confirmPassword(lang),
    }).refine((data) => data.password === data.confirmPassword, {
        message: "Password and confirm password must match",
        path: ["confirmPassword"],
    }),
});

