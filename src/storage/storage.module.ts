import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { GoogleModule } from '@/google/google.module';
import { StorageService } from '@/storage/storage.service';
import { DriveService } from '@/storage/drive.service';
import { StorageConsumer } from '@/storage/storage.consumer';

@Module({
  imports: [BullModule.registerQueue({ name: 'filer' }), GoogleModule],
  providers: [StorageService, DriveService, StorageConsumer],
  exports: [StorageService],
})
export class StorageModule {}
