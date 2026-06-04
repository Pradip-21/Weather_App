document.getElementById("go").addEventListener("click", async function () {

    const sity = document.getElementById("city").value.trim();

    if (!sity) {
        alert("Please enter a city");
        return;
    }

    const encodedCity = encodeURIComponent(sity);

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&appid=${api}&units=metric`;

    try {

        const bottle = await fetch(url);
        const data = await bottle.json();

        if (data.cod !== 200) {
            alert(data.message);
            return;
        }

        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temp").textContent =
            ` ${data.main.temp}°C`;

        document.getElementById("weather").textContent =
            ` ${data.weather[0].description}`;

    } catch (error) {

        console.error(error);
        alert("Something went wrong. Please try again.");

    }

});