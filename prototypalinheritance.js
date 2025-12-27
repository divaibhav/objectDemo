let car = {
    //property name : value
    name : "Toyota",
    color : "Red",
    "model number" : 78945,
    start : function(){
        console.log("Engine started");
        
    },
    setColor: function(value){
        this.color = value;
    }
}

let electricCar = {
    batteryCapacity : 75,

    __proto__: car,

    charging: function(){
        console.log("Car is charging");
        
    },
    start: function(){
        console.log("Electric car started");
        
    }
}
console.log(electricCar.name);

electricCar.name = "Tata";
electricCar.color = "Green";
electricCar["model number"] = "Mh123";
electricCar.start();
electricCar.charging();
car.setColor("pink");
console.log("Electric");

console.log(electricCar);
console.log("CAR");
console.log(car);

