const express = require('express');
const path = require('path');
const pool = require('./postgres/db'); 
const createusertable = require('./postgres/regisyertable'); // import table creation
const userRouter = require('./route/userroute');
const app = express();
const port = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname," public")));

// Initialize database table on startup
createusertable()
  .then(() => console.log("✅ Database initialization complete"))
  .catch(err => console.error("❌ Database initialization error:", err));

// Sample in-memory data store
app.get('/', (req, res) => {
    res.json({ message: 'Hello, World!' });
});

app.use('cors')

app.use('/user', userRouter);


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});