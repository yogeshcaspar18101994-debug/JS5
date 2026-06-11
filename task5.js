// task 1 :  Student Management System

const students = [
    { id: 1, name: "Alice", Dept: "ECE", mark: 92},
    { id: 2, name: "Bobby", Dept: "CSE", mark: 79},
    { id: 3, name: "carls", Dept: "MECH", mark: 76},
    { id: 4, name: "David", Dept: "IT", mark: 80},
    { id: 5, name: "Ethan", Dept: "CIVIL", mark: 97}
];
students.forEach(student => console.log(student.name));

let totalmarks = 0;
for (let i = 0; i < students.length; i++){
   totalmarks += students[i].mark;
}
console.log("Total marks: " + totalmarks);

for (let i = 0; i < students.length; i++){
    if (students[i].mark > 80){
        console.log(students[i].name + " scored: " + students[i].mark);
    }
}
function getGrade(mark){
    if (mark >= 90) return "A";
    if (mark >= 75) return "B";
    if (mark >= 50) return "C";
    return "Fail";
}
function printStudentDetails(list){
    list.forEach(s => {
        const grade = getGrade(s.mark);
        console.log("ID: " + s.id + ", Name: " + s.name + ", Dept: " + s.Dept + ", Mark: " + s.mark + ", Grade: " + grade);
    });
}
printStudentDetails(students);

// task 2:Employee Payroll System

const employees = [
    { Id: 1, name: "Adhan", Salary: 34000, Department: "IT"},
    { Id: 2, name: "Balu", Salary: 40000, Department: "HR"},
    { Id: 3, name: "Chidh", Salary: 39000, Department: "TL"},
    { Id: 4, name: "Damu", Salary: 50000, Department: "Finance"},
    { Id: 5, name: "Elango", Salary: 30000, Department: "Marketing"}
];
employees.forEach(employee => console.log(employee.name));

let totalSalary = 0;
for (let i = 0; i < employees.length; i++){
   totalSalary += employees[i].Salary;
}
console.log("Total Salary: " + totalSalary);

for (let i = 0; i < employees.length; i++){
    if (employees[i].Salary > 30000){
        console.log(employees[i].name + " Earning: " + employees[i].Salary);
    }
}
function getDepartmentDescription (dept){
    switch (dept){
        case "IT":
            return "Supports the company with technology, systems, and infrastructure.";
        case "HR":
            return "Handles talent acquisition, employee relations, and onboarding.";
        case "TL":
            return "Team leads coordinate work, mentor members, and ensure delivery.";
        case "Finance":
            return "Manages budgets, payroll, and financial planning for the business.";
        case "Marketing":
            return "Manages brand awareness, social campaigns, and lead generation.";
        default:
            return "General company operations department.";
    }
}
function processPayrollReport(employeeList, callback){
    employeeList.forEach(employee => {
        callback(employee);
    });
}
function printPayrollDetails(emp){
    const description = getDepartmentDescription(emp.Department);
    console.log("ID:"+ emp.Id + "| Name:" + emp.name  + "| Department:" + emp.Department + "| Salary:" + emp.Salary);
    console.log("Dept Role:"+ description);
}
processPayrollReport(employees, printPayrollDetails);

// task 3: Online Food Order System

const FoodMenu = [
    { Id: 1, foodname: "Veg Soup", Price: 100, Category: "Starter"},
    { Id: 2, foodname: "Paneer Naan", Price: 150, Category: "Main Course"},
    { Id: 3, foodname: "Veg Pulao", Price: 200, Category: "Main Course"},
    { Id: 4, foodname: "Full Meals", Price: 250, Category: "Main Course"},
    { Id: 5, foodname: "Ice-Cream ", Price: 180, Category: "Dessert"}
];
FoodMenu.forEach(menu => console.log(menu.foodname));

let totalPrice = 0;
for (let i = 0; i < FoodMenu.length; i++){
   totalPrice += FoodMenu[i].Price;
}
console.log("Total Price: " + totalPrice);

for (let i = 0; i < FoodMenu.length; i++){
    if (FoodMenu[i].Price > 200){
        console.log(FoodMenu[i].foodname + " Price: " + FoodMenu[i].Price);
    }
}
function getCategoryDescription (Category){
    switch(Category){
        case "Starter":
            return "Appetizers to kickstart your meal.";
        case "Main Course":
            return "Hearty, filling, and traditional main dishes.";
        case "Dessert":
            return "Sweet treats to perfectly end your meal.";
        default:
            return "Delicious Food.";
    }
}
FoodMenu.forEach(item => {
  console.log(item.foodname + ": " + getCategoryDescription(item.Category));
});
function processOrder(foodname, callback){
    console.log("Processing Order for:"+ foodname);
        callback(foodname);
}
function confirmOrder(foodname){
    console.log("Order Confirmed! Your delicious food is on the way!!")
}
processOrder("Full Meals", confirmOrder)

// task 4: Movie Ticket Booking System

const movies = [
    { movieName: "Mr.X", ticketPrice: 15, availableSeats: 8, language: "Tamil" },
    { movieName: "Titanic", ticketPrice: 12, availableSeats: 5, language: "English" },
    { movieName: "Guardian", ticketPrice: 10, availableSeats: 0, language: "Korean" },
    { movieName: "RRR", ticketPrice: 14, availableSeats: 12, language: "Telugu" }
];
movies.forEach(movie => {
    console.log(movie.movieName);
});
const totalSeats = movies.reduce((sum, movie) => sum + movie.availableSeats, 0);
console.log("Total available seats:" + totalSeats);

function displayConfirmation(movieName, seatsRequested) {
    console.log("Success! Your booking for 4 tickets to Mr.X is confirmed.");
}
function bookMovieTicket(movieTitle, requestedSeats, confirmationCallback) {
    const movie = movies.find(m => m.movieName.toLowerCase() === movieTitle.toLowerCase());

    if (!movie) {
        console.log("Error: Movie " + movieTitle + " not found.");
        return;
    }
    switch (movie.language) {
        case "Tamil":
            console.log("Language Note: Subtitles are available upon request.");
            break;
        case "Korean":
        case "English":
        case "Telugu":
            console.log("Language Note: This film will be played with English subtitles.");
            break;
        default:
            console.log("Language Note: Check local theater listings for audio options.");
    }
    if (movie.availableSeats >= requestedSeats) {
        movie.availableSeats -= requestedSeats; 
        confirmationCallback(movie.movieName, requestedSeats);
    } else {
        console.log("Booking Failed");
    }
}
bookMovieTicket("Mr. X", 2, displayConfirmation);
bookMovieTicket("Guardian", 1, displayConfirmation);

// task 5 :  Hospital Patient Records

const patients = [
    { patientId: 101, patientName: "Mehan", age: 45, disease: "Flu" },
    { patientId: 102, patientName: "Rajiv", age: 68, disease: "Diabetes" },
    { patientId: 103, patientName: "Irin", age: 72, disease: "cold & cough" },
    { patientId: 104, patientName: "Caspar", age: 29, disease: "Fracture" }
];
patients.forEach(patients => console.log(patients.patientName));

let totalpatients = 0;
for (let i = 0; i < patients.length; i++){
   totalpatients += 1;
}
console.log("Total patients: " + totalpatients);

for (let i = 0; i < patients.length; i++){
    if (patients[i].age > 60){
        console.log(patients[i].patientName + " Age: " + patients[i].age);
    }
}
function getDiseaseDescription(disease) {
    let description = "";
    switch (disease.toLowerCase()) {
        case "flu":
            description = "Flu is a viral infection affecting the respiratory system. Treatment at General Medicine department includes antiviral medications and rest.";
            break;
        case "diabetes":
            description = "Diabetes is a chronic metabolic disorder. Specialized care at Endocrinology department includes insulin management and diet control.";
            break;
        case "cold & cough":
            description = "Cold and cough are common viral infections. General Medicine department provides symptomatic treatment and medications.";
            break;
        case "fracture":
            description = "Fracture is a break in the bone. Orthopedics department provides surgical and non-surgical treatment options.";
            break;
        default:
            description = "General health condition requiring specialized medical attention.";
    }
    return description;
}

patients.forEach(patient => {
    const description = getDiseaseDescription(patient.disease);
    console.log(patient.patientName + " - Disease: " + patient.disease + " | " + description);
});

function confirmAppointment(patientName, department) {
    let message = "";
    switch (department) {
        case "General Medicine":
            message = "july 10 Appointment Confirmed for " + patientName + " in the General Medicine department. Follow-up after 5 days.";
            break;
        case "Endocrinology":
            message = "july 10 Appointment Confirmed for " + patientName + " in the Endocrinology department. Please bring recent blood reports.";
            break;
        case "Orthopedics":
            message = "july 10 Appointment Confirmed for " + patientName + " in the Orthopedics department. Bring X-ray reports if available.";
            break;
        default:
            message = "july 10 Appointment Confirmed for " + patientName + " in the " + department + " department.";
    }
    console.log(message);
}
function assignDepartmentAndConfirm(patient, callback) {
    let department = "";

   switch (patient.disease.toLowerCase()) {
        case "flu":
            department = "General Medicine";
            break;
        case "diabetes":
            department = "Endocrinology";
            break;
        case "cold & cough":
            department = "General Medicine";
            break;
        case "fracture":
            department = "Orthopedics";
            break;
        default:
            department = "General Outpatient Clinic";
    }
    callback(patient.patientName, department);
}
    assignDepartmentAndConfirm(patients[2], confirmAppointment);

// task 6: Library Management System
     
const library = [
    { bookId: 101, bookName: "The Alchemist", author: "Paulo Coelho", price: 400, category: "Fiction", isIssued: false },
    { bookId: 102, bookName: "Atomic Habits", author: "James Clear", price: 650, category: "Self-Help", isIssued: false },
    { bookId: 103, bookName: "A Brief History of Time", author: "Stephen Hawking", price: 550, category: "Science", isIssued: false },
    { bookId: 104, bookName: "The Hobbit", author: "J.R.R. Tolkien", price: 480, category: "Fiction", isIssued: true }
];
function displayBookNames() {
    library.forEach(book => {
        console.log("Book: " + book.bookName);
    });
}
function calculateTotalValue() {
    let total = library.reduce((sum, book) => sum + book.price, 0);
    console.log("Total Book Value: " + total);
}
function displayExpensiveBooks() {
    const expensiveBooks = library.filter(book => book.price > 500);
    expensiveBooks.forEach(book => {
        console.log("Book: " + book.bookName + " | Price: " + book.price);
    });
}
function getCategoryDescription(category) {
    switch (category) {
        case "Fiction":
            console.log("Description: Literature in the form of prose, especially novels.");
            break;
        case "Self-Help":
            console.log("Description: Books written with the intention to instruct readers on solving personal problems.");
            break;
        case "Science":
            console.log("Description: Books containing systematic knowledge of the physical or material world.");
            break;
        default:
            console.log("Description: Unknown category.");
    }
}
function issueBook(id) {
    const book = library.find(b => b.bookId === id);

    if (!book) {
        console.log("Error: Book not found in the library.");
        return;
    }

    if (book.isIssued) {
        console.log("Sorry, Atomic Habits book  is already issued to someone else.");
    } else {
        book.isIssued = true;
        console.log("Success! You have successfully issued The Hobbit");
    }
}
displayBookNames();
calculateTotalValue();
displayExpensiveBooks();
getCategoryDescription("Self-Help");

issueBook(101); 
issueBook(104); 

// task 7: E-Commerce Product Dashboard

const products = [
    { productId: 101, productName: "Wireless Mouse", price: 1200, stock: 25 },
    { productId: 102, productName: "Mechanical Keyboard", price: 4500, stock: 5 },
    { productId: 103, productName: "Gaming Monitor", price: 15000, stock: 12 },
    { productId: 104, productName: "USB-C Cable", price: 450, stock: 0 }
];
function displayAllProducts() {
    products.forEach(product => {
        console.log("ID:" + product.productId + " | Name:" + product.productName + " | Price:" + product.price + " | Stock:" + product.stock);
    });
}
function calculateInventoryValue() {
    let totalValue = products.reduce((total, product) => total + (product.price * product.stock), 0);
    console.log("Total Inventory Value:" + totalValue);
}
function findLowStockProducts() {
    const lowStock = products.filter(product => product.stock < 10);
    lowStock.forEach(product => {
        console.log(product.productName + " Only " + product.stock + " left!");
    });
}
function displayStockStatus() {
    products.forEach(product => {
        let status;
        if (product.stock === 0) {
            status = "Out of Stock";
        } else if (product.stock < 10) {
            status = "Low Stock";
        } else {
            status = "In Stock";
        }
        console.log(product.productName + " - " + status);
    });
}
function generateProductReport(callback) {
    products.forEach(product => {
        callback(product); 
    });
}
const textFormatter = (prod) => {
    console.log(`Report -> ${prod.productName.toUpperCase()} Count: ${prod.stock} units in inventory.`);
};
displayAllProducts();
calculateInventoryValue();
findLowStockProducts();
displayStockStatus();

generateProductReport(textFormatter);

// task 8: College Admission System

const applicants = [
    { name: "Rahul", age: 19, percentage: 75, department: "CS" },
    { name: "Priya", age: 17, percentage: 85, department: "ECE" }, 
    { name: "Amit", age: 20, percentage: 55, department: "ME" },  
    { name: "Sneha", age: 18, percentage: 92, department: "IT" }
];
function displayApplicantNames() {
    applicants.forEach(applicant => {
        console.log("Name:" + applicant.name);
    });
}
function isEligible(applicant) {
    return applicant.age >= 18 && applicant.percentage >= 60;
}
function countEligibleStudents() {
    let count = 0;
    applicants.forEach(applicant => {
        if (isEligible(applicant)) {
            count++;
        }
    });
    console.log("Total Eligible Students:" + count);
}
function getDepartmentFullName(deptCode) {
    switch (deptCode) {
        case "CS":
            return "Computer Science Engineering";
        case "ECE":
            return "Electronics & Communication Engineering";
        case "ME":
            return "Mechanical Engineering";
        case "IT":
            return "Information Technology";
        default:
            return "General Engineering";
    }
}
function processAdmissions(callback) {
    applicants.forEach(applicant => {
        const eligible = isEligible(applicant);
        const fullDeptName = getDepartmentFullName(applicant.department);
        callback(applicant.name, eligible, fullDeptName);
    });
}
const printResultNotification = (name, eligible, department) => {
    if (eligible) {
        console.log("PROVISIONAL ADMISSION:" + `Rahul Sharma has been accepted into CS.`);
    } else {
        console.log("APPLICATION REJECTED:" + `Sneha does not meet the eligibility criteria.`);
    }
};
displayApplicantNames();
countEligibleStudents();

processAdmissions(printResultNotification);

// task 9: Bus Reservation System

const passengers = [
    { passengerId: 101, name: "Rahul Sharma", seatNumber: 12, ticketPrice: 450 },
    { passengerId: 102, name: "Sneha Reddy", seatNumber: 5, ticketPrice: 600 },
    { passengerId: 103, name: "Amit Verma", seatNumber: 18, ticketPrice: 450 },
    { passengerId: 104, name: "Priya Patel", seatNumber: 22, ticketPrice: 750 }
];
passengers.forEach(p => console.log("Passengers:" + p.name));

const totalCollection = passengers.reduce((sum, p) => sum + p.ticketPrice, 0);
console.log("Total Collection:" + totalCollection);

const occupiedSeats = passengers.map(p => p.seatNumber);
console.log("Occupied Seats:" + Number.occupiedSeats);

function getBusDetails(busType) {
    switch (busType.toLowerCase()) {
        case "sleeper":
            return "Sleeper Bus: Long-distance, includes beds.";
        case "semi-sleeper":
            return "Semi-Sleeper Bus: Reclining seats, comfortable.";
        case "ac":
            return "AC Seater Bus: Standard push-back seats with air conditioning.";
        default:
            return "Standard Bus: Normal non-AC transport.";
    }
}
console.log(getBusDetails("sleeper"));

function processBooking(passenger, callback) {
    console.log("Processing booking for ID:" + passenger.passengerId);
    callback(passenger);
}
function printConfirmation(p) {
    console.log("CONFIRMED: " + p.name + " successfully booked Seat " + p.seatNumber);
}
processBooking(passengers[0], printConfirmation);

// task 10: 

// Create an array of mobiles (Objects)
const mobiles = [
    { brand: "Samsung", model: "Galaxy S23", price: 75000, stock: 5 },
    { brand: "Apple", model: "iPhone 15", price: 80000, stock: 3 },
    { brand: "Xiaomi", model: "Redmi Note 12", price: 15000, stock: 10 },
    { brand: "OnePlus", model: "Nord CE 3", price: 25000, stock: 8 }
];

mobiles.forEach(m => console.log("Mobile: " + m.brand + " " + m.model));

const totalStockValue = mobiles.reduce((sum, m) => sum + (m.price * m.stock), 0);
console.log(`Total Stock Value: ₹${totalStockValue}`);

const premiumMobiles = mobiles.filter(m => m.price > 20000);
premiumMobiles.forEach(m => console.log(`> ${m.brand} ${m.model} (₹${m.price})`));

function getBrandTier(brandName) {
    switch (brandName.toLowerCase()) {
        case "apple":
        case "samsung":
            return `${brandName} is categorized as a Premium Flagship Brand.`;
        case "oneplus":
            return `${brandName} is categorized as an Upper Mid-Range Brand.`;
        case "xiaomi":
            return `${brandName} is categorized as a Budget-Friendly Brand.`;
        default:
            return `${brandName} is an Uncategorized Brand.`;
    }
}
console.log(getBrandTier("Apple"));
console.log(getBrandTier("Xiaomi"));

function processSalesReport(mobileList, callback) {
    console.log("Compiling store inventory data...");
    callback(mobileList);
}
function printReport(list) {
    list.forEach(m => {
        console.log(`Model: ${m.model} | Units Available: ${m.stock}`);
    });
}
processSalesReport(mobiles, printReport);

