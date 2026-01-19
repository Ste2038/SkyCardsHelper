import db from './database.js';

export const planeSpotRepository = {
    create(planeSpot) {
        const stmt = db.prepare('INSERT INTO plane_spots (icao, user_id) VALUES (?, ?)');
        const info = stmt.run(planeSpot.icao, planeSpot.user.id);
        return info.lastInsertRowid;
    },

    findByIcaoAndUser(icao, userId) {
        const stmt = db.prepare('SELECT * FROM plane_spots WHERE icao = ? AND user_id = ?');
        const planeSpot = stmt.get(icao.toUpperCase(), userId);
        return planeSpot;
    },

    findByIcao(icao) {
        const stmt = db.prepare('SELECT * FROM plane_spots WHERE icao = ?');
        const planeSpots = stmt.all(icao.toUpperCase());
        return planeSpots;
    },

    findByUser(userId) {
        const stmt = db.prepare('SELECT * FROM plane_spots WHERE user_id = ?');
        const planeSpots = stmt.all(userId);
        return planeSpots;
    },

    remove(icao, userId) {
        const stmt = db.prepare('DELETE FROM plane_spots WHERE icao = ? AND user_id = ?');
        const info = stmt.run(icao.toUpperCase(), userId);
        return info.changes;
    }
};
