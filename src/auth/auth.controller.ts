import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from '@/auth/auth.service';
import { SignInDto } from '@/auth/dto/sign-in.dto';
import { Public } from '@/decorator/public.decorator';
import { CurrentUser } from '@/decorator/user.decorator';
import { WithNotifications } from '@/decorator/notifications.decorator';
import { User } from '@/users/entities/user.entity';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('sign-in')
  signIn(@Body() signInDto: SignInDto) {
    return this.authService.signIn(signInDto.email, signInDto.password);
  }

  @ApiBearerAuth()
  @WithNotifications()
  @Get('me')
  getProfile(@CurrentUser() user: User) {
    return user;
  }
}
