
//Step 2 Creating an array of employee objects
let employeeObjects = [
    {name: "John", hourlyRate: 10.50, hoursWorked: 40},
    {name: "Sally", hourlyRate: 11.50, hoursWorked: 35},
    {name: "Don", hourlyRate: 12.50, hoursWorked: 39}
]

console.log(employeeObjects)
/*
calculateBasePay = multiply(hoursWorked, hourlyRate){
return employeeObjects.hoursWorked * employeeObjects.hourlyRate
}

*/

function calculateBasePay(a, b){
    return a * b
}
calculateBasePay(employeeObjects.hourlyRate, employeeObjects.hoursWorked)
console.log(calculateBasePay)