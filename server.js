const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// API Key de NewsAPI
const NEWS_API_KEY = process.env.NEWS_API_KEY || '431a2b39236d43baaafbf67530faa12d';
const NEWS_API_URL = 'https://newsapi.org/v2';

// Configuración de CORS
const corsOptions = {
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// Manejar preflight requests
app.options('*', cors(corsOptions));

// Health check
app.get('/health', (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.json({ status: 'Server is running' });
});

// Ruta proxy para top-headlines
app.get('/api/top-headlines', async (req, res) => {
  try {
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');

    const { category, page, country } = req.query;

    const params = {
      apiKey: NEWS_API_KEY,
      country: country || 'us',
    };

    if (category) {
      params.category = category;
    }

    if (page) {
      params.page = page;
    }

    console.log(`📰 Fetching news: category=${category}, page=${page}`);

    const response = await axios.get(`${NEWS_API_URL}/top-headlines`, { params });
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error:', error.message);
    res.set('Access-Control-Allow-Origin', '*');
    res.status(500).json({
      status: 'error',
      message: 'Error fetching news from API',
      error: error.message
    });
  }
});

// Ruta proxy para everything
app.get('/api/everything', async (req, res) => {
  try {
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');

    const { q, page, sortBy } = req.query;

    if (!q) {
      return res.status(400).json({
        status: 'error',
        message: 'Query parameter "q" is required'
      });
    }

    const params = {
      apiKey: NEWS_API_KEY,
      q: q,
      sortBy: sortBy || 'publishedAt',
    };

    if (page) {
      params.page = page;
    }

    console.log(`🔍 Searching: ${q}`);

    const response = await axios.get(`${NEWS_API_URL}/everything`, { params });
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error:', error.message);
    res.set('Access-Control-Allow-Origin', '*');
    res.status(500).json({
      status: 'error',
      message: 'Error fetching news from API',
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Proxy server running on port ${PORT}`);
  console.log(`📰 News API Proxy ready at http://localhost:${PORT}`);
  console.log(`✅ CORS enabled for all origins`);
});
