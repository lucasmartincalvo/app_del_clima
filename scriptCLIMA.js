    document
        .getElementById("buscar")
        .addEventListener("click", buscarCiudad);
    document
        .getElementById("ciudad")
        .addEventListener(`keydown`, function(event) {
            if (event.key === 'Enter') {
            event.preventDefault(); // Evita el comportamiento por defecto (como enviar un formulario)
            console.log('Se presionó la tecla Enter en el input');
            buscarCiudad();
            
        }
    });

async function buscarCiudad() {
    const apikey = `62ebb221b69e09b3b8eadfac80910dad`;
    const ciudad = document.getElementById("ciudad").value.trim();

    if (ciudad === "") {
        alert("Escriba una ciudad");
        return;
    }

    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apikey}&units=metric`;

    try {
        const respuesta = await fetch(URL);
        const datos = await respuesta.json();

        if (datos.cod !== 200) {
            document.getElementById("error").textContent = "Ciudad no encontrada";
            document.getElementsByClassName("datos")[0].style.display = "none";
            return;
        }
        
        document.getElementById("error").textContent = "";
        document.getElementById("city").textContent = `${datos.name}, ${datos.sys.country}`;
        document.getElementById("temp").textContent = `${Math.round(datos.main.temp)}°C`;
        document.getElementById("minmax").textContent =
            `min: ${Math.round(datos.main.temp_min)}°C  max: ${Math.round(datos.main.temp_max)}°C`;
        document.getElementById("humedad").textContent = `${datos.main.humidity}%`;
        document.getElementById("viento").textContent = `${datos.wind.speed} km/h`;

        const condicion = datos.weather[0].main;
        actualizarImagenClima(condicion);
        document.getElementById("hum-img").style.display = "block";
        document.getElementById("viento-img").style.display = "block";

        document.getElementById("ciudad").value = "";
        localStorage.setItem("ultimaCiudad", ciudad);
    } catch (error) {
        console.error(error);
        alert("Ocurrió un error al buscar el clima");
    }
}   

function actualizarImagenClima(condicion) {
        const imgClima = document.getElementById('imagenClima');

        switch (condicion) {
            case 'Thunderstorm':
                imgClima.src = 'img/thunderstorm.png';
                break;
            case 'Drizzle':
                imgClima.src = 'img/drizzle.png';
                break;
            case 'Rain':
                imgClima.src = 'img/rain.png';
                break;
            case 'Snow':
                imgClima.src = 'img/snow.png';
                break;
            case 'Mist':
                imgClima.src = 'img/mist.png';
                break;
            case 'Clear':
                imgClima.src = 'img/clear.png';
                break;
            case 'Clouds':
                imgClima.src = 'img/clouds.png';
                break;
            default:
                imgClima.src = 'img/default.png'; // Imagen por defecto
        }
    }

   window.onload = () => {
    const ultimaCiudad = localStorage.getItem("ultimaCiudad") || "Buenos Aires";
    document.getElementById("ciudad").value = ultimaCiudad;
    buscarCiudad();
}