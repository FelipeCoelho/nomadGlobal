import { GetMatchRankingUseCase } from '../GetMatchRankingUseCase';
import { IMatchRepository } from '../../interfaces/IMatchRepository';
import { Match } from '../../entities/Match';

describe('GetMatchRankingUseCase', () => {
  let useCase: GetMatchRankingUseCase;
  let mockRepository: jest.Mocked<IMatchRepository>;

  beforeEach(() => {
    mockRepository = {
      getMatchById: jest.fn(),
      createMatch: jest.fn(),
      endMatch: jest.fn(),
      addKill: jest.fn(),
      getAllMatches: jest.fn()
    };
    useCase = new GetMatchRankingUseCase(mockRepository);
  });

  it('should calculate player stats correctly', async () => {
    const match: Match = {
      id: '123',
      startedAt: new Date(),
      kills: [
        { id: 1, matchId: '123', killer: 'Roman', victim: 'Nick', weapon: 'M16', timestamp: new Date(), match: {} as Match },
        { id: 2, matchId: '123', killer: 'Roman', victim: 'Marcus', weapon: 'M16', timestamp: new Date(), match: {} as Match },
        { id: 3, matchId: '123', killer: '<WORLD>', victim: 'Nick', weapon: 'DROWN', timestamp: new Date(), match: {} as Match }
      ]
    };

    mockRepository.getMatchById.mockResolvedValue(match);

    const result = await useCase.execute('123');

    expect(result).toHaveLength(3);
    expect(result[0].player).toBe('Roman');
    expect(result[0].kills).toBe(2);
    expect(result[0].deaths).toBe(0);
    expect(result[0].favoriteWeapon).toBe('M16');
  });

  it('should not count WORLD kills', async () => {
    const match: Match = {
      id: '123',
      startedAt: new Date(),
      kills: [
        { id: 1, matchId: '123', killer: '<WORLD>', victim: 'Nick', weapon: 'DROWN', timestamp: new Date(), match: {} as Match }
      ]
    };

    mockRepository.getMatchById.mockResolvedValue(match);

    const result = await useCase.execute('123');

    expect(result).toHaveLength(1);
    expect(result[0].player).toBe('Nick');
    expect(result[0].kills).toBe(0);
    expect(result[0].deaths).toBe(1);
  });

  it('should detect perfect game', async () => {
    const match: Match = {
      id: '123',
      startedAt: new Date(),
      kills: [
        { id: 1, matchId: '123', killer: 'Roman', victim: 'Nick', weapon: 'M16', timestamp: new Date(), match: {} as Match },
        { id: 2, matchId: '123', killer: 'Roman', victim: 'Marcus', weapon: 'M16', timestamp: new Date(), match: {} as Match }
      ]
    };

    mockRepository.getMatchById.mockResolvedValue(match);

    const result = await useCase.execute('123');

    const roman = result.find(p => p.player === 'Roman');
    expect(roman?.perfectGame).toBe(true);
  });
});
