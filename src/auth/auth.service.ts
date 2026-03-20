import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { SigninDTO, SignupDTO } from './dtos/auth';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { access } from 'fs';

@Injectable()
export class AuthService {
    constructor(private prismaService: PrismaService, private jwtService: JwtService) { }

    async signin(data: SigninDTO) {
        const user = await this.prismaService.user.findUnique({
            where: {
                email: data.email,
            }
        });

        if (!user) {
            throw new UnauthorizedException("Invalid credentials"); // Ambiguidade na resposta para não revelar se o email ou a senha estão incorretos.
        }

        const passwordMatch = await bcrypt.compare(data.password, user.password);

        if (!passwordMatch) {
            throw new UnauthorizedException("Invalid credentials"); // A mesma ambiguidade do email
        }

        const accessToken = await this.jwtService.signAsync({
            id: user.id,
            name: user.name,
            email: user.email,
        });

        return {
            accessToken,
        };
    }

    async signup(data: SignupDTO) {
        const emailInUse = await this.prismaService.user.findUnique({
            where: {
                email: data.email,
            }
        });

        const hashedPassword = await bcrypt.hash(data.password, 10);

        if (emailInUse) {
            throw new UnauthorizedException("Email already in use");
        }

        const user = await this.prismaService.user.create({
            data: {
                ...data,
                password: hashedPassword,
            }
        });

        return {
            id: user.id,
            name: user.name,
            email: user.email,
        }
    }
}
