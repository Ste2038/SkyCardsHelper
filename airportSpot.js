import { airportSpotRepository } from './airportSpotRepository.js';
import User from './user.js';

export default class AirportSpot {
    constructor(airportCode, user, id = null) {
        this.id = id;
        this.airportCode = airportCode.toUpperCase();
        this.user = user;
    }

    save() {
        if (this.id) {
            // Update not implemented
            return;
        } else {
            const newId = airportSpotRepository.create(this);
            this.id = newId;
            return newId;
        }
    }

    static findByAirportCodeAndUser(airportCode, user) {
        const spot_data = airportSpotRepository.findByAirportCodeAndUser(airportCode, user.id);
        if (spot_data) {
            return new AirportSpot(spot_data.airport_code, user, spot_data.id);
        }
        return null;
    }

    static findByAirportCode(airportCode) {
        const spots_data = airportSpotRepository.findByAirportCode(airportCode);
        if (spots_data) {
            return spots_data.map(spot_data => {
                const user = User.findById(spot_data.user_id);
                return new AirportSpot(spot_data.airport_code, user, spot_data.id);
            });
        }
        return [];
    }

    static findByUser(user) {
        const spots_data = airportSpotRepository.findByUser(user.id);
        if (spots_data) {
            return spots_data.map(spot_data => {
                return new AirportSpot(spot_data.airport_code, user, spot_data.id);
            });
        }
        return [];
    }

    static remove(airportCode, userId) {
        return airportSpotRepository.remove(airportCode, userId);
    }
}
