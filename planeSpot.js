import { planeSpotRepository } from './planeSpotRepository.js';
import User from './user.js';

export default class PlaneSpot {
    constructor(icao, user, id = null) {
        this.id = id;
        this.icao = icao.toUpperCase();
        this.user = user;
    }

    save() {
        if (this.id) {
            // Update not implemented
            return;
        } else {
            const newId = planeSpotRepository.create(this);
            this.id = newId;
            return newId;
        }
    }

    static findByIcaoAndUser(icao, user) {
        const spot_data = planeSpotRepository.findByIcaoAndUser(icao, user.id);
        if (spot_data) {
            return new PlaneSpot(spot_data.icao, user, spot_data.id);
        }
        return null;
    }

    static findByIcao(icao) {
        const spots_data = planeSpotRepository.findByIcao(icao);
        if (spots_data) {
            return spots_data.map(spot_data => {
                const user = User.findById(spot_data.user_id);
                return new PlaneSpot(spot_data.icao, user, spot_data.id);
            });
        }
        return [];
    }

    static findByUser(user) {
        const spots_data = planeSpotRepository.findByUser(user.id);
        if (spots_data) {
            return spots_data.map(spot_data => {
                return new PlaneSpot(spot_data.icao, user, spot_data.id);
            });
        }
        return [];
    }

    static remove(icao, userId) {
        return planeSpotRepository.remove(icao, userId);
    }
}