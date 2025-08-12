// Lớp Person (abstract class):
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
// Thuộc tính:
// name: Tên của người (public).
// Phương thức:
// displayInfo(): Phương thức in thông tin của đối tượng, được cài đặt trong lớp Person 
// Lớp Student:
// Lớp con kế thừa từ lớp Person.
// Thêm thuộc tính:
// id: Mã sinh viên.
// Phương thức:
// displayInfo(): Ghi đè phương thức displayInfo() từ lớp Person để in thông tin về mã sinh viên và tên sinh viên.
// Lớp Teacher:
// Lớp con kế thừa từ lớp Person.
// Thêm thuộc tính:
// subject: Môn học mà giáo viên giảng dạy.
// Phương thức:
// displayInfo(): Ghi đè phương thức displayInfo() từ lớp Person để in thông tin về tên giáo viên và môn học.
// Yêu cầu:
// Tạo đối tượng từ lớp Student và lớp Teacher, sau đó gọi phương thức displayInfo() để in thông tin tương ứng:
// Đối với Student: in ra id và name.
// Đối với Teacher: in ra name và subject.
var Person = /** @class */ (function () {
    function Person(name) {
        this.name = name;
    }
    Person.prototype.displayInfo = function () {
        console.log("T\u00EAn: ".concat(this.name));
    };
    return Person;
}());
var Student = /** @class */ (function (_super) {
    __extends(Student, _super);
    function Student(name, id) {
        var _this = _super.call(this, name) || this;
        _this.id = id;
        return _this;
    }
    Student.prototype.displayInfo = function () {
        console.log("M\u00E3 sinh vi\u00EAn: ".concat(this.id, ", T\u00EAn: ").concat(this.name));
    };
    return Student;
}(Person));
var Teacher = /** @class */ (function (_super) {
    __extends(Teacher, _super);
    function Teacher(name, subject) {
        var _this = _super.call(this, name) || this;
        _this.subject = subject;
        return _this;
    }
    Teacher.prototype.printInfo = function () {
        console.log("T\u00EAn gi\u00E1o vi\u00EAn: ".concat(this.name, ", M\u00F4n h\u1ECDc: ").concat(this.subject));
    };
    return Teacher;
}(Person));
var Student1 = new Student("Nguyễn Văn A", "SV001");
var Teacher1 = new Teacher("Trần Thị B", "Toán học");
Student1.displayInfo();
Teacher1.printInfo();
