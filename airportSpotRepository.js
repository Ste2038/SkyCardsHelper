import db from './database.js';

export const airportSpotRepository = {
    create(airportSpot) {
        const stmt = db.prepare('INSERT INTO airport_spots (airport_code, user_id) VALUES (?, ?)');
        const info = stmt.run(airportSpot.airportCode, airportSpot.user.id);
        return info.lastInsertRowid;
    },

    findByAirportCodeAndUser(airportCode, userId) {
        const stmt = db.prepare('SELECT * FROM airport_spots WHERE airport_code = ? AND user_id = ?');
        const airportSpot = stmt.get(airportCode.toUpperCase(), userId);
        return airportSpot;
    },

    findByAirportCode(airportCode) {
        const stmt = db.prepare('SELECT * FROM airport_spots WHERE airport_code = ?');
        const airportSpots = stmt.all(airportCode.toUpperCase());
        return airportSpots;
    },

    findByUser(userId) {
        const stmt = db.prepare('SELECT * FROM airport_spots WHERE user_id = ?');
        const airportSpots = stmt.all(userId);
        return airportSpots;
    },

    remove(airportCode, userId) {
        const stmt = db.prepare('DELETE FROM airport_spots WHERE airport_code = ? AND user_id = ?');
        const info = stmt.run(airportCode.toUpperCase(), userId);
        return info.changes;
    }
};
