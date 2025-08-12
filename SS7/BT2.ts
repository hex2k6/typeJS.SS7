
class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: string;
    constructor(name: string, speed:string, id:string) {
        this.name = name;
        //@ts-ignore
        this.speed = speed;
        this.id = id;
    }
    public slowDown(amount:number): void {
        this.speed -= 10;
        if (this.speed < 0) this.speed = 0; 
    }
    public speedUp(amount:number): void {
        this.speed += amount;
    }
    public showSpeed(): void {
        console.log(`Current speed of ${this.name} is ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    private gear: number;
    constructor(name: string, speed: string, id: string, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }
    public showInfo(): void {
        console.log(`Bicycle Name: ${this.name}`);
        console.log(`Speed: ${this.speed} km/h`);
        console.log(`ID: ${this.id}`);
        console.log(`Gear: ${this.gear}`);
    }
}
let bike = new Bicycle("Mountain Bike", "20", "B123", 5);
bike.showInfo();
bike.speedUp(10);
bike.showSpeed();
bike.slowDown(5);
bike.showSpeed();
