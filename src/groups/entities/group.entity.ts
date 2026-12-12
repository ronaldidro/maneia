import { t } from '@nestjs/i18n';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { Expose } from 'class-transformer';
import { BaseEntity } from '@/common/base.entity';
import { Expense } from '@/expenses/entities/expense.entity';
import { Membership } from '@/memberships/entities/membership.entity';
import { Payment } from '@/payments/entities/payment.entity';
import { User } from '@/users/entities/user.entity';
@Entity({ name: 'groups' })
export class Group extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  discordWebhook?: string;

  @ManyToOne(() => User, (user) => user.groups)
  user: User;

  @OneToMany(() => Membership, (membership) => membership.group, {
    cascade: true,
  })
  memberships: Membership[];

  @OneToMany(() => Expense, (expense) => expense.group)
  expenses: Expense[];

  @OneToMany(() => Payment, (payment) => payment.group)
  payments: Payment[];

  @Expose()
  get status(): string {
    return this.deletedAt ? t('entities.deleted') : t('entities.active');
  }
}
