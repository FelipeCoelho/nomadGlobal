import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Match } from './Match';

@Entity()
export class Kill {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  matchId: string;

  @Column()
  killer: string;

  @Column()
  victim: string;

  @Column()
  weapon: string;

  @CreateDateColumn()
  timestamp: Date;

  @ManyToOne(() => Match, match => match.kills)
  match: Match;
}
