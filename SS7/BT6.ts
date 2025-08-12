class Account {
    public id: number;
    public userName: string;
    private password: string;
    public isLogin: boolean | string;
    public role: string;
    constructor(id: number, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;   
        this.password = password;
        this.isLogin = "false";
        this.role = role;
    }
    public login(password: string): void {
        if (this.password === password) {
            this.isLogin = true;    
            console.log("Đăng nhập thành công");
        } else {
            console.log("Sai mật khẩu");
        }
    }
    public logout(): void {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        }
    }   
}

class userAcc extends Account { 
    public status: string;
    constructor(id: number, userName: string, password: string, role: string, status: string) {
        super(id, userName, password, role);
        this.status = status;
    }

    public login(password: string): void {
        if (this.status === "active") {
            super.login(password);  
        } else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
            this.isLogin = false;
        }
    }

    public logout(): void {
        if (this.isLogin) {
            super.logout();
        }
    }   
}
class adminAcc extends Account {
    public banUser(user: userAcc): void {
        user.status = "banned"; 
        console.log(`Người dùng ${user.userName} đã bị cấm.`);
    }
    public unbanUser(user: userAcc): void {
        user.status = "active";
        console.log(`Người dùng ${user.userName} đã được mở khóa.`);
    }
}

// Tạo đối tượng từ lớp userAcc
const user1 = new userAcc(1, "user1", "password123", "user", "active");
user1.login("password123"); 
user1.logout();
const user2 = new userAcc(2, "user2", "password456", "admin", "banned");
user2.login("password456"); 
user2.logout(); 
const user3 = new userAcc(3, "user3", "password789", "user", "active");
user3.login("wrongpassword"); 
const admin = new adminAcc(4, "admin", "adminpass", "admin");
admin.banUser(user1);
admin.unbanUser(user1); 