import { ConfigService } from '@nestjs/config';
import { Inject, Injectable } from '@nestjs/common';
import { join } from 'node:path';
import { readFile } from 'node:fs/promises';
import { gmail_v1, google } from 'googleapis';
import MailComposer from 'nodemailer/lib/mail-composer';
import { CreateMailer } from '@/mailer/create-mailer';
import { MailTemplate, MailTemplates } from '@/mailer/interfaces';
import { GOOGLE_OAUTH_CLIENT } from '@/google/google.constants';

@Injectable()
export class GmailService {
  private readonly gmail: gmail_v1.Gmail;

  constructor(
    @Inject(GOOGLE_OAUTH_CLIENT) oauth2Client: gmail_v1.Options['auth'],
    private readonly configService: ConfigService,
  ) {
    this.gmail = google.gmail({ version: 'v1', auth: oauth2Client });
  }

  async send<T extends MailTemplate>(
    mailer: CreateMailer<T>,
  ): Promise<gmail_v1.Schema$Message> {
    const raw = await this.getRawMessage(mailer);

    const result = await this.gmail.users.messages.send({
      userId: 'me',
      requestBody: { raw },
    });

    return result.data;
  }

  private async getRawMessage<T extends MailTemplate>(
    mailer: CreateMailer<T>,
  ): Promise<string> {
    const mail = new MailComposer({
      subject: mailer.subject,
      from: this.configService.get<string>('mailer.sender'),
      to: mailer.to,
      html: await this.getTemplate(mailer.template, mailer.data),
      attachments: mailer.attachments,
    });

    const message = await mail.compile().build();

    return Buffer.from(message)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  }

  private async getTemplate<T extends MailTemplate>(
    name: T,
    data: MailTemplates[T],
  ): Promise<string> {
    let html = await readFile(
      join(__dirname, 'templates', `${name}.html`),
      'utf8',
    );

    const appName = this.configService.get<string>('app.name');
    const url = this.configService.get<string>('client.url');
    const currentYear = new Date().getFullYear();

    const templateData = { ...data, appName, url, currentYear };

    for (const [key, value] of Object.entries(templateData)) {
      html = html.replaceAll(`{{${key}}}`, String(value));
    }

    return html;
  }
}
