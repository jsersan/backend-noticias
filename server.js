const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 10000;

const NEWS_API_KEY = process.env.NEWS_API_KEY || '431a2b39236d43baaafbf67530faa12d';
const NEWS_API_URL = 'https://newsapi.org/v2';

app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

app.get('/api/top-headlines', async (req, res) => {
  try {
    const { category, page, country } = req.query;
    const params = {
      apiKey: NEWS_API_KEY,
      country: country || 'us',
    };
    if (category) params.category = category;
    if (page) params.page = page;

    const response = await axios.get(`${NEWS_API_URL}/top-headlines`, { params });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

app.get('/api/everything', async (req, res) => {
  try {
    const { q, page, sortBy } = req.query;
    if (!q) return res.status(400).json({ status: 'error', message: 'q required' });

    const params = {
      apiKey: NEWS_API_KEY,
      q: q,
      sortBy: sortBy || 'publishedAt',
    };
    if (page) params.page = page;

    const response = await axios.get(`${NEWS_API_URL}/everything`, { params });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
