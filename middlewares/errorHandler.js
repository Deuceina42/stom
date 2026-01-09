const errorHandler = (err, req, res, next) => {
    console.error(err);
    if (res.headersSent) {
        return next(err);
    }
    if (req.accepts('json')) {
        return res.status(400).json({
            success: false,
            message: err.message || 'Request failed'
        });
    }
    return res.status(500).render('500', {
        pageTitle: 'Ошибка',
        pageClass: 'page-500',
        message: err.message || 'Произошла ошибка'
    });
};

module.exports = { errorHandler };
