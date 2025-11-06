import { db } from '../config/firebase.js';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
export const addReview = async (req, res) => {
  try {
    console.log('addReview body:', req.body);
    const { vendorId, plannerId, rating, comment } = req.body;
    if (!vendorId || !plannerId || rating === undefined || !comment) {
      console.log('validation failed:', { vendorId, plannerId, rating, comment });
      return res.status(400).json({ message: 'All fields are required' });
    }
    const docRef = await addDoc(collection(db, 'reviews'), {
      vendorId, plannerId, rating, comment, createdAt: new Date().toISOString()
    });
    console.log('Review saved id:', docRef.id);
    return res.status(201).json({ message: 'Review added successfully', id: docRef.id });
  } catch (err) {
    console.error('addReview error', err);
    return res.status(500).json({ error: err.message });
  }
};
export const getVendorReviews = async (req, res) => {
  try {
    const { vendorId } = req.params;
    if (!vendorId) return res.status(400).json({ error: 'Missing vendorId' });
    const q = query(collection(db, 'reviews'), where('vendorId', '==', vendorId));
    const snap = await getDocs(q);
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    return res.json(items);
  } catch (err) {
    console.error('getVendorReviews error', err);
    return res.status(500).json({ error: err.message });
  }
};
