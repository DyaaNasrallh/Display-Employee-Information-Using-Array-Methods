const employees = [
      { id: 1, name: 'John Doe', age: 30, department: 'IT', salary: 50000 },
      { id: 2, name: 'Alice Smith', age: 28, department: 'HR', salary: 45000 },
      { id: 3, name: 'Bob Johnson', age: 35, department: 'Finance', salary: 60000 },
      //... More employee records can be added here
    ];

 function displayEmployees() {
    const totalEmployees= employees
    .map((employee)=> `<p>${employee.id}: ${employee.name}-${employee.age}-${employee.department}-${employee.salary}</p>`).join(" ");
    document.getElementById('employeesDetails').innerHTML=totalEmployees;
 }
 function calculateTotalSalaries(){
    const totalSalarie=employees.reduce((b,c)=>b + c.salary,0);
    alert(`Total Salaries: $${totalSalarie}`);

 }
function displayHREmployees() {
    const hrEmployees=employees.filter(value=>value.department ==='HR');
    const hrEmployeesDisplsy=hrEmployees.map((employee)=>`<p>${employee.id}: ${employee.name}- ${employee.age}-${employee.department}-${employee.salary} </p>`).join(" ");
    document.getElementById('employeesDetails').innerHTML=hrEmployeesDisplsy;
}
function findEmployeeById(id){
    const foundEmployee=employees.find(e => e.id === id);
    if (foundEmployee) {
        document.getElementById('employeesDetails').innerHTML =`<p>${foundEmployee.id}: ${foundEmployee.name}: ${foundEmployee.name} - ${foundEmployee.department} - $${foundEmployee.salary}</p>`;
        }
        else{
          document.getElementById('employeesDetails').innerHTML = 'no employee has been found with this ID';
         }
}