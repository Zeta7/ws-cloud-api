import { JwtService } from '@nestjs/jwt';
import { Injectable } from '@nestjs/common';

import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService, private jwtService: JwtService) { }

  async validateUser(username: string, password: string) {
    const user = await this.usersService.findByUsername(username);
    
    if (user && (await this.usersService.validatePassword(user, password))) {
      const userRes: any = user.toJSON();
      delete userRes.password;
      return userRes;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.id };
    return { access_token: this.jwtService.sign(payload) };
  }
}
