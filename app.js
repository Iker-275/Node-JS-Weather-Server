const express = require("express");
const https = require("https");
const bodyparser = require("body-parser");
const app = express();
app.use(bodyparser.urlencoded({extended:true}));

app.get("/",function(req,res){
// const url = "https://api.openweathermap.org/data/2.5/weather?q=London&&appid=50dbb82b48a1b8b274ead08c0761e36e&units=metric";

   res.sendFile(__dirname + "/index.html");
});
app.post("/weather",function(req,res){
   console.log( req.body.cityName);

   const query = req.body.cityName;
const url = "https://api.openweathermap.org/data/2.5/weather?q=" +query+" &&appid=50dbb82b48a1b8b274ead08c0761e36e&units=metric";

 https.get(url,function(response){
console.log(response.statusCode);

response.on("data",function(data){
    const weatherData = JSON.parse(data);

    const temp = weatherData.main.temp;
    const weatherDesc = weatherData.weather[0].description;
    const weatherIcon = weatherData.weather[0].icon;

    const iconRender = "https://openweathermap.org/img/wn/" + weatherIcon + "@2x.png";
    const weatherIntro = "The weather is currently ";
    const tempIntro = "The temperature in" + query +" is  ";
    const breakTag = "<br>";


    console.log(weatherIcon);
    res.write("<h1>The temperature in "+ query +" is  " + temp + "degree celcius <\h1>");
    res.write("<p>"+weatherIntro + weatherDesc +"</p>");
    res.write("<img src="+iconRender + "></img>");
    res.send(  );
});
 });

});

app.listen(3000,function(){
    console.log("Server running on port 3000");
});