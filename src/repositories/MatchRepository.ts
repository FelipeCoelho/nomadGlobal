import { Repository } from 'typeorm';
import { Match } from '../entities/Match';
import { Kill } from '../entities/Kill';
import { IMatchRepository } from '../interfaces/IMatchRepository';
import { AppDataSource } from '../database/data-source';

export class MatchRepository implements IMatchRepository {
  private matchRepo: Repository<Match>;
  private killRepo: Repository<Kill>;

  constructor() {
    this.matchRepo = AppDataSource.getRepository(Match);
    this.killRepo = AppDataSource.getRepository(Kill);
  }

  async createMatch(matchId: string, startedAt: Date): Promise<Match> {
    const match = this.matchRepo.create({ id: matchId, startedAt });
    return await this.matchRepo.save(match);
  }

  async endMatch(matchId: string, endedAt: Date): Promise<void> {
    await this.matchRepo.update({ id: matchId }, { endedAt });
  }

  async addKill(kill: Partial<Kill>): Promise<Kill> {
    const newKill = this.killRepo.create(kill);
    return await this.killRepo.save(newKill);
  }

  async getMatchById(matchId: string): Promise<Match | null> {
    return await this.matchRepo.findOne({
      where: { id: matchId },
      relations: ['kills']
    });
  }

  async getAllMatches(): Promise<Match[]> {
    return await this.matchRepo.find({ relations: ['kills'] });
  }
}
