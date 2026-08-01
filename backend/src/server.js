require('dotenv').config();

const app = require('./app');
const { PORT } = require('./config/env');
const { connectToDatabase, seedInitialData } = require('./config/database');

async function startServer() {
  try {
    await connectToDatabase();
    await seedInitialData();

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`[server] RUBI backend listening on port ${PORT} on 0.0.0.0`);
    });
  } catch (error) {
    console.error(`[server] ${error.message || 'Failed to start server'}`);
    process.exit(1);
  }
}

startServer();
