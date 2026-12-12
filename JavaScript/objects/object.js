
console.log("started here ");
class Emp {
    ename;
    eid;
    sal;
    constructor(ename,eid,sal)
    {
        this.ename = ename ;
        this.eid = eid;
        this.sal = sal;
        console.log("emp created ");
        console.log(ename);
        console.log(eid);
        console.log(sal);

    }
    
    setter(ename){
        this.ename = ename;
        console.log("")
    }

};

let e1 = new Emp("madhavan",101,24000);
let e2 = new Emp("teju",102,250000);

e1.setter("jayamadhavan");

console.log(e1);

console.log(e1.eid);

console.log("inheritances");

class Animal {
    color ="brown";
    legs = 4;
    eyes = 2 ;
}

class Dog extends Animal {
    tail = true;
}


let dog1 = new Dog();

let animal = new Animal();

console.log(animal);
console.log(dog1);


class child extends parent 
{
    constructor(){

    }
}
