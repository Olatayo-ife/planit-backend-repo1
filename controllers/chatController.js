import { rtdb } from '../config/firebase.js';
import { ref, push, get } from 'firebase/database';
export async function sendMessage(req, res) {
  try {
    console.log('sendMessage body:', req.body);
    const { conversationId, senderId, receiverId, message } = req.body;
    if (!conversationId || !senderId || !receiverId || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const messagesRef = ref(rtdb, `messages/${conversationId}`);
    const newRef = await push(messagesRef, { senderId, receiverId, message, timestamp: Date.now(), isRead: false });
    return res.status(201).json({ ok: true, id: newRef.key });
  } catch (err) {
    console.error('chat send error', err);
    return res.status(500).json({ error: err.message });
  }
}
export async function getMessages(req, res) {
  try {
    const { conversationId } = req.params;
    if (!conversationId) return res.status(400).json({ error: 'Missing conversationId' });
    const messagesRef = ref(rtdb, `messages/${conversationId}`);
    const snap = await get(messagesRef);
    const data = snap.exists() ? snap.val() : {};
    const arr = Object.keys(data).map(k => ({ id: k, ...data[k] }));
    arr.sort((a,b) => a.timestamp - b.timestamp);
    return res.json(arr);
  } catch (err) {
    console.error('chat get error', err);
    return res.status(500).json({ error: err.message });
  }
}
