const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const { json } = require('express');
const bookController = require('./controllers/bookController');
const libraryController = require('./controllers/libraryController');
const memberController = require('./controllers/membersController');
const issueController = require('./controllers/issueController');

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("DB connected"))
.catch(err => console.error(err));

app.get("/",(req,res)=>{
    res.send("serevr is running...");
})

app.use("/books/:libraryId", bookController);
app.use("/library", libraryController);
app.use("/members/:libraryId", memberController);
app.use("/issues/:libraryId", issueController);

app.listen(5000, ()=>{
    console.log("server running on port 5000");
})

module.exports = app;