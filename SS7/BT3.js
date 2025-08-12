var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Animal = /** @class */ (function () {
    function Animal(name) {
        this.name = name;
    }
    Animal.prototype.printName = function () {
        console.log("T\u00EAn \u0111\u1ED9ng v\u1EADt: ".concat(this.name));
    };
    return Animal;
}());
var Cat = /** @class */ (function (_super) {
    __extends(Cat, _super);
    function Cat(name) {
        return _super.call(this, name) || this;
    }
    Cat.prototype.makeNoise = function () {
        console.log("Meo meo");
    };
    Cat.prototype.printName = function () {
        console.log("T\u00EAn m\u00E8o: ".concat(this.name));
    };
    return Cat;
}(Animal));
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog(name) {
        return _super.call(this, name) || this;
    }
    Dog.prototype.makeNoise = function () {
        console.log("Gâu gâu");
    };
    Dog.prototype.printName = function () {
        console.log("T\u00EAn ch\u00F3: ".concat(this.name));
    };
    return Dog;
}(Animal));
var myCat = new Cat("Mèo Tom");
var myDog = new Dog("Chó Jerry");
myCat.printName();
myCat.makeNoise();
myDog.printName();
myDog.makeNoise();
