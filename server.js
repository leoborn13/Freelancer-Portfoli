import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { db } from './database/db.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3005;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Serve static frontend files
app.use(express.static(__dirname));
// REST API Endpoints
// 1. Submit contact inquiry
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Name, email and message are required fields.' });
    }
    const saved = db.addInquiry({ name, email, phone, service: service || 'General Inquiry', message });
    console.log(`[API] New Inquiry received from ${name} (${email})`);
    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received. Sayed Amir Sumro will contact you shortly.',
      data: saved
    });
  } catch (err) {
    console.error('[API Error] Contact submission failed:', err);
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});
// 2. Get all inquiries (Admin Inbox)
app.get('/api/contact', (req, res) => {
  try {
    const inquiries = db.getInquiries();
    return res.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});
// 3. Mark inquiry read
app.patch('/api/contact/:id/read', (req, res) => {
  try {
    const { id } = req.params;
    const updated = db.markInquiryRead(id);
    return res.json({ success: true, data: updated });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});
// 4. Delete inquiry
app.delete('/api/contact/:id', (req, res) => {
  try {
    const { id } = req.params;
    db.deleteInquiry(id);
    return res.json({ success: true, message: 'Inquiry deleted successfully' });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});
// 5. Submit Quick Service Quote Request
app.post('/api/quote', (req, res) => {
  try {
    const { clientName, clientEmail, serviceType, budget, details } = req.body;
    if (!clientName || !clientEmail || !serviceType) {
      return res.status(400).json({ success: false, error: 'Name, email, and service type are required.' });
    }
    const newQuote = db.addQuote({ clientName, clientEmail, serviceType, budget, details });
    console.log(`[API] Quick Quote requested by ${clientName} for ${serviceType}`);
    return res.status(201).json({
      success: true,
      message: 'Quote request received! We will deliver a customized proposal to your email within 24 hours.',
      data: newQuote
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});
// 6. Get Blog posts
app.get('/api/blogs', (req, res) => {
  try {
    const blogs = db.getBlogs();
    return res.json({ success: true, data: blogs });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});
// 7. Get Agency Statistics (matching screenshot 2)
app.get('/api/stats', (req, res) => {
  return res.json({
    success: true,
    stats: {
      happyClients: 700,
      projects: 1500,
      teamMembers: 20,
      industriesServed: 25
    }
  });
});
// Fallback to index.html for single page navigation
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`🚀 Sayed Amir Sumro Portfolio Server is Running!`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`==================================================`);
});
