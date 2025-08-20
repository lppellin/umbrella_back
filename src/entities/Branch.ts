import { Movement } from './Movement';
import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "./User";
import { Product } from "./Product";

@Entity('branches')
export class Branch {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column({ type: 'varchar', length: 255 })
    street: string;

    @Column({ type: 'varchar', length: 255 })
    neighborhood: string;

    @Column({ type: 'varchar', length: 10 })
    number: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    complement: string;

    @Column({ type: 'varchar', length: 100 })
    city: string;

    @Column({ type: 'varchar', length: 100 })
    state: string;

    @Column({ type: 'varchar', length: 20 })
    zip_code: string;

    @Column({ type: 'varchar', length: 30, nullable: false })
    document: string;

    @Column({ type: 'int', nullable: false })
    user_id: number;

    @OneToOne(() => User, user => user.branch)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @OneToMany(() => Product, product => product.branch, { cascade: true })
    products: Product[];

    @OneToMany(() => Movement, movement => movement.branch, { cascade: true })
    movements: Movement[];

    @CreateDateColumn({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
    updated_at: Date;
}
