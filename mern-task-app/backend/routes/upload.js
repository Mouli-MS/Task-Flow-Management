const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const xlsx = require('xlsx');
const fs = require('fs');
const User = require('../models/User');
const ListItem = require('../models/ListItem');
const auth = require('../middleware/auth');

const router = express.Router();

// Multer setup for file upload
const upload = multer({
  dest: 'uploads/',
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv' || file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || file.mimetype === 'application/vnd.ms-excel') {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only CSV, XLSX, XLS allowed.'));
    }
  }
});

// Get lists for an agent
router.get('/:agentId', auth, async (req, res) => {
  try {
    const items = await ListItem.find({ agentId: req.params.agentId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Upload and distribute
router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    const agents = await User.find({ role: 'agent' });
    if (agents.length === 0) return res.status(400).json({ message: 'No agents available' });

    let data = [];
    if (req.file.mimetype === 'text/csv') {
      // Parse CSV
      fs.createReadStream(req.file.path)
        .pipe(csv())
        .on('data', (row) => data.push(row))
        .on('end', () => processData(data, agents, res, req.file.path));
    } else {
      // Parse XLSX/XLS
      const workbook = xlsx.readFile(req.file.path);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      data = xlsx.utils.sheet_to_json(sheet);
      processData(data, agents, res, req.file.path);
    }
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

async function processData(data, agents, res, filePath) {
  try {
    // Validate columns
    if (data.length === 0 || !data[0].FirstName || !data[0].Phone || !data[0].Notes) {
      fs.unlinkSync(filePath);
      return res.status(400).json({ message: 'Invalid CSV format. Required columns: FirstName, Phone, Notes' });
    }

    const numAgents = agents.length;
    const itemsPerAgent = Math.floor(data.length / numAgents);
    const remainder = data.length % numAgents;

    let agentIndex = 0;
    let itemIndex = 0;

    for (let i = 0; i < data.length; i++) {
      const agent = agents[agentIndex];
      const item = new ListItem({
        firstName: data[i].FirstName,
        phone: parseInt(data[i].Phone),
        notes: data[i].Notes,
        agentId: agent._id
      });
      await item.save();

      itemIndex++;
      if (itemIndex >= itemsPerAgent + (agentIndex < remainder ? 1 : 0)) {
        agentIndex = (agentIndex + 1) % numAgents;
        itemIndex = 0;
      }
    }

    fs.unlinkSync(filePath); // Remove uploaded file
    res.json({ message: 'File uploaded and distributed successfully' });
  } catch (err) {
    fs.unlinkSync(filePath);
    res.status(500).json({ message: 'Error processing data' });
  }
}

module.exports = router;
