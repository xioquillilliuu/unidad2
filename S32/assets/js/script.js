class Person {
    #cellphone;

    constructor(firstName,lastName,age,height,wight,cellphone){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        this.height = height;
        this.wight = wight;
        this.#cellphone = cellphone
    
    }
    sayhello() {
        console.log("Hola a todos, un saludo del el metodo de clase Person.");}

        introduce(){
            return`Hola,me llamo ${this.firstName} ${this.lastName} y tengo ${this.age} años.`
        }
    
        getCellphone(){
            return this.#cellphone;
        }
}

let person1 = new Person("Xiomara","Quillilli",17,1.54,43,"901272651");
console.log(person1);
console.log(person1.height)


console.log("METODOS");
person1.sayhello();
console.log(person1.introduce());

console.log(person1.getCellphone())

console.log("---------------------------------------------------------")
console.log("HERENCIA")

class Chef extends Person {
    constructor (firstName,lastName,age,height,wight,cellphone,restaurant,favoriteFood) {
        super(firstName,lastName,age,height,wight,cellphone);
       
        this.restaurant = restaurant;
        this.favoriteFood = favoriteFood;
    }
}

let chef1 = new Chef(
    "Alfredo","Linguini",18,1.8,60,"984560391","Gusteau","Lasagna"
)
console.log(chef1);
console.log(chef1.lastName);
console.log(chef1.favoriteFood);

