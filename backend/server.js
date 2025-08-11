const express = require('express');
const http = require('http');
const { Server } = require('ws');
const app = express();
const httpServer = http.createServer(app);

// Маршруты
app.use(express.json());
app.use('/api/services', require('./routes/api/services'));

// WebSocket
const wss = new Server({ server: httpServer });
require('./routes/api/services').setWebSocket(wss);

// Запуск
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
});