import "./style.css";
import { MeteoService } from "./meteo-service.js";
import { Chart, LineController, CategoryScale, LinearScale, PointElement, LineElement, TimeScale} from "chart.js";
import 'chartjs-adapter-moment';

const service = new MeteoService();

service.getMeteoData().then(meteoData => displayMeteo(meteoData));

function displayMeteo(meteoData) {

    const temperaturepoints = getTemperaturePoints(meteoData);
    const rainpoints = getRainPoints(meteoData);
    const windpoints = getWindPoints(meteoData);

    testChart("temperature-chart", temperaturepoints);
    testChart("rain-chart", rainpoints);
    testChart("wind-chart", windpoints);

    const container = document.getElementById('app');
    container.innerHTML = "";

    console.log("meteo data", meteoData);

    for (const data of meteoData) {

        const card = document.createElement('div');
        card.classList.add('card');

        const header = document.createElement("div");
        header.classList.add("card-header");
        header.textContent = data.time;

        const tooltip = document.createElement("div");
        tooltip.classList.add("tooltip");
        tooltip.innerHTML = `
            <strong>Meteo</strong><br>
            🌡 ${data.temperature} °C<br>
            🌧 ${data.rain} mm<br>
            💨 ${data.wind} km/h
        `;

        const imgCode = document.createElement('img');
        imgCode.src = "/public/" + data.code + "d.png";
        imgCode.style.backgroundColor = "lightblue";

        container.appendChild(card);
        card.appendChild(imgCode);
        header.appendChild(tooltip);
        card.appendChild(header);
    }

}

function getTemperaturePoints(meteoData) {
    console.log("meteo data for temp", meteoData);

    const points = [];

    for (const data of meteoData) {
        const point = {
            x: data.time,
            y: data.temperature
        };
        points.push(point);
        
    }

    return points;
}

function getRainPoints(meteoData) {
    return meteoData.map(data => {
        return {x: data.time, y: data.rain};
    });
    
}

function getWindPoints(meteoData) {
    return meteoData.map(data => ({ x: data.time, y: data.wind }));
}

function testChart(canvasId, dataPoints) {

    console.log("data points", dataPoints);

    Chart.register(LineController, CategoryScale, LinearScale, PointElement, LineElement, TimeScale);

    const labels = []

    const data = {
        labels: labels,
        datasets: [{
            label: 'My First Dataset',
            data: dataPoints,
            fill: false,
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1
        }]
    };

    const config = {
        type: 'line',
        data: data,
            options: {
        scales: {
            x: {
                type: 'time',
                
            }
        }
    }
    };

    const canvas = document.getElementById(canvasId)

    new Chart(canvas, config)

}

