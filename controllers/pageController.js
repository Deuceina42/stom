const { SONG_STYLES, SONG_MOODS, OCCASIONS } = require('../utils/helpers');

const pageController = {
    home(req, res) {
        res.render('home', {
            pageTitle: 'Подарочная песня на заказ',
            pageClass: 'page-home'
        });
    },
    constructor(req, res) {
        res.render('constructor', {
            pageTitle: 'Конструктор песни',
            pageClass: 'page-constructor',
            songStyles: SONG_STYLES,
            songMoods: SONG_MOODS,
            occasions: OCCASIONS
        });
    },
    orderSuccess(req, res) {
        res.render('order-success', {
            pageTitle: 'Заказ принят',
            pageClass: 'page-success',
            orderNumber: req.query.order || ''
        });
    }
};

module.exports = pageController;
