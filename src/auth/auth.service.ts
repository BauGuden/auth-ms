import { Injectable } from '@nestjs/common';
import { RegisterUserDto, LoginUserDto } from './dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { JwtService } from '@nestjs/jwt';
import e from 'express';
import { envs } from 'src/config';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class AuthService {

  constructor(private readonly jwtService: JwtService) {
    // super();
  }

  async register(registerUserDto: RegisterUserDto) {
    return { registerUserDto };
  }

  async login(loginUserDto: LoginUserDto) {
    return { loginUserDto };
  }

  async verify(token: string) {
    try {
      const { sub: _, iat: __, exp: ___, ...user } = this.jwtService.verify(token, {
        secret: envs.jwtSecret,
      });

      return {
        user: user,
        token: this.signJwt(user),
      }
    } catch (error) {
      throw new RpcException({
        status: 400,
        message: error.message,
      })
    }
  }

  signJwt(payload: JwtPayload) {
    return this.jwtService.sign(payload);
  }

}
