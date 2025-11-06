import { db } from '../config/firebase.js';
import { collection, addDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
export const createDispute = async (req, res) => {
  try {
    console.log('createDispute body:', req.body);
    const { plannerId, vendorId, eventId, description } = req.body;
    if (!plannerId || !vendorId || !description) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const ref = await addDoc(collection(db, 'disputes'), {
      plannerId, vendorId, eventId: eventId || null, description, status: 'open', responses: [], createdAt: new Date().toISOString()
    });
    return res.status(201).json({ message: 'Dispute created', id: ref.id });
  } catch (err) {
    console.error('createDispute error', err);
    return res.status(500).json({ error: err.message });
  }
};
export const getDispute = async (req, res) => {
  try {
    const { id } = req.params;
    const ref = doc(db, 'disputes', id);
    const snap = await getDoc(ref);
    if (!snap.exists()) return res.status(404).json({ error: 'Not found' });
    return res.json({ id: snap.id, ...snap.data() });
  } catch (err) {
    console.error('getDispute error', err);
    return res.status(500).json({ error: err.message });
  }
};
export const updateDispute = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, response } = req.body;
    const docRef = doc(db, 'disputes', id);
    const snap = await getDoc(docRef);
    if (!snap.exists()) return res.status(404).json({ error: 'Not found' });
    const updates = {};
    if (status) updates.status = status;
    if (response) updates.responses = [...(snap.data().responses || []), response];
    await updateDoc(docRef, updates);
    return res.json({ message: 'Updated' });
  } catch (err) {
    console.error('updateDispute error', err);
    return res.status(500).json({ error: err.message });
  }
};
