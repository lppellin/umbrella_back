import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class AddUrlCoverToUsers1747766325811 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn('users', new TableColumn({
            name: 'url_cover',
            type: 'varchar',
            length: '200',
            isNullable: true,
        }));
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn('users', 'url_cover');
    }
}
