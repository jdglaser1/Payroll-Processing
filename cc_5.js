
//Step 2 Creating an array of employee objects
let employeeObjects = [
    {name: "John", hourlyRate: 10.50, hoursWorked: 40},
    {name: "Sally", hourlyRate: 11.50, hoursWorked: 45},
    {name: "Don", hourlyRate: 12.50, hoursWorked: 39}
]
console.log(employeeObjects)

// Step 3 calculating base pay

function calculateBasePay(rate, hours){
    if (hours > 40){
        baseHours = 40
    } else {
        baseHours = hours
      }
     return baseHours * rate
 }
    
//console.log(calculateBasePay(11.50, 40)) // Testing the base hour calculation to see if this works

// Step 4 calculating overtime hours

function calculateOvertimePay(rate, hours){
    let overtimeHours = 0
    if (hours > 40){
        overtimeHours = hours - 40
    }
     return overtimeHours * (1.5 * rate)
}
//console.log(calculateOvertimePay(11.50, 41)) //Testing the OT hours to see if it works

// Step 5 calculating taxes

//This calculates the total sales tax to be deducted later
function calculateTaxes(grossPay){
    return grossPay * 0.15
}

// Step 6 payroll for employees
function processPayroll(employee){
    const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked)
    const overtimePay = calculateOvertimePay (employee.hourlyRate, employee.hoursWorked)
    const grossPay = overtimePay + basePay
    const netPay = grossPay - calculateTaxes(grossPay)

    return{
        name: employee.name,
        basePay: basePay.toFixed(2),
        overtimePay: overtimePay.toFixed(2),
        grossPay: grossPay.toFixed(2),
        netPay: netPay.toFixed(2),
    }

}
// step 7 looping through the objects
for (let employee of employeeObjects){
    console.log(processPayroll(employee))
}
