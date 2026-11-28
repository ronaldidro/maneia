import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentsService } from '@/payments/payments.service';
import { PaymentsController } from '@/payments/payments.controller';
import { Payment } from '@/payments/entities/payment.entity';
import { PaymentSubscriber } from '@/payments/payment.subscriber';
import { ReportsModule } from '@/reports/reports.module';
import { AuthModule } from '@/auth/auth.module';
import { StorageModule } from '@/storage/storage.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Payment]),
    ReportsModule,
    AuthModule,
    StorageModule,
  ],
  controllers: [PaymentsController],
  providers: [PaymentSubscriber, PaymentsService],
  exports: [PaymentsService],
})
export class PaymentsModule {}
