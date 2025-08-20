import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateTableProducts1740139195766 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: 'products',
            columns: [
            {
                name: 'id',
                type: 'int',
                isPrimary: true,
                isGenerated: true,
                generationStrategy: 'increment'
            },
            {
                name: 'name',
                type: 'varchar',
                length: '200',
                isNullable: false
            },
            {
                name: 'amount',
                type: 'int',
                isNullable: false
            },
            {
                name: 'description',
                type: 'varchar',
                length: '200',
                isNullable: false
            },
            {
                name: 'url_cover',
                type: 'varchar',
                length: '200',
                isNullable: true
            },
            {
                name: 'branch_id',
                type: 'int',
                isNullable: false
            },
            {
                name: 'value',
                type: 'decimal',
                precision: 10,
                scale: 2,
                isNullable: false
            },
            {
                name: 'brand',
                type: 'varchar',
                length: '100',
                isNullable: false
            },
            {
                name: 'created_at',
                type: 'timestamp',
                default: 'now()'
            },
            {
                name: 'updated_at',
                type: 'timestamp',
                default: 'now()'
            }
            ]
        }))
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('products')
    }

}

