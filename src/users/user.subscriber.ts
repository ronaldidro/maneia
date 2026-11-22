import {
  DataSource,
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
  UpdateEvent,
} from 'typeorm';
import { User } from '@/users/entities/user.entity';
import { AuthService } from '@/auth/auth.service';

@EventSubscriber()
export class UserSubscriber implements EntitySubscriberInterface<User> {
  constructor(
    dataSource: DataSource,
    private readonly authService: AuthService,
  ) {
    dataSource.subscribers.push(this);
  }

  listenTo() {
    return User;
  }

  async beforeInsert(event: InsertEvent<User>) {
    const user = event.entity;
    user.password = await this.authService.hashedPassword(user.password);
  }

  async beforeUpdate(event: UpdateEvent<User>) {
    const user = event.entity;

    if (user?.password)
      user.password = await this.authService.hashedPassword(
        user.password as string,
      );
  }
}
