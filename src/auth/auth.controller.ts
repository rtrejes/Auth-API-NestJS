import { Body, Controller, Post, Get, Request, UseGuards } from '@nestjs/common';
import { SigninDTO, SignupDTO } from './dtos/auth';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';


@Controller('auth')
export class AuthController {

    constructor (private authService: AuthService) {}

    @Post("Signin")
    async signin(@Body() body: SigninDTO) {
        return this.authService.signin(body);
    }

    @Post("Signup")
    async signup(@Body() body: SignupDTO) {
       return this.authService.signup(body);
    }

    @UseGuards(AuthGuard)
    @Get("me")
    async me(@Request() request) {
        return request.user;
    }
}
