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
var Account = /** @class */ (function () {
    function Account(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = "false";
        this.role = role;
    }
    Account.prototype.login = function (password) {
        if (this.password === password) {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        }
        else {
            console.log("Sai mật khẩu");
        }
    };
    Account.prototype.logout = function () {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        }
    };
    return Account;
}());
var userAcc = /** @class */ (function (_super) {
    __extends(userAcc, _super);
    function userAcc(id, userName, password, role, status) {
        var _this = _super.call(this, id, userName, password, role) || this;
        _this.status = status;
        return _this;
    }
    userAcc.prototype.login = function (password) {
        if (this.status === "active") {
            _super.prototype.login.call(this, password);
        }
        else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
            this.isLogin = false;
        }
    };
    userAcc.prototype.logout = function () {
        if (this.isLogin) {
            _super.prototype.logout.call(this);
        }
    };
    return userAcc;
}(Account));
// Tạo đối tượng từ lớp userAcc
var user1 = new userAcc(1, "user1", "password123", "user", "active");
user1.login("password123");
user1.logout(); // Đăng xuất thành công
var user2 = new userAcc(2, "user2", "password456", "admin", "banned");
user2.login("password456"); // Tài khoản đã bị khóa
user2.logout(); // Không làm gì cả
var user3 = new userAcc(3, "user3", "password789", "user", "active");
user3.login("wrongpassword"); // Sai mật khẩu
user3.logout();
