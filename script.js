document.addEventListener('DOMContentLoaded', () => {
    const apiKey = '8c50962218ac27a59f73773ca3964601';
    const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

    // Get DOM elements and verify they exist
    const elements = {
        locationInput: document.getElementById('locationInput'),
        searchButton: document.getElementById('searchButton'),
        location: document.getElementById('location'),
        temperature: document.getElementById('temperature'),
        description: document.getElementById('description')
    };

    // Verify all elements are found
    for (const [key, element] of Object.entries(elements)) {
        if (!element) {
            console.error(`Error: Element "${key}" not found in the DOM`);
            return;
        }
    }

    elements.searchButton.addEventListener('click', () => {
        const location = elements.locationInput.value;
        if (location) {
            fetchWeather(location);
        }
    });

    function fetchWeather(location) {
        const url = `${apiUrl}?q=${location}&appid=${apiKey}&units=metric`;

        fetch(url)
            .then(response => response.json())
            .then(data => {
                if (data.cod !== 200) {
                    throw new Error(data.message || 'Weather data not found');
                }
                elements.location.textContent = data.name;
                elements.temperature.textContent = `${Math.round(data.main.temp)}°C`;
                elements.description.textContent = data.weather[0].description;
            })
            .catch(error => {
                elements.location.textContent = 'Error: ' + error.message;
                elements.temperature.textContent = '';
                elements.description.textContent = '';
                console.error('Error fetching weather data:', error);
            });
    }
});
