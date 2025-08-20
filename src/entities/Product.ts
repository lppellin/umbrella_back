import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, JoinColumn, OneToMany } from "typeorm";
import { Branch } from "./Branch";
import { Movement } from "./Movement";

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column({type: 'varchar', length: 200, nullable: false})
    name: string;

    @Column({type: 'int', nullable: false})
    amount: number;

    @Column({type: 'varchar', length: 200, nullable: false})
    description: string;

    @Column({type: 'varchar', length: 200, nullable: true})
    url_cover: string;

    @Column({type: 'int', nullable: false})
    branch_id: number;

    @ManyToOne(() => Branch, branch => branch.products, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'branch_id' })
    branch: Branch;

    @OneToMany(() => Movement, movement => movement.product, { cascade: true })
    movements: Movement[]

    @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
    value: number;

    @Column({ type: 'varchar', length: 100, nullable: false })
    brand: string;

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}