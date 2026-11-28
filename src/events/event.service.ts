import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreateMailer } from '@/mailer/create-mailer';
import { MailProcess, MailTemplate } from '@/mailer/interfaces';
import { NotificationsService } from '@/notifications/notifications.service';
import { CreateNotificationDto } from '@/notifications/dto/create-notification.dto';
import { NotificationSeverity } from '@/notifications/enum/notification.enum';
import { NotifierService } from '@/notifier/notifier.service';
import { DiscordWebhookPayload } from '@/notifier/interfaces';
import { MailerService } from '@/mailer/mailer.service';

@Injectable()
export class EventService {
  private readonly isPrdEnv: boolean;

  constructor(
    private readonly mailerService: MailerService,
    private readonly notificationsService: NotificationsService,
    private readonly notifierService: NotifierService,
    configService: ConfigService,
  ) {
    this.isPrdEnv = configService.getOrThrow<boolean>('env.is_prd');
  }

  async sendMail<T extends MailTemplate>(
    process: MailProcess,
    mailer: CreateMailer<T>,
  ) {
    if (this.isPrdEnv) await this.mailerService.send(process, mailer);
  }

  async createNotification(
    notification: CreateNotificationDto,
    severity: NotificationSeverity,
  ) {
    await this.notificationsService.create(notification, severity);
  }

  async sendNotification(webhookUrl: string, payload: DiscordWebhookPayload) {
    if (this.isPrdEnv)
      await this.notifierService.sendDiscord(webhookUrl, payload);
  }
}
