import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn, OneToMany } from "typeorm";
import { User } from "./User";
import { Movement } from "./Movement";

@Entity('drivers')
export class Driver {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column({ type: 'varchar', length: 20, nullable: false })
    zip_code: string;

    @Column({ type: 'varchar', length: 255, nullable: false })
    street: string;

    @Column({ type: 'varchar', length: 255, nullable: false })
    neighborhood: string;

    @Column({ type: 'varchar', length: 20, nullable: false })
    number: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    complement: string;

    @Column({ type: 'varchar', length: 100, nullable: false })
    state: string;

    @Column({ type: 'varchar', length: 100, nullable: false })
    city: string;

    @Column({ type: 'varchar', length: 30, nullable: false })
    document: string;

    @Column({ type: 'int', nullable: false })
    user_id: number;

    @OneToOne(() => User, user => user.driver)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @OneToMany(() => Movement, movement => movement.driver, { cascade: true })
    movements: Movement[];

    @CreateDateColumn({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
    updated_at: Date;
}
