import { FACEBOOK, INSTAGRAM, TWITTER } from "../../../config";
import { EmailSubjectEnum } from "../../enum/email.enum";

export const templates = {
    [EmailSubjectEnum.CONFIRM_EMAIL]:({ code, title }:{ code: string , title: string}) =>{
    return `<!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css">
        <style type="text/css">
            body {
                background-color: #888888;
                margin: 0;
                padding: 0;
                font-family: Arial, sans-serif;
            }
        </style>
    </head>

    <body style="margin:0; padding:0;">
        <table border="0" width="100%" style="margin:auto; padding:30px; background-color:#f3f3f3;">
            <tr>
                <td>
                    <table border="0" width="100%" style="margin:auto; background-color:#ffffff; padding:30px;">
                        <tr>
                            <td style="text-align:center;">
                                <h1 style="color:#639E2B;">${title}</h1>
                            </td>
                        </tr>

                        <tr>
                            <td style="padding:20px; text-align:center;">
                                <p style="font-size:16px; color:#333333;">
                                    Thank you for registering with Social App!
                                </p>

                                <p style="font-size:15px; color:#555555;">
                                    Use the following code to verify your email address:
                                </p>

                                <h2 style="color:#639E2B; letter-spacing:5px;">
                                    ${code}
                                </h2>

                                <p style="font-size:14px; color:#777777;">
                                    If you didn't create an account, please ignore this email.
                                </p>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <div style="margin-top:20px; text-align:center;">

                                    <a href="${INSTAGRAM}"
                                       style="text-decoration:none; margin:10px;">
                                        <span class="fa fa-facebook"></span>
                                        <img width="50" height="50"
                                             src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                                             alt="Facebook">
                                    </a>

                                    <a href="${FACEBOOK}"
                                       style="text-decoration:none; margin:10px;">
                                        <span class="fa fa-instagram"></span>
                                        <img width="50" height="50"
                                             src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                                             alt="Instagram">
                                    </a>

                                    <a href="${TWITTER}"
                                       style="text-decoration:none; margin:10px;">
                                        <span class="fa fa-twitter"></span>
                                        <img width="50" height="50"
                                             src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
                                             alt="Twitter">
                                    </a>

                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td style="text-align:center; padding:20px; color:#888888; font-size:12px;">
                                &copy; ${new Date().getFullYear()} Social App. All rights reserved.
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>`;
},
    [EmailSubjectEnum.FORGOT_PASSWORD]:({ code, title }: { code:string, title: string}) =>{
    return `<!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css">
        <style type="text/css">
            body {
                background-color: #888888;
                margin: 0;
                padding: 0;
                font-family: Arial, sans-serif;
            }
        </style>
    </head>

    <body style="margin:0; padding:0;">
        <table border="0" width="100%" style="margin:auto; padding:30px; background-color:#f3f3f3;">
            <tr>
                <td>
                    <table border="0" width="100%" style="margin:auto; background-color:#ffffff; padding:30px;">
                        <tr>
                            <td style="text-align:center;">
                                <h1 style="color:#639E2B;">${title}</h1>
                            </td>
                        </tr>

                        <tr>
                            <td style="padding:20px; text-align:center;">
                                <p style="font-size:16px; color:#333333;">
                                    Thank you for registering with Social App!
                                </p>

                                <p style="font-size:15px; color:#555555;">
                                    Use the following code to verify your email address:
                                </p>

                                <h2 style="color:#639E2B; letter-spacing:5px;">
                                    ${code}
                                </h2>

                                <p style="font-size:14px; color:#777777;">
                                    If you didn't create an account, please ignore this email.
                                </p>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <div style="margin-top:20px; text-align:center;">

                                    <a href="${INSTAGRAM}"
                                       style="text-decoration:none; margin:10px;">
                                        <span class="fa fa-facebook"></span>
                                        <img width="50" height="50"
                                             src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                                             alt="Facebook">
                                    </a>

                                    <a href="${FACEBOOK}"
                                       style="text-decoration:none; margin:10px;">
                                        <span class="fa fa-instagram"></span>
                                        <img width="50" height="50"
                                             src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                                             alt="Instagram">
                                    </a>

                                    <a href="${TWITTER}"
                                       style="text-decoration:none; margin:10px;">
                                        <span class="fa fa-twitter"></span>
                                        <img width="50" height="50"
                                             src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
                                             alt="Twitter">
                                    </a>

                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td style="text-align:center; padding:20px; color:#888888; font-size:12px;">
                                &copy; ${new Date().getFullYear()} Social App. All rights reserved.
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>`;
}
}


export const verifyEmailTemplate = ({
    subject,
    ...data
}: { subject: EmailSubjectEnum, code: string, title: string }): string => {
    return templates[subject](data)
}