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
import { GroupsService } from '@/groups/groups.service';
import { CreateGroupDto } from '@/groups/dto/create-group.dto';
import { UpdateGroupDto } from '@/groups/dto/update-group.dto';
import { User } from '@/users/entities/user.entity';
import { Roles } from '@/decorator/roles.decorator';
import { CurrentUser } from '@/decorator/user.decorator';
import { QueryDto } from '@/common/dto/query.dto';
import { Role } from '@/common/enum/role.enum';
import { I18nUuidPipe } from '@/pipes/i18n-uuid.pipe';

@ApiBearerAuth()
@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  create(@Body() createGroupDto: CreateGroupDto, @CurrentUser() user: User) {
    return this.groupsService.create(createGroupDto, user.id);
  }

  @Get()
  findAll(@Query() queryDto: QueryDto, @CurrentUser() user: User) {
    return this.groupsService.findAll(queryDto, user);
  }

  @Get(':id')
  findOne(@Param('id', I18nUuidPipe) id: string, @CurrentUser() user: User) {
    return this.groupsService.findOne(id, user);
  }

  @Patch(':id')
  update(
    @Param('id', I18nUuidPipe) id: string,
    @Body() updateGroupDto: UpdateGroupDto,
    @CurrentUser() user: User,
  ) {
    return this.groupsService.update(id, updateGroupDto, user);
  }

  @Delete(':id')
  remove(@Param('id', I18nUuidPipe) id: string, @CurrentUser() user: User) {
    return this.groupsService.remove(id, user);
  }

  @Roles(Role.Admin)
  @Patch(':id/restore')
  restore(
    @Param('id', I18nUuidPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.groupsService.restore(id, currentUser);
  }
}
