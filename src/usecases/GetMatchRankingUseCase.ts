import { IMatchRepository } from '../interfaces/IMatchRepository';

export interface PlayerStats {
  player: string;
  kills: number;
  deaths: number;
  favoriteWeapon?: string;
  maxStreak: number;
  perfectGame: boolean;
  rampage: boolean;
}

export class GetMatchRankingUseCase {
  constructor(private matchRepository: IMatchRepository) {}

  async execute(matchId: string): Promise<PlayerStats[]> {
    const match = await this.matchRepository.getMatchById(matchId);
    if (!match || !match.kills) {
      return [];
    }

    const playerStatsMap = new Map<string, PlayerStats>();
    const weaponCount = new Map<string, Map<string, number>>();
    const streaks = new Map<string, number>();
    const killTimestamps = new Map<string, Date[]>();

    for (const kill of match.kills) {
      if (kill.killer !== '<WORLD>') {
        const killerStats = this.getOrCreatePlayerStats(playerStatsMap, kill.killer);
        killerStats.kills++;

        if (!weaponCount.has(kill.killer)) {
          weaponCount.set(kill.killer, new Map());
        }
        const weapons = weaponCount.get(kill.killer)!;
        weapons.set(kill.weapon, (weapons.get(kill.weapon) || 0) + 1);

        streaks.set(kill.killer, (streaks.get(kill.killer) || 0) + 1);

        if (!killTimestamps.has(kill.killer)) {
          killTimestamps.set(kill.killer, []);
        }
        killTimestamps.get(kill.killer)!.push(kill.timestamp);
      }

      const victimStats = this.getOrCreatePlayerStats(playerStatsMap, kill.victim);
      victimStats.deaths++;

      if (kill.killer !== '<WORLD>') {
        streaks.set(kill.victim, 0);
      }

      const currentStreak = streaks.get(kill.killer) || 0;
      if (kill.killer !== '<WORLD>' && currentStreak > (playerStatsMap.get(kill.killer)?.maxStreak || 0)) {
        playerStatsMap.get(kill.killer)!.maxStreak = currentStreak;
      }
    }

    playerStatsMap.forEach((stats, player) => {
      const weapons = weaponCount.get(player);
      if (weapons) {
        let maxCount = 0;
        let favorite = '';
        weapons.forEach((count, weapon) => {
          if (count > maxCount) {
            maxCount = count;
            favorite = weapon;
          }
        });
        stats.favoriteWeapon = favorite;
      }

      stats.perfectGame = stats.kills > 0 && stats.deaths === 0;

      const timestamps = killTimestamps.get(player) || [];
      stats.rampage = this.hasRampage(timestamps);
    });

    return Array.from(playerStatsMap.values())
      .sort((a, b) => b.kills - a.kills);
  }

  private getOrCreatePlayerStats(map: Map<string, PlayerStats>, player: string): PlayerStats {
    if (!map.has(player)) {
      map.set(player, {
        player,
        kills: 0,
        deaths: 0,
        maxStreak: 0,
        perfectGame: false,
        rampage: false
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
