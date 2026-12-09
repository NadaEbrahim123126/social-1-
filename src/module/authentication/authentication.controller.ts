import { NextFunction, Request, Response, Router } from "express";
import authenticationService from "./authentication.service";
import { responseFormatter, validation } from "../../middleware";
import { IResponse, IUser } from "../../common/interface";
import * as validators from "./authentication.validation";

const router = Router()

router.post("/signup",
    validation(validators.signup),
    responseFormatter(
        async (req: Request, res: Response, next: NextFunction): Promise<IResponse<IUser>> => {
            const data = await authenticationService.signup(req.validate.body)
            return { data, status: 201 }
        }
    ))

router.patch("/confirm-email", validation(validators.confirmEmail),
    responseFormatter(
        async (req: Request, res: Response, next: NextFunction) => {
            await authenticationService.confirmEmail(req.body)
        }
    ))

router.patch("/resend-confirm-email", validation(validators.resendConfirmEmail),
    responseFormatter(
        async (req: Request, res: Response, next: NextFunction) => {
            await authenticationService.resendConfirmEmail(req.body)
        }
    ))

export default router