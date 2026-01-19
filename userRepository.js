import db from './database.js';

export const userRepository = {
    createUser(user) {
        const stmt = db.prepare('INSERT INTO users (username, telegram_id, is_admin) VALUES (?, ?, ?)');
        const info = stmt.run(user.username, user.telegram_id, user.is_admin ? 1 : 0);
        return info.lastInsertRowid;
    },

    findUserByUsername(username) {
        const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
        const user = stmt.get(username);
        return user;
    },

    findUserById(id) {
        const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
        const user = stmt.get(id);
        return user;
    },

    findUserByTelegramId(telegramId) {
        const stmt = db.prepare('SELECT * FROM users WHERE telegram_id = ?');
        const user = stmt.get(telegramId);
        return user;
    },

    updateUser(user) {
        const stmt = db.prepare('UPDATE users SET telegram_id = ?, is_admin = ? WHERE username = ?');
        const info = stmt.run(user.telegram_id, user.is_admin ? 1 : 0, user.username);
        return info.changes > 0;
    },

    deleteUser(username) {
        const stmt = db.prepare('DELETE FROM users WHERE username = ?');
        const info = stmt.run(username);
        return info.changes > 0;
    }
};
