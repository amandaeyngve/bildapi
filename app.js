//APP.js

//----Grundläggande beroenden----

//Hanterar fel 404 osv
var createError = require('http-errors');
//Express = Webbservrar
var express = require('express');
//Path = hanterar filväggar
var path = require('path');
//Coockie-parser = Läsa coockies
var cookieParser = require('cookie-parser');

/*
*==== CORS ====
* Cors gör det möjligt för frontend som React och Angular att hämta data från detta API */
var cors = require('cors');

/*
*==== DNS ====
*Säkerställer stabil DNS uppslagning som kan behövas vid moln-DB
*/
const dns =require('dns');
dns.setServers(["1.1.1.1", "8.8.8.8"]);

/*
*==== MONGO DB / MONGOOSE ====
*Ansluter till MongoDB Atlas
*/
var mongoose = require('mongoose');
mongoose.connect(
  'mongodb+srv://amanda:amanda_dbuser@cluster0.uxy43va.mongodb.net/application_db?retryWrites=true&w=majority'
);

//Databas connections
var db = mongoose.connection;
db.on('error', console.error.bind(console, "connection error"));
db.once('open', function (callback) {
  console.log("Kopplingen lyckades");
});


//LOGGER - Loggar HTTP-anrop i terminalen
var logger = require('morgan');

/*
*==== ROUTES ====
*IndexRouter = startsidan - bilarRouter = API-endpoint för bilar */
var indexRouter = require('./routes/index');
var bilarRouter = require('./routes/bilar');

//Skapar Express-app
var app = express();
//Aktiverar cors
app.use(cors());

// view engine setup - används för server-renderade sidor
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/bilar', bilarRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
