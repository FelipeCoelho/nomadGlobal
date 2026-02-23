import { IMatchRepository } from '../interfaces/IMatchRepository';

export interface GlobalPlayerStats {
  player: string;
  totalKills: number;
  totalDeaths: number;
  matchesPlayed: number;
  matchesWon: number;
  perfectGames: number;
  rampages: number;
}

export class GetGlobalRankingUseCase {
  constructor(private matchRepository: IMatchRepository) {}

  async execute(): Promise<GlobalPlayerStats[]> {
    const matches = await this.matchRepository.getAllMatches();
    const globalStats = new Map<string, GlobalPlayerStats>();

    for (const match of matches) {
      if (!match.kills) continue;

      const matchStats = new Map<string, { kills: number; deaths: number }>();
      const killTimestamps = new Map<string, Date[]>();

      for (const kill of match.kills) {
        if (kill.killer !== '<WORLD>') {
          const killerStats = matchStats.get(kill.killer) || { kills: 0, deaths: 0 };
          killerStats.kills++;
          matchStats.set(kill.killer, killerStats);

          if (!killTimestamps.has(kill.killer)) {
            killTimestamps.set(kill.killer, []);
          }
          killTimestamps.get(kill.killer)!.push(kill.timestamp);
        }

        const victimStats = matchStats.get(kill.victim) || { kills: 0, deaths: 0 };
        victimStats.deaths++;
        matchStats.set(kill.victim, victimStats);
      }

      let winner: string | null = null;
      let maxKills = 0;
      matchStats.forEach((stats, player) => {
        if (stats.kills > maxKills) {
          maxKills = stats.kills;
          winner = player;
        }
      });

      matchStats.forEach((stats, player) => {
        const global = this.getOrCreateGlobalStats(globalStats, player);
        global.totalKills += stats.kills;
        global.totalDeaths += stats.deaths;
        global.matchesPlayed++;

        if (player === winner) {
          global.matchesWon++;
          if (stats.deaths === 0 && stats.kills > 0) {
            global.perfectGames++;
          }
        }

        const timestamps = killTimestamps.get(player) || [];
        if (this.hasRampage(timestamps)) {
          global.rampages++;
        }
      });
    }

    return Array.from(globalStats.values())
      .sort((a, b) => b.totalKills - a.totalKills);
  }

  private getOrCreateGlobalStats(map: Map<string, GlobalPlayerStats>, player: string): GlobalPlayerStats {
    if (!map.has(player)) {
      map.set(player, {
        player,
        totalKills: 0,
        totalDeaths: 0,
        matchesPlayed: 0,
        matchesWon: 0,
        perfectGames: 0,
        rampages: 0
      });
    }
    return map.get(player)!;
  }

  private hasRampage(timestamps: Date[]): boolean {
    for (let i = 0; i < timestamps.length - 4; i++) {
      const firstKill = timestamps[i].getTime();
      const fifthKill = timestamps[i + 4].getTime();
      if ((fifthKill - firstKill) <= 60000) {
        return true;
      }
    }
    return false;
  }
}
