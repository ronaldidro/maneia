import { SetMetadata } from '@nestjs/common';

export const WITH_NOTIFICATIONS_KEY = 'withNotifications';

export const WithNotifications = () =>
  SetMetadata(WITH_NOTIFICATIONS_KEY, true);
