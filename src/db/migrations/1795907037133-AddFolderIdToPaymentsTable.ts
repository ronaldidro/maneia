import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddFolderIdToPaymentsTable1795907037133 implements MigrationInterface {
  name = 'AddFolderIdToPaymentsTable1795907037133';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "payments" ADD "file_id" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "payments" DROP COLUMN "file_id"`);
  }
}
