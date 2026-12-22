# WeatherNow - Weather Dashboard

## Project Description

WeatherNow is a responsive weather application built using React and JavaScript. The application connects to the Weatherstack API to retrieve real-time weather information for cities around the world.

Users can search for a city and view its current temperature, weather conditions, humidity, wind speed, and visibility.

## Technologies Used

- React
- JavaScript
- Vite
- React Router
- Node.js
- Express
- CSS
- Weatherstack API

## Installation Instructions

1. Clone the repository:

   `git clone YOUR_REPOSITORY_URL`

2. Navigate into the project directory:

   `cd weathernow`

3. Install frontend dependencies:

   `cd client && npm install`

4. Install backend dependencies:

   `cd ../server && npm install`

5. Create a `.env` file inside the server directory and add your Weatherstack API key:

   `WEATHERSTACK_API_KEY=your_api_key`

6. Start the backend server:

   `node server.js`

7. In another terminal, start the React application:

   `cd client && npm run dev`

8. Open the local URL provided by Vite.

## API Information

**API Provider:** Weatherstack

**API Documentation:** https://docs.apilayer.com/weatherstack/

**Endpoint:**

`https://api.weatherstack.com/current`

**Parameters:**
- access_key: Weatherstack API key
- query: City name
- units: Temperature measurement system

The application uses a Node.js backend to securely communicate with the Weatherstack API.

## Challenges and Known Bugs

Potential challenges during development include:

- Handling invalid city searches.
- Managing API request errors.
- Protecting API credentials.
- Handling loading states while retrieving weather data.
- Ensuring responsive styling across devices.
- Working within the API's monthly request limitations.

## Future Improvements

- Add weather forecast functionality.
- Add a list of favorite cities.
- Add geolocation support.
- Add light and dark themes.