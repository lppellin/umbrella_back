import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateTableDriver1739899642994 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: 'drivers',
            columns: [
            {
                name: 'id',
                type: 'int',
                isPrimary: true,
                isGenerated: true,
                generationStrategy: 'increment'
            },
            {
                name: 'zip_code',
                type: 'varchar',
                length: '20',
                isNullable: false
            },
            {
                name: 'street',
                type: 'varchar',
                length: '255',
                isNullable: false
            },
            {
                name: 'neighborhood',
                type: 'varchar',
                length: '255',
                isNullable: false
            },
            {
                name: 'number',
                type: 'varchar',
                length: '20',
                isNullable: false
            },
            {
                name: 'complement',
                type: 'varchar',
                length: '255',
                isNullable: true
            },
            {
                name: 'state',
                type: 'varchar',
                length: '100',
                isNullable: false
            },
            {
                name: 'city',
                type: 'varchar',
                length: '100',
                isNullable: false
            },
            {
                name: 'document',
                type: 'varchar',
                length: '30',
                isNullable: false
            },
            {
                name: 'user_id',
                type: 'int',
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
        await queryRunner.dropTable('drivers')
    }

}