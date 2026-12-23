require('dotenv').config();
const app = require('./app');
const { initializeDatabase } = require('./utils/seedData');

const PORT = process.env.PORT || 5000;

initializeDatabase();

const server = app.listen(PORT, () => {
  console.log(`UrbanFit server running at http://localhost:${PORT}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(
      `[UrbanFit] Port ${PORT} is already in use. Stop the conflicting process or update backend/.env.`
    );
  } else {
    console.error('[UrbanFit] Server failed to start:', error.message);
  }
  process.exitCode = 1;
});
