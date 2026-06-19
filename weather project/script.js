const apikey="9123878597e681e10ef39d05eed49b08"
const input =document.querySelector("input");
const btn = document.querySelector("button");
const air= document.querySelector(".air h3");
const humid=document.querySelector(".humid h3");
const tem = document.querySelector(".tem");
const city = document.querySelector(".city");
const icon = document.querySelector(".icon");

async function checkweather(cityName) {

    try{
        const response = await  fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apikey}&units=metric`
);
        const data = await response.json();

        if(data.cod==="404"){
            console.log("city is not found")
            alert("city is not found")
            return
        }

         tem.innerHTML = `${Math.round(data.main.temp)}&deg;c`;
    city.innerHTML = data.name;
    air.innerHTML = `${data.wind.speed} km/hr`;
    humid.innerHTML = `${data.main.humidity}%`;

     // Change icon according to weather
    const weather = data.weather[0].main;

    if (weather === "Clouds") {
      icon.src = "./items/cloud-line.svg";
    } else if (weather === "Clear") {
      icon.src = "./items/sun-line.svg";
    } else if (weather === "Rain") {
      icon.src = "./items/rainy-line.svg";
    } else if (weather === "Mist") {
      icon.src = "./items/mist-line.svg";
    } else {
      icon.src = "./items/sun-line.svg";
    }
    }
    catch(error){
        alert("something went wrong");
        console.log(error)
    }
}

btn.addEventListener("click",()=>{
    const cityName=input.value.trim();
    if(cityName !=""){
        checkweather(cityName);
        input.value="";
    }
})
