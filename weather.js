document.getElementById("myform").addEventListener('submit',function(e){
    e.preventDefault()
    let citydata=document.getElementById('city').value;
    let apikey="78da30887b5996aa806409bee1676e88"
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${citydata}&appid=${apikey}&units=metric`)
    .then((res)=>{
        let cityname = res.data.name;
        let temperature = res.data.main.temp;
        let condition = res.data.weather[0].description;

        document.getElementById("result").innerHTML = `
            <h2>City: ${cityname}</h2>
            <h3>Temperature: ${temperature}°C</h3>
            <h3>Weather: ${condition}</h3>
        `;
    })
    .catch((res)=>{
        document.getElementById('result').innerHTML='city not found';
        console.log(res)
    })
})