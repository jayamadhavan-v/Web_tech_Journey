console.log("started here ");

console.log("\t\tarray with number : by using map method  \n")

let arr =[10,20,30,40,50];

console.log("array of number : " +arr);

arr.map((e)=>{
    console.log(e);
});

let _string = ["madhavan","teja","harshed","bala"];

console.log("\narray of string  : "+ _string);

_string.map((e)=>{
    console.log(e);
})


let player = [{
    name : "madhavan",
    age : 21 ,
    role : "batter"
},{
   name : "teja",
    age : 21 ,
    role : "batter"
}];

console.log("\narray of Objects : "+ player);

console.log("-------------------------------");

player.map((e)=>{
    console.log(e.name);
    console.log(e.age);
    console.log(e.role);
});
console.log("-------------------------------");

console.log("\narray of objects : \n");

const _employees = [
  { id: 1, name: "Arun", age: 25, department: "IT", salary: 12000 },
  { id: 2, name: "Priya", age: 28, department: "HR", salary: 8000 },
  { id: 3, name: "Kumar", age: 32, department: "IT", salary: 15000 },
  { id: 4, name: "Divya", age: 24, department: "Sales", salary: 10000 },
  { id: 5, name: "Ravi", age: 30, department: "HR", salary: 18000 },
  { id: 6, name: "Sneha", age: 27, department: "IT", salary: 9000 },
  { id: 7, name: "Vijay", age: 35, department: "Sales", salary: 22000 },
  { id: 8, name: "Meena", age: 29, department: "IT", salary: 14000 },
  { id: 9, name: "Ajay", age: 23, department: "HR", salary: 7000 },
  { id: 10, name: "Anitha", age: 31, department: "Sales", salary: 16000 }
];

_employees.map((e)=>{
    console.log(e);
    console.log("------------------------------------------------------------------");
});

console.log("\nqns.1\n")
let qns1 = _employees.filter((e)=>{
    return e.salary>= 10000;
    }
);

console.log(qns1);

console.log("\nqns.2\n");

let qns2 = _employees.filter((e)=>{
    return e.department == 'IT'
})

console.log(qns2);

console.log("\nqns.3\n");

let qns3 = _employees.filter((e)=>{
    return (e.department == 'HR' && (e.age >= 25 && e.age <= 30));
})

console.log(qns3);

console.log("\nqns.4\n");

console.log("find the average salary ")
let totalSal = 0;
let qns4  = _employees.map((e)=>{
    totalSal += e.salary ;
})

// console.log(qns4);
// using reduce();

let _qns4  = _employees.reduce((acc,e)=>{
    return acc+e.salary;
},0);


console.log(_qns4);
console.log(totalSal);

console.log("\nqns.5\n");

// using the sub query concepts 
let salEmp = _employees.filter((e)=>{
    return e.department === "Sales";
});

let salEmpAvgSal = salEmp.reduce((acc,e)=>{
    return acc + e.salary;
},0);

let avgSal =salEmpAvgSal/salEmp.length;
console.log(avgSal);

console.log("\nqns.6\n");

console.log("count the employee who is belonging to it department ")

let qns6 =_employees.filter((e)=>{
    return e.department == 'IT';
});

console.log(qns6)

console.log(qns6.length);

console.log("\nqns.7\n");

console.log("total sal of Hr \n");

/*
1.get the hr emp  (filter)
2. add the sal  (reduce)
*/
let qns7 =  _employees.filter((e)=>e.department === "HR").reduce((acc,e)=>{
    acc+e.salary;
},0);

console.log(qns7);


console.log("\nended here ");