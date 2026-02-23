import { Request, Response } from 'express';
import { ProcessLogUseCase } from '../usecases/ProcessLogUseCase';
import { GetMatchRankingUseCase } from '../usecases/GetMatchRankingUseCase';
import { GetGlobalRankingUseCase } from '../usecases/GetGlobalRankingUseCase';
import { LogParser } from '../services/LogParser';
import { MatchRepository } from '../repositories/MatchRepository';
import * as fs from 'fs';

export class MatchController {
  async uploadLog(req: Request, res: Response): Promise<void> {
    try {
      if (!req.file) {
        res.status(400).json({ error: 'No file uploaded' });
        return;
      }

      const logContent = fs.readFileSync(req.file.path, 'utf-8');
      
      const logParser = new LogParser();
      const matchRepository = new MatchRepository();
      const processLogUseCase = new ProcessLogUseCase(logParser, matchRepository);

      await processLogUseCase.execute(logContent);

      fs.unlinkSync(req.file.path);

      res.json({ message: 'Log processed successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to process log' });
    }
  }

  async getMatchRanking(req: Request, res: Response): Promise<void> {
    try {
      const matchId = req.params.matchId as string;
      const matchRepository = new MatchRepository();
      const getRankingUseCase = new GetMatchRankingUseCase(matchRepository);

      const ranking = await getRankingUseCase.execute(matchId);
      res.json(ranking);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get match ranking' });
    }
  }

  async getGlobalRanking(req: Request, res: Response): Promise<void> {
    try {
      const matchRepository = new MatchRepository();
      const getGlobalRankingUseCase = new GetGlobalRankingUseCase(matchRepository);

      const ranking = await getGlobalRankingUseCase.execute();
      res.json(ranking);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get global ranking' });
    }
  }

  async getAllMatches(req: Request, res: Response): Promise<void> {
    try {
      const matchRepository = new MatchRepository();
      const matches = await matchRepository.getAllMatches();
      res.json(matches);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get matches' });
    }
  }
}
