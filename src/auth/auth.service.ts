import { Body, Injectable } from '@nestjs/common';
import { BaseUserDto } from './dto/base-user.dto';
import { UserService } from 'src/user/user.service';
import { User } from 'src/user/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private readonly usersService: UserService,
    private jwtService: JwtService,
  ) {}

  async signIn(baseUserDto: BaseUserDto): Promise<{ access_token: string }> {
    const user = await this.usersService.findOne(baseUserDto.username);
    if (!user || user.password !== baseUserDto.password) {
      throw new Error('Invalid credentials');
    }
    const payload = { sub: user.id, username: user.username };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  register(baseUserDto: BaseUserDto): Promise<User> {
    return this.usersRepository.save(baseUserDto);
  }
}
