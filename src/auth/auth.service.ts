import {
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { I18nService } from '@nestjs/i18n';
import * as bcrypt from 'bcrypt';
import {
  AbilityBuilder,
  createMongoAbility,
  ExtractSubjectType,
  InferSubjects,
  MongoAbility,
  MongoQuery,
} from '@casl/ability';
import { Action } from '@/common/enum/action.enum';
import { UsersService } from '@/users/users.service';
import { User } from '@/users/entities/user.entity';
import { Group } from '@/groups/entities/group.entity';
import { Expense } from '@/expenses/entities/expense.entity';
import { Payment } from '@/payments/entities/payment.entity';
import { Notification } from '@/notifications/entities/notification.entity';
import { Membership } from '@/memberships/entities/membership.entity';

type Subjects =
  | InferSubjects<
      | typeof Group
      | typeof Membership
      | typeof User
      | typeof Expense
      | typeof Payment
      | typeof Notification
    >
  | 'all';

export type AppAbility = MongoAbility<[Action, Subjects]>;

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly i18nService: I18nService,
  ) {}

  async signIn(email: string, pass: string): Promise<{ accessToken: string }> {
    const user = await this.usersService.findBy('email', email);

    if (!user || !(await this.comparePassword(pass, user.password))) {
      throw new UnauthorizedException(this.i18nService.t('auth.unauthorized'));
    }

    return { accessToken: await this.jwtService.signAsync({ sub: user.id }) };
  }

  async comparePassword(password: string, encrypted: string): Promise<boolean> {
    return await bcrypt.compare(password, encrypted);
  }

  async hashedPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt();
    return await bcrypt.hash(password, salt);
  }

  checkAbility(user: User, action: Action, subject: Subjects): void {
    const ability = this.createAbility(user);
    if (ability.cannot(action, subject)) throw new ForbiddenException();
  }

  private createAbility(user: User) {
    const { can, build } = new AbilityBuilder<AppAbility>(createMongoAbility);

    if (user.isAdmin) can(Action.Manage, 'all');
    else can(Action.Read, 'all');

    can(Action.Update, User, { id: user.id });
    can(Action.Delete, User, { id: user.id });

    can(Action.Update, Group, { 'user.id': user.id } as MongoQuery);
    can(Action.Delete, Group, { 'user.id': user.id } as MongoQuery);

    can(Action.Delete, Expense, { 'user.id': user.id } as MongoQuery);

    can(Action.Delete, Payment, { 'user.id': user.id } as MongoQuery);

    can(Action.Update, Notification, { 'user.id': user.id } as MongoQuery);
    can(Action.Delete, Notification, { 'user.id': user.id } as MongoQuery);

    return build({
      detectSubjectType: (item) =>
        item.constructor as ExtractSubjectType<Subjects>,
    });
  }
}
