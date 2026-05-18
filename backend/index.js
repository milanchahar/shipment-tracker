const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory data store
let shipments = [
  { id: 'S-1001', sender: 'Acme Corp', receiver: 'Globex', origin: 'New York, NY', destination: 'Los Angeles, CA', status: 'Pending' },
  { id: 'S-1002', sender: 'Stark Industries', receiver: 'Wayne Ent', origin: 'Chicago, IL', destination: 'Gotham, NJ', status: 'In Transit' },
  { id: 'S-1003', sender: 'Initech', receiver: 'Initrode', origin: 'Austin, TX', destination: 'Dallas, TX', status: 'Delivered' },
  { id: 'S-1004', sender: 'Soylent Corp', receiver: 'Massive Dynamic', origin: 'San Francisco, CA', destination: 'Seattle, WA', status: 'Picked Up' },
  { id: 'S-1005', sender: 'Cyberdyne', receiver: 'Skynet', origin: 'San Jose, CA', destination: 'Las Vegas, NV', status: 'Pending' }
];

// Utility to generate a unique ID
const generateId = () => {
  const maxId = shipments.reduce((max, s) => {
    const num = parseInt(s.id.split('-')[1]);
    return num > max ? num : max;
  }, 1000);
  return `S-${maxId + 1}`;
};

// GET /api/shipments
app.get('/api/shipments', (req, res) => {
  res.json(shipments);
});

// POST /api/shipments
app.post('/api/shipments', (req, res) => {
  const { sender, receiver, origin, destination } = req.body;
  if (!sender || !receiver || !origin || !destination) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newShipment = {
    id: generateId(),
    sender,
    receiver,
    origin,
    destination,
    status: 'Pending'
  };

  shipments.push(newShipment);
  res.status(201).json(newShipment);
});

// PATCH /api/shipments/:id/status
app.patch('/api/shipments/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['Pending', 'Picked Up', 'In Transit', 'Delivered', 'Cancelled'];
  
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  const shipment = shipments.find(s => s.id === id);
  if (!shipment) {
    return res.status(404).json({ error: 'Shipment not found' });
  }

  shipment.status = status;
  res.json(shipment);
});

// Serve static frontend in production
app.use(express.static(path.join(__dirname, '../frontend/dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
});
