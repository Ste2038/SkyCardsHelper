import User from './user.js';
import { userRepository } from './userRepository.js'; // Keep for deletion
import { bot, getPlaneSpotters, getAirportSpotters } from './telegramBot.js'; // This will start the bot

// Make sure to set the TELEGRAM_TOKEN and AIRLABS_API_KEY environment variables
async function getRealtimeFlights() {
  try {
    const apiKey = process.env.AIRLABS_API_KEY;
    if (!apiKey) {
      console.error("AIRLABS_API_KEY environment variable is not set");
      return;
    }

    const response = await fetch(`https://airlabs.co/api/v9/flights?api_key=${apiKey}`);
    if (!response.ok) {
      console.error(`API request failed with status: ${response.status}`);
      return;
    }

    const jsonData = await response.json();
    let flights = [];
    
    if (jsonData.response && jsonData.response.length > 0) {
      console.log(jsonData.response.length);
      jsonData.response.forEach(flightData => {
        if(flightData.status && flightData.status != "landed"){
          flights.push(flightData);
        }
      });
    } else {
      console.log("No response data found or response is empty.");
      return;
    }

    console.log(flights[0]);

    const flightIcaoMap = new Map();
    flights.forEach(flight => {
      if (flight.flight_icao && flight.aircraft_icao) {
        if(!flightIcaoMap.has(flight.aircraft_icao)){
          flightIcaoMap.set(flight.aircraft_icao, [flight.flight_icao]);
        }
        else{
          const existingFlights = flightIcaoMap.get(flight.aircraft_icao);
          existingFlights.push(flight.flight_icao);
          flightIcaoMap.set(flight.aircraft_icao, existingFlights);
        }
      }
    });

    const uniqueAircraftIcaos = [...flightIcaoMap.keys()];

    uniqueAircraftIcaos.forEach(aircraftIcao => {
      const spotters = getPlaneSpotters(aircraftIcao.toUpperCase());
      spotters.forEach(spotter => {
        bot.sendMessage(spotter.chatId, `The plane ${aircraftIcao} you are spotting is currently flying!\nFlights: \n${flightIcaoMap.get(aircraftIcao).join('\n')}`);
      });
    });

    const airportIataMap = new Map();
    flights.forEach(flight => {
      if (flight.flight_icao && flight.arr_iata) {
        if(!airportIataMap.has(flight.arr_iata)){
          airportIataMap.set(flight.arr_iata, [flight.flight_icao]);
        }
        else{
          const existingFlights = airportIataMap.get(flight.arr_iata);
          existingFlights.push(flight.flight_icao);
          airportIataMap.set(flight.arr_iata, existingFlights);
        }
      }
    });

    const uniqueAirportIatas = [...airportIataMap.keys()];

    uniqueAirportIatas.forEach(airportIata => {
      const spotters = getAirportSpotters(airportIata.toUpperCase());
      spotters.forEach(spotter => {
        bot.sendMessage(spotter.chatId, `A plane is landing at the airport ${airportIata} you are spotting!\nFlights: \n${airportIataMap.get(airportIata).join('\n')}`);
      });
    });

  } catch (err) {
    console.error("Error fetching flights from API:", err);
  }
}

getRealtimeFlights();
setInterval(getRealtimeFlights, 5 * 60 * 1000);
