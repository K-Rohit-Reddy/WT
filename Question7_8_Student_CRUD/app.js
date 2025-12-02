var express = require('express');
var app = express();
const path = require('path')
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

app.set('views', path.join(__dirname, 'view'))
app.set('view engine', 'ejs')

connectDB();

// Routes

app.use('/', studentRoutes);

app.listen(3000, () => console.log("App listening on port 3000!"));
