export interface ParsedLog {
  timestamp: Date;
  type: 'match_start' | 'match_end' | 'kill';
  matchId?: string;
  killer?: string;
  victim?: string;
  weapon?: string;
}

export interface ILogParser {
  parse(logContent: string): ParsedLog[];
}
