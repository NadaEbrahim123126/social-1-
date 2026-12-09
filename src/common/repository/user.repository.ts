import {AnyKeys, CreateOptions, HydratedDocument, Model} from "mongoose";
import { IUser } from "../interface";
import { DatabaseRepository } from "./base.repository";
import { UserModel } from "../../DB/model";

export class UserRepository extends DatabaseRepository<IUser> {
    constructor() {
        super(UserModel);
    }
}