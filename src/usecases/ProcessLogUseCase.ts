import { ILogParser } from '../interfaces/ILogParser';
import { IMatchRepository } from '../interfaces/IMatchRepository';

export class ProcessLogUseCase {
  constructor(
    private logParser: ILogParser,
    private matchRepository: IMatchRepository
  ) {}

  async execute(logContent: string): Promise<void> {
    const parsedLogs = this.logParser.parse(logContent);
    let currentMatchId: string | null = null;

    for (const log of parsedLogs) {
      switch (log.type) {
        case 'match_start':
          if (log.matchId) {
            currentMatchId = log.matchId;
            await this.matchRepository.createMatch(log.matchId, log.timestamp);
          }
          break;

        case 'match_end':
          if (log.matchId) {
            await this.matchRepository.endMatch(log.matchId, log.timestamp);
            currentMatchId = null;
          }
          break;

        case 'kill':
          if (currentMatchId && log.killer && log.victim && log.weapon) {
            await this.matchRepository.addKill({
              matchId: currentMatchId,
              killer: log.killer,
              victim: log.victim,
              weapon: log.weapon,
              timestamp: log.timestamp
            });
          }
          break;
      }
    }
  }
}
