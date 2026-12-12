import { Body, Controller, Delete, Param, Patch } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { MembershipsService } from '@/memberships/memberships.service';
import { UpdateMembershipDto } from '@/memberships/dto/update-membership.dto';
import { User } from '@/users/entities/user.entity';
import { Role } from '@/common/enum/role.enum';
import { Roles } from '@/decorator/roles.decorator';
import { CurrentUser } from '@/decorator/user.decorator';
import { I18nUuidPipe } from '@/pipes/i18n-uuid.pipe';

@ApiBearerAuth()
@Controller('memberships')
export class MembershipsController {
  constructor(private readonly membershipsService: MembershipsService) {}

  @Patch(':id')
  update(
    @Param('id', I18nUuidPipe) id: string,
    @Body() updateMembershipDto: UpdateMembershipDto,
    @CurrentUser() user: User,
  ) {
    return this.membershipsService.update(id, updateMembershipDto, user);
  }

  @Roles(Role.Admin)
  @Delete(':id')
  remove(@Param('id', I18nUuidPipe) id: string, @CurrentUser() user: User) {
    return this.membershipsService.remove(id, user);
  }

  @Roles(Role.Admin)
  @Patch(':id/restore')
  restore(@Param('id', I18nUuidPipe) id: string, @CurrentUser() user: User) {
    return this.membershipsService.restore(id, user);
  }
}
