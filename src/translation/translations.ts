import type auth from '@/translation/es/auth.json';
import type entities from '@/translation/es/entities.json';
import type users from '@/translation/es/users.json';
import type groups from '@/translation/es/groups.json';
import type expenses from '@/translation/es/expenses.json';
import type payments from '@/translation/es/payments.json';
import type notifications from '@/translation/es/notifications.json';
import type validation from '@/translation/es/validation.json';

export interface Translations {
  auth: typeof auth;
  entities: typeof entities;
  users: typeof users;
  groups: typeof groups;
  expenses: typeof expenses;
  payments: typeof payments;
  notifications: typeof notifications;
  validation: typeof validation;
}

declare module '@nestjs/i18n' {
  interface I18nTypes {
    translations: Translations;
  }
}
