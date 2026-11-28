import { Inject, Injectable } from '@nestjs/common';
import { drive_v3, google } from 'googleapis';
import { Readable } from 'node:stream';
import { GOOGLE_OAUTH_CLIENT } from '@/google/google.constants';

@Injectable()
export class DriveService {
  private readonly drive: drive_v3.Drive;

  constructor(
    @Inject(GOOGLE_OAUTH_CLIENT) oauth2Client: drive_v3.Options['auth'],
  ) {
    this.drive = google.drive({ version: 'v3', auth: oauth2Client });
  }

  async create(
    file: Express.Multer.File,
    fileName: string,
    folderId: string,
  ): Promise<string | null> {
    const response = await this.drive.files.create({
      requestBody: { name: fileName, parents: [folderId] },
      media: {
        mimeType: file.mimetype,
        body: Readable.from(file.buffer),
      },
      fields: 'id',
    });

    return response.data.id ?? null;
  }

  async get(fileId: string): Promise<{ stream: Readable; mimeType: string }> {
    const [meta, media] = await Promise.all([
      this.drive.files.get({ fileId, fields: 'mimeType' }),
      this.drive.files.get(
        { fileId, alt: 'media' },
        { responseType: 'stream' },
      ),
    ]);

    return {
      stream: media.data,
      mimeType: meta.data.mimeType ?? 'application/octet-stream',
    };
  }

  async delete(fileId: string): Promise<void> {
    await this.drive.files.delete({ fileId });
  }
}
