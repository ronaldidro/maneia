import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { I18nService } from '@nestjs/i18n';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, Repository, UpdateResult } from 'typeorm';
import { CreateUserDto } from '@/users/dto/create-user.dto';
import { UpdateUserDto } from '@/users/dto/update-user.dto';
import { FindUserOptions, UsersQueryDto } from '@/users/dto/users-query.dto';
import { UpdatePasswordDto } from '@/users/dto/update-password.dto';
import { User } from '@/users/entities/user.entity';
import { AuthService } from '@/auth/auth.service';
import { Action } from '@/common/enum/action.enum';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private repository: Repository<User>,

    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,

    private readonly i18nService: I18nService,
  ) {}

  async create(createUserDto: CreateUserDto, currentUser: User): Promise<User> {
    this.authService.checkAbility(currentUser, Action.Create, User);

    const user = this.repository.create(createUserDto);

    return await this.repository.save(user);
  }

  async findAll(query: UsersQueryDto, user: User): Promise<User[]> {
    let where = {};
    let withDeleted = false;

    if (query.role) where = { role: query.role };
    if (user.isAdmin) withDeleted = true;

    return await this.repository.find({
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        createdAt: true,
        deletedAt: true,
      },
      where,
      withDeleted,
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(
    id: string,
    {
      withDeleted = false,
      withNotifications = false,
      withPassword = false,
    }: FindUserOptions = {},
  ): Promise<User> {
    const builder = this.repository
      .createQueryBuilder('user')
      .select([
        'user.id',
        'user.firstName',
        'user.lastName',
        'user.email',
        'user.role',
      ])
      .where('user.id = :id', { id });

    if (withDeleted) builder.withDeleted();

    if (withPassword) builder.addSelect('user.password');

    if (withNotifications)
      builder.loadRelationCountAndMap(
        'user.notificationsCount',
        'user.notifications',
        'notification',
        (qb) => qb.where('notification.isRead = :isRead', { isRead: false }),
      );

    const user = await builder.getOne();

    if (!user)
      throw new NotFoundException(this.i18nService.t('users.notFound'));

    return user;
  }

  async findBy(key: keyof User, value: string): Promise<User | null> {
    return await this.repository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where({ [key]: value })
      .getOne();
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
    currentUser: User,
  ): Promise<User> {
    const user = await this.findOne(id, { withDeleted: true });

    this.authService.checkAbility(currentUser, Action.Update, user);

    this.repository.merge(user, updateUserDto);

    return await this.repository.save(user);
  }

  async updatePassword(
    updatePasswordDto: UpdatePasswordDto,
    currentUser: User,
  ): Promise<User> {
    const isMatch = await this.authService.comparePassword(
      updatePasswordDto.current,
      currentUser.password,
    );

    if (!isMatch)
      throw new UnprocessableEntityException(
        this.i18nService.t('users.invalidPassword'),
      );

    currentUser.password = updatePasswordDto.renewed;

    return await this.repository.save(currentUser);
  }

  async remove(id: string, currentUser: User): Promise<DeleteResult> {
    const user = await this.findOne(id);

    this.authService.checkAbility(currentUser, Action.Delete, user);

    return await this.repository.softDelete(id);
  }

  async restore(id: string, currentUser: User): Promise<UpdateResult> {
    const user = await this.findOne(id, { withDeleted: true });

    this.authService.checkAbility(currentUser, Action.Restore, user);

    return await this.repository.restore(id);
  }
}
