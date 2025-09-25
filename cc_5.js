
//Step 2 Creating an array of employee objects
let employeeObjects = [
    {name: "John", hourlyRate: 10.50, hoursWorked: 40},
    {name: "Sally", hourlyRate: 11.50, hoursWorked: 45},
    {name: "Don", hourlyRate: 12.50, hoursWorked: 39}
]
console.log(employeeObjects)

// Step 3 calculating base pay


function calculateBasePay(rate, hours){
    let baseHours
    if (hours > 40){
        baseHours = 40
    } else {
        baseHours = hours
      }
     return baseHours * rate
 }
    
console.log(calculateBasePay(11.50, 40))// Testing to see if this works


