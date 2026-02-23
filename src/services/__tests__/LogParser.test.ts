import { LogParser } from '../LogParser';

describe('LogParser', () => {
  let parser: LogParser;

  beforeEach(() => {
    parser = new LogParser();
  });

  it('should parse match start event', () => {
    const log = '23/04/2019 15:34:22 - New match 11348965 has started';
    const result = parser.parse(log);

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('match_start');
    expect(result[0].matchId).toBe('11348965');
  });

  it('should parse match end event', () => {
    const log = '23/04/2019 15:39:22 - Match 11348965 has ended';
    const result = parser.parse(log);

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('match_end');
    expect(result[0].matchId).toBe('11348965');
  });

  it('should parse kill event', () => {
    const log = '23/04/2019 15:36:04 - Roman killed Nick using M16';
    const result = parser.parse(log);

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('kill');
    expect(result[0].killer).toBe('Roman');
    expect(result[0].victim).toBe('Nick');
    expect(result[0].weapon).toBe('M16');
  });

  it('should parse WORLD kill event', () => {
    const log = '23/04/2019 15:36:33 - <WORLD> killed Nick by DROWN';
    const result = parser.parse(log);

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('kill');
    expect(result[0].killer).toBe('<WORLD>');
    expect(result[0].victim).toBe('Nick');
    expect(result[0].weapon).toBe('DROWN');
  });

  it('should parse multiple log entries', () => {
    const log = `23/04/2019 15:34:22 - New match 11348965 has started
23/04/2019 15:36:04 - Roman killed Nick using M16
23/04/2019 15:39:22 - Match 11348965 has ended`;
    
    const result = parser.parse(log);

    expect(result).toHaveLength(3);
    expect(result[0].type).toBe('match_start');
    expect(result[1].type).toBe('kill');
    expect(result[2].type).toBe('match_end');
  });
});
