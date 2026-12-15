console.log("\t\tstarted here \n");

let student  = {
    sName : "madhavan",
    sid : 101,
    isGood  : true,
    skill : ["java","sql","html","css","javaScript","react.js"],
    job : "not yet ",
    bio_data : 
    {
        dataOfBirth  : "30-04-2005",
        bloodGroup : "O positive "

    }
}

console.log(student);
console.log(student.bio_data);
console.log(student.skill[3]);

// how to delete the objects 

delete student.isGood;

console.log(student);


let _object = {
    _number  : 100,
    _string  :"string ",
    _boolean  : true,
    _undefined : undefined,
    _null : null,
    _bigInt : 123456789009876543212345678909876543212345678909876543212345678,
    _object  : {},
    _array : new Array,
    _function : ()=>{},

}

console.log(_object);

console.log(typeof _object);
console.log(typeof _object._number);
console.log(typeof _object._string);
console.log(typeof _object._boolean);
console.log(typeof _object._bigInt);
console.log(typeof _object._null);
console.log(typeof _object._function);
console.log(typeof _object._array);
console.log(typeof _object._object);



console.log("\nobjects methods\n");

console.log("\n1.object.key()\n");

console.log("it will get all key inside the objects");


console.log(Object.keys(student));

console.log("\n2.object.values()\n");

console.log("it is used to get the values of the objects \n")

console.log(Object.values(student));

console.log("\n3.object.entries()\n")

console.log("it will return all the key value pair in the array format \n");

console.log(Object.entries(student));


console.log(`
[
  [ 'sName', 'madhavan' ],
  [ 'sid', 101 ],
  [
    'skill',
    [ 'java', 'sql', 'html', 'css', 'javaScript', 'react.js' ]
  ],
  [ 'job', 'not yet ' ],
  [
    'bio_data',
    { dataOfBirth: '30-04-2005', bloodGroup: 'O positive ' }
  ]
]`);

console.log("\n4.object.freeze()\n");

console.log("it wont allow to modify the object like (add,delete,update \n");


let _laptop = {
    price : 54500,
    brand : "ASUS"
}

console.log(_laptop);

_laptop.color = "black";

// Object.freeze(_laptop);

// _laptop.ram = 16

_laptop.price=3456;

console.log(_laptop);

console.log("\n5.object.isFrozen();\n");

console.log("it is used to check the object whether is frozen or not amd it return type is boolean \n");

console.log(Object.isFrozen());


console.log("\n6.object.seal()\n");

console.log("it wont allow to add or delete but it will allow to update the value in the object\n");

Object.seal(_laptop);

_laptop.ram = 16; // we can't add 

delete _laptop.price ; // we can't delete 

_laptop.brand = "hp";  //  we can update 

console.log(_laptop);

console.log("\n7.object.isSealed()\n");

console.log("it used to check whether the object is sealed or not ");

console.log(Object.isSealed(_laptop));

console.log("\n8.object.assign(obj1,obj2)\n");

console.log("it id used to combine two or more object together into one object .\n ")

let user = {
  _name  : "smith",
  uid : 101
}

let address = {
  city : "chennai ",
  pinCode  : 600026
}

let userInfo = Object.assign(user,address,_laptop);

console.log(userInfo);
console.log( Object.assign({},user,address,_laptop));


console.log("\n9.hasOwnProperty('')\n");

console.log("it is used to check whether it is contain property or not ? ")

console.log(user.hasOwnProperty("_name"));

console.log("\n\t\tended here ");


