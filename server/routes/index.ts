import { Router } from 'express';
import ingestRoutes from './ingest.js';
import insightsRoutes from './insights.js';
import adminRoutes from './admin.js';

const router = Router();

// Mount all route modules
router.use('/ingest', ingestRoutes);
router.use('/insights', insightsRoutes);
router.use('/admin', adminRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    service: 'project-insights-api'
  });
});

export default router;