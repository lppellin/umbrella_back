import { Column, CreateDateColumn, Entity, JoinColumn, JoinTable, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Branch } from "./Branch"
import { Driver } from "./Driver"

export enum UserProfile {
  DRIVER = "DRIVER",
  BRANCH = "BRANCH",
  ADMIN = "ADMIN",
}

@Entity("users")
export class User {
  @PrimaryGeneratedColumn('increment')
  id: number

  @Column({ type: 'varchar', length: 200, nullable: false })
  name: string

  @Column({ type: 'enum', nullable: false, enum: UserProfile })
  profile: UserProfile

  @Column({ type: 'varchar', length: 150, unique: true, nullable: false })
  email: string

  @Column({ type: 'varchar', length: 150, nullable: false })
  password_hash: string

  @Column({ type: 'varchar', length: 200, nullable: true })
  url_cover: string;

  @Column({ type: 'boolean', default: true })
  status: boolean

  @OneToOne(() => Branch, branch => branch.user, { cascade: true })
  branch: Branch

  @OneToOne(() => Driver, driver => driver.user, { cascade: true })
  driver: Driver

  @CreateDateColumn({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  created_at: Date

  @UpdateDateColumn({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
  updated_at: Date
}