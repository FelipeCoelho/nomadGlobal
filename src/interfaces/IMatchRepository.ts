import { Match } from '../entities/Match';
import { Kill } from '../entities/Kill';

export interface IMatchRepository {
  createMatch(matchId: string, startedAt: Date): Promise<Match>;
  endMatch(matchId: string, endedAt: Date): Promise<void>;
  addKill(kill: Partial<Kill>): Promise<Kill>;
  getMatchById(matchId: string): Promise<Match | null>;
  getAllMatches(): Promise<Match[]>;
}
