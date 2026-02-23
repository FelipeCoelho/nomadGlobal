import { DataSource } from 'typeorm';
import { Match } from '../entities/Match';
import { Kill } from '../entities/Kill';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'game.db',
  synchronize: true,
  logging: false,
  entities: [Match, Kill],
});
