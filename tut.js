//Hello World

var mettro = 'Boy';
let gig = 'Alone';
let all = mettro + gig
console.log(all);

class Car {
    constructor(name, price,color,model) {
        this.name = name;
        this.price = price;
        this.year = color;
        this.model = model;
    }
    
    car() {

        console.log('Name of the','is',' ',this.name);
        console.log('price of this car ','is ',this.price);
        console.log('the color of this car is',this.color);
        console.log('then model of this car is',this.model);
    }
    total(sales){
       return this.price + (this.price * sales);
    }
    
}
const sales = 10;
const car1 = new Car('Benz','$10000','Red','2025');
const car2 = new Car('Toyota','$12000','yellow','2024');

console.log(car1);
console.log(car2);

const spent = car1.total(sales);
console.log(spent);




