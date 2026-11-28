import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';
import { DriveService } from '@/storage/drive.service';

@Injectable()
export class StorageService {
  constructor(
    @InjectQueue('filer')
    private readonly filerQueue: Queue,
    private readonly driveService: DriveService,
  ) {}

  upload(file: Express.Multer.File, fileName: string, folderId: string) {
    return this.driveService.create(file, fileName, folderId);
  }

  find(fileId: string) {
    return this.driveService.get(fileId);
  }

  async remove(fileId: string) {
    await this.filerQueue.add('delete', { fileId });
  }
}
