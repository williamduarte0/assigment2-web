const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const recipesRouter = require('./routes/recipes_router');

const app = express();
const PORT = 8001;

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/recipes_db');

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

app.use('/', recipesRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 