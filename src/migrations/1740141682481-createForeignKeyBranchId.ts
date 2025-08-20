import { MigrationInterface, QueryRunner, TableForeignKey } from "typeorm";

export class CreateForeignKeyBranchId1740141682481 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createForeignKey(
            'products',
            new TableForeignKey({
                columnNames: ['branch_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'branches',
                onDelete: 'CASCADE'
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('products');
        const foreignKey = table?.foreignKeys.find(fk => fk.columnNames.includes('branch_id'));
        if (foreignKey) {
          await queryRunner.dropForeignKey('branches', foreignKey);
        }
        await queryRunner.dropTable('branches');
        await queryRunner.dropTable('products');
    }

}
