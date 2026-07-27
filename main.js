const user = {
    name: "Олексій",
    email: "alex@example.com",
    password: "SuperSecurePassword123",
    hobby: "reading",
    premium: true
};

user.mood = "happy"

user.hobby = 'chess'

user.premium = false

const keys = Object.keys(user)

console.log(keys);


function countProps(obj) {
    return Object.keys(obj).length;
}

console.log(countProps(user));

// ==============================================

const users = {
    name: "Олексій",
    email: "alex@example.com",
    hobby: "skydiving",
    premium: false,
    mood: "happy"
};

const emptyObj = {};

console.log("в users", countProps(users)); 
console.log("пустой", countProps(emptyObj)); 

// ===================================================================================

function findBestEmployee(employees) {
    let bestEmployee = '';
    let maxTasks = 0;

    for (const employee in employees) {
        if (employees[employee] > maxTasks) {
            maxTasks = employees[employee];
            bestEmployee = employee;
        }
    }

    return bestEmployee;
}

// =======================================================================

const department1 = {
    mango: 100,
    poly: 150,
    alfred: 80,
};


function countTotalSalary(employees) {
    let totalSalary = 0;

    const salaries = Object.values(employees);

    // Додаємо кожну зарплату до загальної суми
    for (const salary of salaries) {
        totalSalary += salary;
    }

    return totalSalary;
}
// ================================================================================

function getAllPropValues(arr, prop) {
    return arr.map(obj => obj[prop]);
}

// ==============================================================


const products = [
    { name: 'Радар', price: 1300, quantity: 4 },
    { name: 'Сканер', price: 2700, quantity: 3 },
    { name: 'Дроїд', price: 400, quantity: 7 },
    { name: 'Захоплення', price: 1200, quantity: 2 },
];


function calculateTotalPrice(Products, productName) {
    for (const product of Products) {
        if (product.name === productName) {
            return product.price * product.quantity;
        }
    }

    return 0;
}

console.log("цена радаров:", calculateTotalPrice(products, 'Радар')); 