import { Router } from 'express';
import multer from 'multer';
import { MatchController } from '../controllers/MatchController';

const router = Router();
const upload = multer({ dest: 'uploads/' });
const matchController = new MatchController();

router.post('/upload', upload.single('logFile'), (req, res) => matchController.uploadLog(req, res));
router.get('/matches', (req, res) => matchController.getAllMatches(req, res));
router.get('/matches/:matchId/ranking', (req, res) => matchController.getMatchRanking(req, res));
router.get('/ranking/global', (req, res) => matchController.getGlobalRanking(req, res));

export default router;
