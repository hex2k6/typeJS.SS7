class employee {
    public name: string;
    protected company: string;
    private phone: string;
    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    public printInfo(): void {
        console.log(`Name: ${this.name}`);
        console.log(`Company: ${this.company}`);
        console.log(`Phone: ${this.phone}`);
    }
}
class manager extends employee {
    public teamSize: number; 
    constructor(name: string, company: string, phone: string, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    public printInfo(): void {
        super.printInfo();  
        console.log(`Team Size: ${this.teamSize}`);
    }
}

let emp = new employee("Alice", "TechCorp", "123-456-7890");
emp.printInfo();