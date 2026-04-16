import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import boardsRouter from './routes/boards.routes';
import listsRouter from './routes/lists.routes';
import cardsRouter from './routes/cards.routes';
import membersRouter from './routes/members.routes';
import labelsRouter from './routes/labels.routes';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(morgan('dev'));

const corsOrigins = process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : ['http://localhost:5173'];
app.use(cors({
    origin: process.env.NODE_ENV === 'production' ? corsOrigins : true,
    credentials: true,
}));

app.use(express.json());

// Monitoring
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/v1/boards', boardsRouter);
app.use('/api/v1/lists', listsRouter);
app.use('/api/v1/cards', cardsRouter);
app.use('/api/v1/members', membersRouter);
app.use('/api/v1/labels', labelsRouter);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3001;
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

export default app;
