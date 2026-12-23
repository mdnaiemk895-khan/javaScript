const employees = [
    { id: 1, name: "Rahim", salary: 25000, age: 25 },
    { id: 2, name: "Karim", salary: 35000, age: 30 },
    { id: 3, name: "Sakib", salary: 20000, age: 22 },
    { id: 4, name: "Nusrat", salary: 45000, age: 28 }
];
//const employee = employees.filter((item)=> {
  //  return item.name
//})
//console.log(employee)
//const employee = employees.filter((item)=>{
   // if(item.salary > 30000){
   //     console.log(item)
  //  }
//}) 
//console.log(employee);
//const employee = employees.filter((item)=>{
  //  return item.age === 25
//})
//console.log(employee);
const employee = employees.reduce((sum,sumvalue)=>{
    return sum + sumvalue.salary
},0)
console.log(employee)
