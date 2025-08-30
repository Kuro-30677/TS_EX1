interface Employee{
    id: number;
    name: string;
    position: string;
    salary: number;
}

const employees: Employee[] = [
  { id: 101, name: "สมชาย", position: "full-stack", salary: 50000 },
  { id: 102, name: "สมหญิง", position: "web-design", salary: 24000 },
  { id: 103, name: "สมศักดิ์", position: "tester", salary: 12000 }
];

function findEmployeeByName(name: string): Employee | undefined { 
    const q = name.trim().toLowerCase(); 
    return employees.find(emp => emp.name.toLowerCase() === name  ); 
} 

console.log(" รายชื่อพนักงานทั้งหมด:");
employees.forEach(emp => {
  console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary} บาท`);
});

const searchName = "สมชาย";
const foundEmployee = findEmployeeByName(searchName);
