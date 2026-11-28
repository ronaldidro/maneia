import { Process, Processor } from '@nestjs/bull';
import type { Job } from 'bull';
import { DriveService } from '@/storage/drive.service';

@Processor('filer')
export class StorageConsumer {
  constructor(private readonly driveService: DriveService) {}

  @Process('delete')
  async delete(job: Job<{ fileId: string }>) {
    await this.driveService.delete(job.data.fileId);
  }
}
