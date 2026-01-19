import { userRepository } from './userRepository.js';

export default class User {
    constructor(username, telegram_id, is_admin = false, id = null) {
        this.id = id;
        this.username = username;
        this.telegram_id = telegram_id;
        this.is_admin = is_admin;
    }

    save() {
        if (this.id) {
            // It would be an update
            return userRepository.updateUser(this);
        } else {
            const newId = userRepository.createUser(this);
            this.id = newId;
            return newId;
        }
    }

    static findByUsername(username) {
        const user_data = userRepository.findUserByUsername(username);
        if (user_data) {
            return new User(user_data.username, user_data.telegram_id, user_data.is_admin === 1, user_data.id);
        }
        return null;
    }

    static findById(id) {
        const user_data = userRepository.findUserById(id);
        if (user_data) {
            return new User(user_data.username, user_data.telegram_id, user_data.is_admin === 1, user_data.id);
        }
        return null;
    }

    static findByTelegramId(telegramId) {
        const user_data = userRepository.findUserByTelegramId(telegramId);
        if (user_data) {
            return new User(user_data.username, user_data.telegram_id, user_data.is_admin === 1, user_data.id);
        }
        return null;
    }
}