import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { google } from 'googleapis';
import { GOOGLE_OAUTH_CLIENT } from '@/google/google.constants';

@Module({
  providers: [
    {
      provide: GOOGLE_OAUTH_CLIENT,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const oauth2Client = new google.auth.OAuth2({
          client_id: configService.getOrThrow<string>('google.client_id'),
          client_secret: configService.getOrThrow<string>(
            'google.client_secret',
          ),
        });

        oauth2Client.setCredentials({
          refresh_token: configService.getOrThrow<string>(
            'google.refresh_token',
          ),
        });

        return oauth2Client;
      },
    },
  ],
  exports: [GOOGLE_OAUTH_CLIENT],
})
export class GoogleModule {}
