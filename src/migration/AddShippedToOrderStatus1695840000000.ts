import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddShippedToOrderStatus1695840000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add 'SHIPPED' to orders_status_enum if it doesn't exist
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_enum
          WHERE enumlabel = 'SHIPPED'
          AND enumtypid = 'orders_status_enum'::regtype
        ) THEN
          ALTER TYPE orders_status_enum ADD VALUE 'SHIPPED';
        END IF;
      END
      $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Postgres doesn't allow removing enum values, so nothing to do here
  }
}
