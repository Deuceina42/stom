const notFound = (req, res) => {
    if (req.accepts('json')) {
        return res.status(404).json({ success: false, message: 'Not found' });
    }
    return res.status(404).render('404', {
        pageTitle: 'Страница не найдена',
        pageClass: 'page-404'
    });
};

module.exports = { notFound };
