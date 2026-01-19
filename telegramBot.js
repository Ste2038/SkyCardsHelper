import TelegramBot from 'node-telegram-bot-api';
import User from './user.js';
import PlaneSpot from './planeSpot.js';
import AirportSpot from './airportSpot.js';

// replace the value below with the Telegram token you receive from @BotFather
const token = process.env.TELEGRAM_TOKEN;

// Create a bot that uses 'polling' to fetch new updates
export const bot = new TelegramBot(token, {polling: true});

export function getPlaneSpotters(icao) {
    const spots = PlaneSpot.findByIcao(icao.toUpperCase());
    if (spots && spots.length > 0) {
        return spots.map(spot => {
            return {
                username: spot.user.username,
                chatId: spot.user.telegram_id
            };
        });
    }
    return [];
}

export function getAirportSpotters(airportCode) {
    const spots = AirportSpot.findByAirportCode(airportCode.toUpperCase());
    if (spots && spots.length > 0) {
        return spots.map(spot => {
            return {
                username: spot.user.username,
                chatId: spot.user.telegram_id
            };
        });
    }
    return [];
}

bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const telegramId = msg.from.id;
    const username = msg.from.username;
    const textRaw = (msg.text || '').trim();
    const textLower = textRaw.toLowerCase();

    let user = User.findByTelegramId(telegramId);

    if (!user) {
        console.log(`User with telegram id ${telegramId} not found, creating new user.`);
        user = new User(username, telegramId);
        user.save();
        bot.sendMessage(chatId, `Welcome ${username}! Your account has been created.`);
        return;
    }

    const addPlaneMatch = textRaw.match(/^plane\s+(\S+)/i);
    const removePlaneMatch = textRaw.match(/^remove\s+plane\s+(\S+)/i);
    const listPlanesMatch = /^list\s+planes$/i.test(textLower);
    
    const addAirportMatch = textRaw.match(/^airport\s+(\S+)/i);
    const removeAirportMatch = textRaw.match(/^remove\s+airport\s+(\S+)/i);
    const listAirportsMatch = /^list\s+airports$/i.test(textLower);

    if (addPlaneMatch) {
        const icaoUpper = addPlaneMatch[1].toUpperCase();
        const planeSpot = new PlaneSpot(icaoUpper, user);
        planeSpot.save();
        bot.sendMessage(chatId, `You are now spotting ${icaoUpper}.`);
    } else if (removePlaneMatch) {
        const icao = removePlaneMatch[1].toUpperCase();
        const changes = PlaneSpot.remove(icao, user.id);
        if (changes > 0) {
            bot.sendMessage(chatId, `You are no longer spotting ${icao}.`);
        } else {
            bot.sendMessage(chatId, `You were not spotting ${icao}.`);
        }
    } else if (listPlanesMatch) {
        const spots = PlaneSpot.findByUser(user);
        if (spots && spots.length > 0) {
            const icaoList = spots.map(spot => spot.icao).join('\n');
            bot.sendMessage(chatId, `You are spotting the following planes:\n${icaoList}`);
        } else {
            bot.sendMessage(chatId, `You are not spotting any planes yet.`);
        }
    } else if (addAirportMatch) {
        const airportCodeUpper = addAirportMatch[1].toUpperCase();
        const airportSpot = new AirportSpot(airportCodeUpper, user);
        airportSpot.save();
        bot.sendMessage(chatId, `You are now spotting ${airportCodeUpper}.`);
    } else if (removeAirportMatch) {
        const airportCode = removeAirportMatch[1].toUpperCase();
        const changes = AirportSpot.remove(airportCode, user.id);
        if (changes > 0) {
            bot.sendMessage(chatId, `You are no longer spotting ${airportCode}.`);
        } else {
            bot.sendMessage(chatId, `You were not spotting ${airportCode}.`);
        }
    } else if (listAirportsMatch) {
        const spots = AirportSpot.findByUser(user);
        if (spots && spots.length > 0) {
            const airportList = spots.map(spot => spot.airportCode).join('\n');
            bot.sendMessage(chatId, `You are spotting the following airports:\n${airportList}`);
        } else {
            bot.sendMessage(chatId, `You are not spotting any airports yet.`);
        }
    } else {
        bot.sendMessage(chatId, `Available commands:\n- plane <icao> - to add a plane to your spotting list\n- remove plane <icao> - to remove a plane from your spotting list\n- list planes - to see your list of spotted planes\n\n- airport <code> - to add an airport to your spotting list\n- remove airport <code> - to remove an airport from your spotting list\n- list airports - to see your list of spotted airports`);
    }
});
