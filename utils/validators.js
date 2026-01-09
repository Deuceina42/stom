const normalizePhone = (phone) => {
    const raw = String(phone || '').trim();
    if (!raw) {
        return '';
    }
    return raw.replace(/[^\d+]/g, '');
};

const normalizeTelegram = (username) => {
    const raw = String(username || '').trim();
    if (!raw) {
        return '';
    }
    return raw.startsWith('@') ? raw.slice(1) : raw;
};

const validateStartOrder = (data) => {
    if (!data.recipient_name) {
        throw new Error('Recipient name is required');
    }
    if (!data.recipient_gender) {
        throw new Error('Recipient gender is required');
    }
    if (!data.occasion) {
        throw new Error('Occasion is required');
    }
    if (!data.song_style) {
        throw new Error('Song style is required');
    }
    if (!data.song_mood) {
        throw new Error('Song mood is required');
    }
};

const validatePhone = (orderNumber, phone) => {
    if (!orderNumber) {
        throw new Error('Order number is required');
    }
    if (!phone) {
        throw new Error('Phone is required');
    }
    if (phone.replace(/\D/g, '').length < 7) {
        throw new Error('Phone is invalid');
    }
};

module.exports = {
    normalizePhone,
    normalizeTelegram,
    validateStartOrder,
    validatePhone
};
