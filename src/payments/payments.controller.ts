import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  Header,
  StreamableFile,
  UseInterceptors,
  UploadedFile,
  ParseFilePipeBuilder,
  Patch,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes } from '@nestjs/swagger';
import { PaymentsService } from '@/payments/payments.service';
import { CreatePaymentDto } from '@/payments/dto/create-payment.dto';
import { PaymentsQueryDto } from '@/payments/dto/payments-query.dto';
import { User } from '@/users/entities/user.entity';
import { CurrentUser } from '@/decorator/user.decorator';
import { UploadFileDto } from '@/common/dto/upload-file.dto';
import { I18nUuidPipe } from '@/pipes/i18n-uuid.pipe';

@ApiBearerAuth()
@Controller('payments')
export class PaymentsController {
  constructor(private readonly service: PaymentsService) {}

  @Post()
  async create(
    @Body() createPaymentDto: CreatePaymentDto,
    @CurrentUser() user: User,
  ) {
    return this.service.create(createPaymentDto, user);
  }

  @Patch(':id/receipt')
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UploadFileDto })
  uploadReceipt(
    @Param('id', I18nUuidPipe) id: string,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({ fileType: '.(png|jpeg|jpg|webp)' })
        .addMaxSizeValidator({ maxSize: 5 * 1024 * 1024 })
        .build(),
    )
    file: Express.Multer.File,
  ) {
    return this.service.uploadReceipt(id, file);
  }

  @Get()
  findAll(@Query() paymentsQuery: PaymentsQueryDto, @CurrentUser() user: User) {
    return this.service.findAll(paymentsQuery, user);
  }

  @Get(':id/report')
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'attachment; filename="payment.pdf"')
  async findReport(@Param('id', I18nUuidPipe) id: string) {
    const file = await this.service.findReport(id);
    return new StreamableFile(file);
  }

  @Get(':id/receipt')
  async findReceipt(@Param('id', I18nUuidPipe) id: string) {
    const { stream, mimeType } = await this.service.findReceipt(id);
    return new StreamableFile(stream, { type: mimeType });
  }

  @Get(':id')
  findOne(@Param('id', I18nUuidPipe) id: string) {
    return this.service.findOne(id);
  }

  @Delete(':id')
  async remove(
    @Param('id', I18nUuidPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return this.service.remove(id, user);
  }

  @Delete(':id/receipt')
  removeReceipt(@Param('id', I18nUuidPipe) id: string) {
    return this.service.removeReceipt(id);
  }
}
