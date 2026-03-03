const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// API Key de NewsAPI (guarda esto en un archivo .env)
const NEWS_API_KEY = process.env.NEWS_API_KEY || '431a2b39236d43baaafbf67530faa12d';
const NEWS_API_URL = 'https://newsapi.org/v2';

// Middleware - CORS configurado correctamente
const corsOptions = {
  origin: '*', // Permite desde cualquier origen
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// Ruta de prueba
app.get('/health', (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.json({ status: 'Server is running' });
});

// Ruta proxy para top-headlines
app.get('/api/top-headlines', async (req, res) => {
  try {
    // Asegurar headers CORS
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');

    const { category, page, country } = req.query;

    const params = {
      apiKey: NEWS_API_KEY,
      country: country || 'us',
    };

    // Si viene categoría, usa ese endpoint
    if (category) {
      params.category = category;
    }

    if (page) {
      params.page = page;
    }

    console.log(`📰 Fetching news from NewsAPI: category=${category}, page=${page}`);

    const response = await axios.get(`${NEWS_API_URL}/top-headlines`, { params });

    res.json(response.data);
  } catch (error) {
    console.error('❌ Error fetching news:', error.message);
    res.set('Access-Control-Allow-Origin', '*');
    res.status(500).json({
      status: 'error',
      message: 'Error fetching news from API',
      error: error.message
    });
  }
});

// Ruta proxy para everything (búsqueda)
app.get('/api/everything', async (req, res) => {
  try {
    // Asegurar headers CORS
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

    console.log(`🔍 Searching news: query=${q}`);

    const response = await axios.get(`${NEWS_API_URL}/everything`, { params });

    res.json(response.data);
  } catch (error) {
    console.error('❌ Error fetching news:', error.message);
    res.set('Access-Control-Allow-Origin', '*');
    res.status(500).json({
      status: 'error',
      message: 'Error fetching news from API',
      error: error.message
    });
  }
});

// Manejar OPTIONS (preflight requests)
app.options('*', cors(corsOptions));

app.listen(PORT, () => {
  console.log(`🚀 Proxy server running on port ${PORT}`);
  console.log(`📰 News API Proxy ready at http://localhost:${PORT}`);
  console.log(`✅ CORS enabled for all origins`);
});
