import { t } from '@nestjs/i18n';
import { Entity, Column, OneToMany } from 'typeorm';
import { Exclude, Expose } from 'class-transformer';
import { BaseEntity } from '@/common/base.entity';
import { Role } from '@/common/enum/role.enum';
import { Expense } from '@/expenses/entities/expense.entity';
import { ExpenseDetail } from '@/expenses/entities/detail.entity';
import { Group } from '@/groups/entities/group.entity';
import { Membership } from '@/memberships/entities/membership.entity';
import { Payment } from '@/payments/entities/payment.entity';
import { Notification } from '@/notifications/entities/notification.entity';

@Entity({ name: 'users' })
export class User extends BaseEntity {
  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  @Exclude()
  password: string;

  @Column({ type: 'enum', enum: Role })
  role: Role;

  @OneToMany(() => Group, (group) => group.user)
  groups: Group[];

  @OneToMany(() => Membership, (membership) => membership.user)
  memberships: Membership[];

  @OneToMany(() => Expense, (expense) => expense.user)
  expenses: Expense[];

  @OneToMany(() => ExpenseDetail, (debt) => debt.user)
  debts: ExpenseDetail[];

  @OneToMany(() => Payment, (payment) => payment.user)
  createdPayments: Payment[];

  @OneToMany(() => Payment, (payment) => payment.payer)
  receivedPayments: Payment[];

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications: Notification[];

  @Expose()
  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  @Expose()
  get status(): string {
    return this.deletedAt ? t('entities.deleted') : t('entities.active');
  }

  get isAdmin(): boolean {
    return this.role === Role.Admin;
  }
}
