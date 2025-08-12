
abstract class Animal {
    public name: string;

    constructor(name:string){
        this.name = name;
    }
    abstract makeNoise(): void;

    printName(): void {
        console.log(`Tên động vật: ${this.name}`);
    }
}
class Cat extends Animal {
    constructor(name: string) {
        super(name);
    }
    makeNoise(): void {
        console.log("Meo meo");
    }
    printName(): void {
        console.log(`Tên mèo: ${this.name}`);
    }
}

class Dog extends Animal {
    constructor(name: string) {
        super(name);
    }
    makeNoise(): void {
        console.log("Gâu gâu");
    }
    printName(): void {
        console.log(`Tên chó: ${this.name}`);
    }       
}


const myCat = new Cat("Mèo Tom");
const myDog = new Dog("Chó Jerry");
myCat.printName();
myCat.makeNoise();
myDog.printName();
myDog.makeNoise();