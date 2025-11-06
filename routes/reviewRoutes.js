import express from 'express';
import { addReview, getVendorReviews } from '../controllers/reviewController.js';
const router = express.Router();
router.post('/add', (req, res, next) => { console.log('Route /add body:', req.body); next(); }, addReview);
router.get('/vendor/:vendorId', getVendorReviews);
export default router;
