import { EmailSubjectEnum, ProviderEnum } from "../../common/enum";
import { BadRequestException, ConflictRequestException, NotFoundException } from "../../common/exception";
import { UserEmailKey, UserEmailTrailsKey } from "../../common/utils/email/send.email";
import { emailEvent } from "../../common/utils/email/email.event";
import { createOtp } from "../../common/utils/otp";
import { CacheService, cacheService } from "../../common/service/cashe.service";
import { UserRepository } from "../../common/repository";
import { encryption, hash, compare } from "../../common/security";
import { SignupDto } from "./dto/authentication.dto";
import { IUser } from "../../common/interface";

export class AuthenticationService {
    private userRepository: UserRepository;
    private cacheService: CacheService;

    constructor() {
        console.log("IN");
        this.cacheService = cacheService;
        this.userRepository = new UserRepository();
    }

    async senEmailOtp({ email, subject, expiresIn = 120, maxTrails = 3, blockInSeconds = 300 }: {
        email: string,
        subject: EmailSubjectEnum,
        expiresIn?: number,
        maxTrails?: number,
        blockInSeconds?: number
    }): Promise<void> {

        const existOtpTTl = await this.cacheService.ttl({ key: UserEmailKey({ email, subject }) })
        if (existOtpTTl > 0) {
            throw new ConflictRequestException('Sorry we cannot create new otp until existing one become expired please try again later')
        }

        const oldTrails = Number(await this.cacheService.get({ key: UserEmailTrailsKey({ email, subject }) }) ?? 0);
        if (oldTrails >= maxTrails) {
            throw new BadRequestException("Max otp trails reached")
        }

        const code = createOtp()
        await this.cacheService.set({
            key: UserEmailKey({ email, subject }),
            ttl: expiresIn,
            value: await hash(code.toString())
        })

        const currentTrails = await this.cacheService.incrBy({ key: UserEmailTrailsKey({ email, subject }) });
        if (currentTrails == maxTrails) {
            await this.cacheService.expire({ key: UserEmailTrailsKey({ email, subject }), ttl: blockInSeconds })
        }

        emailEvent.emit("sendEmail", {
            recipients: { to: [email] },
            subject,
            data: { code }
        })
    }

    async signup({ username, email, password, phone }: SignupDto['body']): Promise<IUser> {
        const duplicatedAccount = await this.userRepository.findOne({ filter: { email } })
        if (duplicatedAccount) throw new ConflictRequestException("Email Exist")

        const account = await this.userRepository.createOne({
            data: {
                username,
                email,
                phone: await encryption(phone),
                password: await hash(password)
            }
        })
        await this.senEmailOtp({ email, subject: EmailSubjectEnum.CONFIRM_EMAIL })

        return account
    }

    async confirmEmail({ otp, email }: { otp: string, email: string }): Promise<void> {
        const account = await this.userRepository.findOne({
            filter: {
                email,
                provider: ProviderEnum.SYSTEM,
                confirmEmail: { $exists: false }
            }
        })
        if (!account) throw new NotFoundException("Email not exist")

        const hashOtp = await this.cacheService.get({
            key: UserEmailKey({ email, subject: EmailSubjectEnum.CONFIRM_EMAIL }),
        })
        if (!hashOtp || !await compare(otp, hashOtp as string)) {
            throw new ConflictRequestException("Invalid otp")
        }

        account.confirmEmail = new Date()
        await account.save()

        await this.cacheService.del({
            key: UserEmailKey({ email, subject: EmailSubjectEnum.CONFIRM_EMAIL })
        })
    }
    async resendConfirmEmail({ email }: { email: string }): Promise<void> {
        const account = await this.userRepository.findOne({
            filter: {
                email,
                provider: ProviderEnum.SYSTEM,
                confirmEmail: { $exists: false }
            }
        })
        if (!account) throw new NotFoundException("Email not exist")

        await this.senEmailOtp({ email, subject: EmailSubjectEnum.CONFIRM_EMAIL })
    }
}




  //async signup({ email, password, phone, username }: SignupDto['body']): Promise<any> {

     //const userExist = await this.userRepository.findOne({
       //  filter: { email },
         //projection: { email: 1 },
        //}) 

     //console.log({userExist});
     //if (userExist) {
     //}

     //if (userExist) {
       //  throw new ConflictRequestException("Email exist")
     //}
    

    //const account = await this.userRepository.createOne({
      //  data: { email,
        //     password: await hash(password),
          //    phone: await encryption(phone),
            //   username
             //},
        //options: { validateBeforeSave: true }
   // })

    
    //return account
//}

export default new AuthenticationService();