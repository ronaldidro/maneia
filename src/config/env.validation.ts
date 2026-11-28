import { Logger } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  validateSync,
} from 'class-validator';

enum Environment {
  Development = 'dev',
  Production = 'prd',
}

class EnvironmentVariables {
  @IsNotEmpty()
  @IsEnum(Environment)
  NODE_ENV: Environment;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  @Max(65535)
  PORT: number;

  @IsNotEmpty()
  @IsString()
  SECRET: string;

  @IsNotEmpty()
  @IsString()
  ENCRYPTION_KEY: string;

  @IsNotEmpty()
  @IsString()
  APP_NAME: string;

  @IsNotEmpty()
  @IsString()
  ADMIN_PASS: string;

  @IsNotEmpty()
  @IsString()
  CLIENT_URL: string;

  @IsNotEmpty()
  @IsString()
  DATABASE_HOST: string;

  @IsNotEmpty()
  @IsNumber()
  DATABASE_PORT: number;

  @IsNotEmpty()
  @IsString()
  DATABASE_USER: string;

  @IsNotEmpty()
  @IsString()
  DATABASE_PASS: string;

  @IsNotEmpty()
  @IsString()
  DATABASE_NAME: string;

  @IsNotEmpty()
  @IsString()
  QUEUE_HOST: string;

  @IsNotEmpty()
  @IsNumber()
  QUEUE_PORT: number;

  @IsOptional()
  @IsString()
  QUEUE_USER: string;

  @IsOptional()
  @IsString()
  QUEUE_PASS: string;

  @IsNotEmpty()
  @IsString()
  GOOGLE_CLIENT_ID: string;

  @IsNotEmpty()
  @IsString()
  GOOGLE_CLIENT_SECRET: string;

  @IsNotEmpty()
  @IsString()
  GOOGLE_REFRESH_TOKEN: string;

  @IsNotEmpty()
  @IsString()
  MAIL_SENDER: string;

  @IsNotEmpty()
  @IsString()
  PAYMENTS_FOLDER_ID: string;

  @IsNotEmpty()
  @IsString()
  BOARD_USER: string;

  @IsNotEmpty()
  @IsString()
  BOARD_PASS: string;

  @IsNotEmpty()
  @IsString()
  GEMINI_API_KEY: string;

  @IsNotEmpty()
  @IsString()
  GEMINI_MODEL: string;

  @IsNotEmpty()
  @IsString()
  OBSERVE_APP_KEY: string;

  @IsNotEmpty()
  @IsString()
  OBSERVE_APP_SECRET: string;

  @IsNotEmpty()
  @IsString()
  OBSERVE_SERVICE_ID: string;

  @IsNotEmpty()
  @IsString()
  NOTIFIER_DISCORD_WEBHOOK: string;

  @IsNotEmpty()
  @IsString()
  TZ: string;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const logger = new Logger('EnvValidation');
    logger.error(errors.toString());
    process.exit(1);
  }

  return validatedConfig;
}
