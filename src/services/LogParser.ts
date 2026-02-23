import { ILogParser, ParsedLog } from '../interfaces/ILogParser';

export class LogParser implements ILogParser {
  private readonly MATCH_START_REGEX = /(\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}) - New match (\d+) has started/;
  private readonly MATCH_END_REGEX = /(\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}) - Match (\d+) has ended/;
  private readonly KILL_REGEX = /(\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}) - (.+?) killed (.+?) (?:using|by) (.+)/;

  parse(logContent: string): ParsedLog[] {
    const lines = logContent.split('\n').filter(line => line.trim());
    const parsedLogs: ParsedLog[] = [];

    for (const line of lines) {
      const parsed = this.parseLine(line);
      if (parsed) {
        parsedLogs.push(parsed);
      }
    }

    return parsedLogs;
  }

  private parseLine(line: string): ParsedLog | null {
    let match = line.match(this.MATCH_START_REGEX);
    if (match) {
      return {
        timestamp: this.parseDate(match[1]),
        type: 'match_start',
        matchId: match[2]
      };
    }

    match = line.match(this.MATCH_END_REGEX);
    if (match) {
      return {
        timestamp: this.parseDate(match[1]),
        type: 'match_end',
        matchId: match[2]
      };
    }

    match = line.match(this.KILL_REGEX);
    if (match) {
      return {
        timestamp: this.parseDate(match[1]),
        type: 'kill',
        killer: match[2],
        victim: match[3],
        weapon: match[4]
      };
    }

    return null;
  }

  private parseDate(dateStr: string): Date {
    const [datePart, timePart] = dateStr.split(' ');
    const [day, month, year] = datePart.split('/');
    const [hour, minute, second] = timePart.split(':');
    return new Date(+year, +month - 1, +day, +hour, +minute, +second);
  }
}
