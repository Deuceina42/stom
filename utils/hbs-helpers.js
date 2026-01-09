const registerHelpers = (hbs) => {
    hbs.registerHelper('eq', (a, b) => a === b);
    hbs.registerHelper('formatDate', (value) => {
        if (!value) {
            return '';
        }
        const date = new Date(value);
        return date.toLocaleString('ru-RU');
    });
    hbs.registerHelper('statusLabel', (status) => {
        const map = {
            awaiting_phone: 'Ожидает телефон',
            pending: 'В работе',
            in_progress: 'В работе',
            completed: 'Готово',
            cancelled: 'Отменен'
        };
        return map[status] || status;
    });
};

module.exports = registerHelpers;
