import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { I18nService } from '@nestjs/i18n';
import { Repository, UpdateResult } from 'typeorm';
import { CreateGroupDto } from '@/groups/dto/create-group.dto';
import { UpdateGroupDto } from '@/groups/dto/update-group.dto';
import { QueryDto } from '@/common/dto/query.dto';
import { Group } from '@/groups/entities/group.entity';
import { User } from '@/users/entities/user.entity';
import { Action } from '@/common/enum/action.enum';
import { MembershipsService } from '@/memberships/memberships.service';
import { AuthService } from '@/auth/auth.service';

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Group)
    private readonly repository: Repository<Group>,
    private readonly membershipService: MembershipsService,
    private readonly authService: AuthService,
    private readonly i18nService: I18nService,
  ) {}

  async create(createGroupDto: CreateGroupDto, userId: string): Promise<Group> {
    const { members } = createGroupDto;

    const memberships = this.membershipService.createEntities(
      members.concat(userId).map((id) => ({ user: { id } })),
    );

    const group = this.repository.create({
      ...createGroupDto,
      user: { id: userId },
      memberships,
    });

    return await this.repository.save(group);
  }

  async findAll(queryDto: QueryDto, user: User): Promise<Group[]> {
    const builder = this.repository
      .createQueryBuilder('group')
      .leftJoin('group.user', 'owner')
      .loadRelationCountAndMap(
        'group.members',
        'group.memberships',
        'membership',
        (qb) => (user.isAdmin ? qb.withDeleted() : qb),
      );

    if (user.isAdmin) {
      builder
        .withDeleted()
        .leftJoinAndMapMany(
          'group.memberships',
          'memberships',
          'membership',
          'membership.group_id = group.id',
        )
        .leftJoinAndMapOne(
          'membership.user',
          'users',
          'member',
          'member.id = membership.user_id',
        );
    } else {
      builder
        .leftJoin('group.memberships', 'membership')
        .leftJoin('membership.user', 'member')
        .where((qb) => {
          const sq = qb
            .subQuery()
            .select('membership.group_id')
            .from('memberships', 'membership')
            .where('membership.user_id = :userId')
            .getQuery();
          return `group.id IN ${sq}`;
        })
        .setParameter('userId', user.id);
    }

    builder.select([
      'group.id',
      'group.name',
      'group.discordWebhook',
      'group.createdAt',
      'group.deletedAt',
      'owner.id',
      'owner.firstName',
      'owner.lastName',
      'membership.id',
      'membership.budget',
      'membership.createdAt',
      'membership.deletedAt',
      'member.id',
      'member.firstName',
      'member.lastName',
    ]);

    if (queryDto.search)
      builder.andWhere('group.name ILIKE :search', {
        search: `%${queryDto.search.trim()}%`,
      });

    builder.orderBy('group.createdAt', 'DESC');

    return await builder.getMany();
  }

  async findOne(id: string, user: User): Promise<Group> {
    const builder = this.repository
      .createQueryBuilder('group')
      .select(['group.id', 'group.name', 'group.discordWebhook'])
      .leftJoin('group.user', 'owner')
      .addSelect(['owner.id', 'owner.firstName', 'owner.lastName'])
      .leftJoin('group.memberships', 'membership')
      .addSelect(['membership.id'])
      .leftJoin('membership.user', 'member')
      .addSelect(['member.id', 'member.firstName', 'member.lastName'])
      .where('group.id = :id', { id });

    if (user.isAdmin) builder.withDeleted();

    const group = await builder.getOne();

    if (!group)
      throw new NotFoundException(this.i18nService.t('groups.notFound.one'));

    return group;
  }

  async update(
    id: string,
    updateGroupDto: UpdateGroupDto,
    user: User,
  ): Promise<Group> {
    const group = await this.findOne(id, user);

    this.authService.checkAbility(user, Action.Update, group);

    const { members, ...attributes } = updateGroupDto;

    this.repository.merge(group, attributes);

    if (members) {
      group.memberships = members.concat(user.id).map((userId) => {
        const membership = group.memberships.find(
          (membership) => membership.user.id === userId,
        );

        if (membership) return membership;

        return this.membershipService.createEntity({ user: { id: userId } });
      });
    }

    return await this.repository.save(group);
  }

  async remove(id: string, user: User): Promise<Group> {
    const group = await this.findOne(id, user);

    this.authService.checkAbility(user, Action.Delete, group);

    return await this.repository.softRemove(group); // softRemove apply soft deletes to entity and relations
  }

  async restore(id: string, user: User): Promise<UpdateResult> {
    const group = await this.findOne(id, user);

    this.authService.checkAbility(user, Action.Restore, group);

    return await this.repository.restore(id);
  }
}
