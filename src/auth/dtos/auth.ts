import { IsEmail, IsNotEmpty } from "class-validator";

export class SigninDTO {
    @IsEmail()
    email: string;

    @IsNotEmpty()
    password: string;
}

export class SignupDTO {
    @IsEmail()
    email: string;

    @IsNotEmpty()
    password: string;

    @IsNotEmpty()
    name: string;
}