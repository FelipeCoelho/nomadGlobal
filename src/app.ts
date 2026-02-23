import 'reflect-metadata';
import express from 'express';
import path from 'path';
import matchRoutes from './routes/matchRoutes';

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/api', matchRoutes);

export default app;
