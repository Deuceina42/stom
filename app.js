require('dotenv').config();
const express = require('express');
const path = require('path');
const hbs = require('hbs');
const session = require('express-session');

const indexRouter = require('./routes/index');
const { notFound } = require('./middlewares/notFound');
const { errorHandler } = require('./middlewares/errorHandler');
const registerHelpers = require('./utils/hbs-helpers');

const app = express();

app.set('view engine', 'hbs');
app.set('views', [
    path.join(__dirname, 'views/pages'),
    path.join(__dirname, 'views/admin'),
    path.join(__dirname, 'views')
]);
hbs.registerPartials(path.join(__dirname, 'views/partials'));
registerHelpers(hbs);

app.locals.appUrl = process.env.APP_URL || '';
app.locals.telegramBot = process.env.TELEGRAM_BOT_USERNAME || '';

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || 'your-secret-key',
    resave: false,
    saveUninitialized: false
}));

app.use('/', indexRouter);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
