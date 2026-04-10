// backend/routes/predict.js
const express = require('express');
const router = express.Router();
const { PythonShell } = require('python-shell');

router.post('/', (req, res) => {
  const input = req.body; // { ticker, amount, duration }

  // Run Python prediction script with input args
  let options = {
    mode: 'json',
    args: [JSON.stringify(input)],
  };

  PythonShell.run('./model/predict.py', options, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    // results is an array of messages from the Python script
    res.json(results[0]);
  });
});

module.exports = router;
