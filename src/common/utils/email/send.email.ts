import { APP_EMAIL, APP_PASSWORD } from "../../../config";
import nodemailer from "nodemailer";
import { BadRequestException } from "../../exception";

export const UserEmailKey = ({ email, subject }: { email: string, subject: string }) => {
    return 'User:${email}::${subject}::OTP'
}
export const UserEmailTrailsKey = ({ email, subject }: { email: string, subject: string }) => {
    return 'User:${email}::${subject}::OTP::Trails'
}

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: APP_EMAIL,
        pass: APP_PASSWORD,
    },
})

export const sendEmail = async ({
    to,
    bcc,
    cc,
    subject,
    text,
    html,
    attachments = [],
}: {
    to?: string[],
    bcc?: string[],
    cc?: string[],
    subject: string,
    text?: string,
    html?: string,
    attachments?: any[]
}): Promise<void> => {
    try {
        if (!to?.length && !bcc?.length && !cc?.length) {
            throw new BadRequestException("Missing email destination")
        }

        if (!text && !html && !attachments?.length) {
            throw new BadRequestException("Missing email content")
        }

        const info = await transporter.sendMail({
            from: '"${APPLICATION_NAME}" <${APP_EMAIL}>',
            to,
            cc,
            bcc,
            subject,
            text,
            html,
            attachments,
        })

        console.log("Email sent:", info.messageId)
    } catch (error) {
        console.log(error)
        throw error
    }
}