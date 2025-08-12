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
var adminAcc = /** @class */ (function (_super) {
    __extends(adminAcc, _super);
    function adminAcc() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    adminAcc.prototype.banUser = function (user) {
        user.status = "banned";
        console.log("Ng\u01B0\u1EDDi d\u00F9ng ".concat(user.userName, " \u0111\u00E3 b\u1ECB c\u1EA5m."));
    };
    adminAcc.prototype.unbanUser = function (user) {
        user.status = "active";
        console.log("Ng\u01B0\u1EDDi d\u00F9ng ".concat(user.userName, " \u0111\u00E3 \u0111\u01B0\u1EE3c m\u1EDF kh\u00F3a."));
    };
    return adminAcc;
}(Account));
// Tạo đối tượng từ lớp userAcc
var user1 = new userAcc(1, "user1", "password123", "user", "active");
user1.login("password123");
user1.logout();
var user2 = new userAcc(2, "user2", "password456", "admin", "banned");
user2.login("password456");
user2.logout();
var user3 = new userAcc(3, "user3", "password789", "user", "active");
user3.login("wrongpassword");
var admin = new adminAcc(4, "admin", "adminpass", "admin");
admin.banUser(user1);
admin.unbanUser(user1);
