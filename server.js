const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 10000;

const NEWS_API_KEY = process.env.NEWS_API_KEY || '431a2b39236d43baaafbf67530faa12d';
const NEWS_API_URL = 'https://newsapi.org/v2';

// CORS Configuration
app.use(cors({ origin: '*' }));
app.use(express.json());

console.log('🚀 Iniciando servidor...');
console.log('📰 API Key configurada:', NEWS_API_KEY.substring(0, 10) + '...');

// Health Check Endpoint
app.get('/health', (req, res) => {
  console.log('✅ GET /health');
  res.json({ status: 'Server is running' });
});

// Top Headlines Endpoint
app.get('/api/top-headlines', async (req, res) => {
  try {
    const { category, page, country } = req.query;
    
    console.log(`📰 GET /api/top-headlines - category: ${category}, page: ${page}`);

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

    const response = await axios.get(`${NEWS_API_URL}/top-headlines`, { params });
    
    console.log(`✅ Success: ${response.data.articles.length} articles fetched`);
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error en /api/top-headlines:', error.message);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching news',
      error: error.message
    });
  }
});

// Everything Endpoint
app.get('/api/everything', async (req, res) => {
  try {
    const { q, page, sortBy } = req.query;

    console.log(`🔍 GET /api/everything - query: ${q}, page: ${page}`);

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

    const response = await axios.get(`${NEWS_API_URL}/everything`, { params });
    
    console.log(`✅ Success: ${response.data.articles.length} articles found`);
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error en /api/everything:', error.message);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching news',
      error: error.message
    });
  }
});

// 404 Handler
app.use((req, res) => {
  console.log(`❌ 404: ${req.method} ${req.path}`);
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Proxy server running on port ${PORT}`);
  console.log(`📰 News API Proxy ready`);
  console.log(`✅ CORS enabled for all origins`);
  console.log(`🌐 Available at https://backend-noticias-sa9.onrender.com`);
});
