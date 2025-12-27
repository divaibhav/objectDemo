//constructor function
function Pet(name, age, breed, hungerLevel){
    this.name = name;
    this.age = age;
    this.breed = breed;
    this.hungerLevel = hungerLevel;
    // defineing function
    this.feed = function (){
        this.hungerLevel--;
        console.log(name + " Feeded");
        
    };
    this.play= function(){
        this.hungerLevel++;
        console.log(name + "playing");
        
    }
}

let pet1 = new Pet("Cutie", 3, "Shizu", 1);
console.log(pet1);

let pet2 = new Pet("Joyi", 2, "any", 4);
console.log(pet2);

if(pet1.hungerLevel >= 5){
    pet1.feed();
}
if(pet2.hungerLevel >= 5){
    pet2.feed();
}
//define a play method, when pet plays, it gets hungry.
console.log(pet1.hungerLevel);


for(let key in pet1){
    console.log("Key :" + key);
    console.log("Value :" + pet1[key]);
    
    
}


