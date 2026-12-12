import { Injectable, NotFoundException } from '@nestjs/common';
import { I18nService } from '@nestjs/i18n';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, UpdateResult } from 'typeorm';
import { User } from '@/users/entities/user.entity';
import { Membership } from '@/memberships/entities/membership.entity';
import { UpdateMembershipDto } from '@/memberships/dto/update-membership.dto';
import { MembershipSummaryDto } from '@/memberships/dto/membership-summary.dto';
import { QueryDto } from '@/common/dto/query.dto';
import { BaseService } from '@/common/base.service';
import { Action } from '@/common/enum/action.enum';
import { AuthService } from '@/auth/auth.service';

@Injectable()
export class MembershipsService extends BaseService<Membership> {
  constructor(
    @InjectRepository(Membership)
    private readonly repository: Repository<Membership>,
    private readonly authService: AuthService,
    private readonly i18nService: I18nService,
  ) {
    super(repository);
  }

  async findOne(id: string, user: User): Promise<Membership> {
    const membership = await this.repository.findOne({
      where: { id },
      withDeleted: user.isAdmin,
    });

    if (!membership)
      throw new NotFoundException(
        this.i18nService.t('groups.membership.notFound'),
      );

    return membership;
  }

  async update(
    id: string,
    updateMembershipDto: UpdateMembershipDto,
    user: User,
  ): Promise<UpdateResult> {
    await this.findOne(id, user);

    return await this.repository.update(id, {
      budget: updateMembershipDto.budget?.toString() ?? null,
    });
  }

  async remove(id: string, user: User): Promise<UpdateResult> {
    const membership = await this.findOne(id, user);

    this.authService.checkAbility(user, Action.Delete, membership);

    return await this.repository.softDelete(id);
  }

  async restore(id: string, user: User): Promise<UpdateResult> {
    const membership = await this.findOne(id, user);

    this.authService.checkAbility(user, Action.Restore, membership);

    return await this.repository.restore(id);
  }

  summaries(
    query?: QueryDto,
    withBudget: boolean = true,
  ): Promise<MembershipSummaryDto[]> {
    const builder = this.repository
      .createQueryBuilder('membership')
      .select(['membership.id AS id', 'membership.budget AS budget'])
      .leftJoin('membership.user', 'member')
      .addSelect([
        'member.id AS "userId"',
        'member.firstName AS "firstName"',
        'member.email AS email',
      ])
      .leftJoin('membership.group', 'group')
      .addSelect(['group.id AS "groupId"', 'group.name AS "groupName"'])
      .leftJoin('member.expenses', 'expense', 'expense.group_id = group.id')
      .addSelect('COALESCE(SUM(expense.amount), 0)', 'total')
      .groupBy('membership.id')
      .addGroupBy('member.id')
      .addGroupBy('group.id');

    if (withBudget) builder.where('membership.budget IS NOT NULL');

    if (query?.user)
      builder.andWhere('membership.user_id = :userId', {
        userId: query.user,
      });

    if (query?.group)
      builder.andWhere('membership.group_id = :groupId', {
        groupId: query.group,
      });

    return builder.getRawMany<MembershipSummaryDto>();
  }

  async summary(
    query: QueryDto,
  ): Promise<{ budget: number; total: number; percent: number }> {
    const summaries = await this.summaries(query, false);
    const summary = summaries[0];
    const response = { budget: 0, total: 0, percent: 0 };

    if (!summary) return response;

    response.budget = Number(summary.budget);
    response.total = Number(summary.total);
    response.percent = response.budget
      ? (response.total / response.budget) * 100
      : 0;

    return response;
  }
}
