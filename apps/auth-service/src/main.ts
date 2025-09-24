import express from 'express';
import cors from 'cors'
import {errorMiddleware}from '../../../packages/errorHandler/error-middleware.js'
import cookieParser from 'cookie-parser';
import router from './routes/auth.router.js';
import swaggerUi from 'swagger-ui-express'

const app = express();

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.get('/', (req, res) => {
    res.send({ 'message': 'Hello from auth'});
});

// Remove swagger JSON for now until file exists
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swagerDocument));
// app.get('/docs-json', (req, res) => {
//   res.json(swagerDocument);
// });
app.use('/api', router);
app.use(errorMiddleware);
app.use(cookieParser());
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true , limit: '100mb' }));

const port = process.env.PORT ? Number(process.env.PORT) : 6001;

const server= app.listen(port, () => {
        console.log(`auth service is running  http://localhost:${port}`);
        console.log(`Swagger docs available at http://localhost:${port}/api-docs`);
        
    });

    server.on('error', (error)=>{
        console.error('Server error:', error);
    });
