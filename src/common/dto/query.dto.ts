import { IsDateString, IsOptional, IsString, IsUUID } from 'class-validator';

export class QueryDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsUUID()
  group?: string;

  @IsOptional()
  @IsUUID()
  user?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;
}
