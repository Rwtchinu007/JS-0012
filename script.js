var arr = [{
    name: "John",
    age: 30,
    city: "New York"
},
{
    name: "Anna",
    age: 22,
    city: "London"
},
{
    name: "Mike",
    age: 32,
    city: "Chicago"
},
{
    name: "Sara",
    age: 27,
    city: "San Francisco"
},
{
    name: "David",
    age: 25,
    city: "Los Angeles"
}];
console.log(arr[2].name); // Output: Mike
console.log(arr[0].age); // Output: 30
console.log(arr[4].city); // Output: Los Angeles


var arr2 =[10, 20, 30, 40, 50];
arr2.forEach(function(elem,index){
    console.log(elem,index);
});
arr.forEach(function(elem,index){
    console.log(elem.name,index);
});