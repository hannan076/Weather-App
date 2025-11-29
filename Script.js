function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "c5330ebcb6ce4e3ea4a224330252611"; 
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                document.getElementById("weatherResult").innerHTML =
                    `<p style="color:red;">City not found!</p>`;
                return;
            }
               let temp = data.current.temp_c;
               let tempImg = "Image/sun.png"; 
 
               if (temp <= 10) {
               tempImg = "Image/winter.png";       
            }
               else if (temp > 10 && temp <= 22) {
               tempImg = "Image/snowflake.png";      
            }
               else if (temp > 22 && temp <= 30) {
               tempImg = "Image/sun.png";    
            }
               else if (temp > 30) {
               tempImg = "Image/sunny.png";       
            }
            const html = `
                <h3>${data.location.name}, ${data.location.country}</h3>
                <img src="${tempImg}" class="main-icon" alt="Weather Icon">
                <div class="temp">${data.current.temp_c}°C</div>
                <div class="weather-info">
                    <div class="info-item">
                        <img src="Image/wind.png" alt="Wind Icon" style="margin-left:30px;">
                    </div>
                    <div class="info-item">
                        <img src="Image/humidity.png" alt="Humidity Icon" style="margin-right:40px;">
                    </div>
                </div>
                <div class="row">
                <p style="margin-left:20px;">Wind: ${data.current.wind_kph} kph</p>
                <p style="margin-left:230px;">Humidity: ${data.current.humidity}%</p>
                </div>          
                  `;
            document.getElementById("weatherResult").innerHTML = html;
        })
        .catch(err => {
            console.error(err);
            document.getElementById("weatherResult").innerHTML =
                `<p style="color:red;">Error fetching data</p>`;
        });
}
