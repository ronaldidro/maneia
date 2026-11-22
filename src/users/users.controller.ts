import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from '@/users/users.service';
import { CreateUserDto } from '@/users/dto/create-user.dto';
import { UpdateUserDto } from '@/users/dto/update-user.dto';
import { UsersQueryDto } from '@/users/dto/users-query.dto';
import { UpdatePasswordDto } from '@/users/dto/update-password.dto';
import { User } from '@/users/entities/user.entity';
import { Roles } from '@/decorator/roles.decorator';
import { CurrentUser } from '@/decorator/user.decorator';
import { Role } from '@/common/enum/role.enum';
import { I18nUuidPipe } from '@/pipes/i18n-uuid.pipe';

@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Roles(Role.Admin)
  @Post()
  create(
    @Body() createUserDto: CreateUserDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.usersService.create(createUserDto, currentUser);
  }

  @Get()
  findAll(@Query() usersQuery: UsersQueryDto, @CurrentUser() user: User) {
    return this.usersService.findAll(usersQuery, user);
  }

  @Get(':id')
  findOne(@Param('id', I18nUuidPipe) id: string) {
    return this.usersService.findOne(id);
  }

  @Patch('password')
  updatePassword(
    @Body() updatePasswordDto: UpdatePasswordDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.usersService.updatePassword(updatePasswordDto, currentUser);
  }

  @Patch(':id')
  update(
    @Param('id', I18nUuidPipe) id: string,
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.usersService.update(id, updateUserDto, currentUser);
  }

  @Roles(Role.Admin)
  @Delete(':id')
  remove(
    @Param('id', I18nUuidPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.usersService.remove(id, currentUser);
  }

  @Roles(Role.Admin)
  @Patch(':id/restore')
  restore(
    @Param('id', I18nUuidPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.usersService.restore(id, currentUser);
  }
}
