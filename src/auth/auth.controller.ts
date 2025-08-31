import { Body, ClassSerializerInterceptor, Controller, Post, UseInterceptors } from '@nestjs/common';
import { AuthService } from './auth.service';
import { BaseUserDto } from './dto/base-user.dto';
import { Public } from 'src/public/public.decorator';
import { User } from 'src/user/entities/user.entity';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  signIn(@Body() baseUserDto: BaseUserDto): Promise<{ access_token: string }> {
    return this.authService.signIn(baseUserDto);
  }

  @UseInterceptors(ClassSerializerInterceptor)
  @Public()
  @Post('register')
  async register(@Body() baseUserDto: BaseUserDto): Promise<User> {
    const newUser = await this.authService.register(baseUserDto);
    return new User({
      id: newUser.id,
      username: newUser.username,
    });
  }
}
