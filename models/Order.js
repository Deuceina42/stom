const pool = require('./db');

class Order {
    static async createDraft(orderData) {
        const {
            order_number,
            recipient_name,
            recipient_gender,
            recipient_age,
            occasion,
            song_style,
            song_mood,
            additional_details,
            telegram_username
        } = orderData;

        const sql = `
            INSERT INTO orders (
                order_number, recipient_name, recipient_gender,
                recipient_age, occasion, song_style, song_mood,
                additional_details, telegram_username, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'awaiting_phone')
        `;

        const [result] = await pool.execute(sql, [
            order_number,
            recipient_name,
            recipient_gender,
            recipient_age,
            occasion,
            song_style,
            song_mood,
            additional_details,
            telegram_username
        ]);

        return result.insertId;
    }

    static async confirmPhone(orderNumber, customerPhone) {
        const [result] = await pool.execute(
            `UPDATE orders
             SET customer_phone = ?, status = 'pending'
             WHERE order_number = ?`,
            [customerPhone, orderNumber]
        );
        return result.affectedRows;
    }

    static async attachTelegramChat(orderNumber, chatId, username) {
        const [result] = await pool.execute(
            `UPDATE orders
             SET telegram_chat_id = ?, telegram_username = COALESCE(telegram_username, ?)
             WHERE order_number = ?`,
            [chatId, username || null, orderNumber]
        );
        return result.affectedRows;
    }

    static async findByNumber(orderNumber) {
        const [rows] = await pool.execute(
            'SELECT * FROM orders WHERE order_number = ?',
            [orderNumber]
        );
        return rows[0];
    }

    static async findById(id) {
        const [rows] = await pool.execute(
            'SELECT * FROM orders WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    static async getAll() {
        const [rows] = await pool.execute(
            'SELECT * FROM orders ORDER BY created_at DESC'
        );
        return rows;
    }

    static async updateAudio(orderId, audioPath) {
        const [result] = await pool.execute(
            `UPDATE orders
             SET audio_path = ?, status = 'completed', completed_at = NOW()
             WHERE id = ?`,
            [audioPath, orderId]
        );
        return result.affectedRows;
    }
}

module.exports = Order;
