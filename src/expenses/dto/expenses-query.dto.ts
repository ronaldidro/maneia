import { PaginatedQueryDto } from '@/common/dto/pagination.dto';
import { SortDto } from '@/common/dto/sort.dto';
import { IntersectionType } from '@nestjs/swagger';
import { IsIn, IsOptional } from 'class-validator';

const SORT_FIELDS = [
  'description',
  'amount',
  'expensedAt',
  'createdAt',
] as const;

export class ExpensesQueryDto extends IntersectionType(
  PaginatedQueryDto,
  SortDto,
) {
  @IsOptional()
  @IsIn(SORT_FIELDS)
  sortField?: string = 'expensedAt';
}
