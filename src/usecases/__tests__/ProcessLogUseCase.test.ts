import { ProcessLogUseCase } from '../ProcessLogUseCase';
import { ILogParser } from '../../interfaces/ILogParser';
import { IMatchRepository } from '../../interfaces/IMatchRepository';

describe('ProcessLogUseCase', () => {
  let useCase: ProcessLogUseCase;
  let mockParser: jest.Mocked<ILogParser>;
  let mockRepository: jest.Mocked<IMatchRepository>;

  beforeEach(() => {
    mockParser = {
      parse: jest.fn()
    };
    
    mockRepository = {
      createMatch: jest.fn(),
      endMatch: jest.fn(),
      addKill: jest.fn(),
      getMatchById: jest.fn(),
      getAllMatches: jest.fn()
    };

    useCase = new ProcessLogUseCase(mockParser, mockRepository);
  });

  it('should process match start event', async () => {
    const parsedLogs = [
      {
        timestamp: new Date('2019-04-23T15:34:22'),
        type: 'match_start' as const,
        matchId: '11348965'
      }
    ];

    mockParser.parse.mockReturnValue(parsedLogs);

    await useCase.execute('log content');

    expect(mockRepository.createMatch).toHaveBeenCalledWith(
      '11348965',
      parsedLogs[0].timestamp
    );
  });

  it('should process kill event', async () => {
    const parsedLogs = [
      {
        timestamp: new Date('2019-04-23T15:34:22'),
        type: 'match_start' as const,
        matchId: '11348965'
      },
      {
        timestamp: new Date('2019-04-23T15:36:04'),
        type: 'kill' as const,
        killer: 'Roman',
        victim: 'Nick',
        weapon: 'M16'
      }
    ];

    mockParser.parse.mockReturnValue(parsedLogs);

    await useCase.execute('log content');

    expect(mockRepository.addKill).toHaveBeenCalledWith({
      matchId: '11348965',
      killer: 'Roman',
      victim: 'Nick',
      weapon: 'M16',
      timestamp: parsedLogs[1].timestamp
    });
  });

  it('should process match end event', async () => {
    const parsedLogs = [
      {
        timestamp: new Date('2019-04-23T15:34:22'),
        type: 'match_start' as const,
        matchId: '11348965'
      },
      {
        timestamp: new Date('2019-04-23T15:39:22'),
        type: 'match_end' as const,
        matchId: '11348965'
      }
    ];

    mockParser.parse.mockReturnValue(parsedLogs);

    await useCase.execute('log content');

    expect(mockRepository.endMatch).toHaveBeenCalledWith(
      '11348965',
      parsedLogs[1].timestamp
    );
  });
});
