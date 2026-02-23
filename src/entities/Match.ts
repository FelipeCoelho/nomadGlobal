import { Entity, PrimaryColumn, Column, OneToMany, CreateDateColumn } from 'typeorm';
import { Kill } from './Kill';

@Entity()
export class Match {
  @PrimaryColumn()
  id: string;

  @CreateDateColumn()
  startedAt: Date;

  @Column({ nullable: true })
  endedAt?: Date;

  @OneToMany(() => Kill, kill => kill.match)
  kills: Kill[];
}
