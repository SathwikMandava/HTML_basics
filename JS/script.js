let name = "MSD"
const age = "47"
 
document.getElementById("studentName").textContent =
        "Name :" + name;
 document.getElementById("studentAge").textContent =
        "Age :" + age ;
document.getElementById("result").innerHTML = "Name :" + name + "<br>Age :" + age ;
document.write("Name :" + name + "<br>Age :" + age + "<br>")
function greeting()
{
    alert("Hello Students");
}
greeting();
let s_name = "Sathwik"

let C1 = 99;
let C2 = 97;
let C3 = 98;

// function decleration
function Total(a,b,c){
    return a+b+c;
}

// function calling
let sum = Total(C1,C2,C3);

document.write("Total Value is = " +sum + "<br>");


function average(a,b,c){
    return a+b+c/3;
}
let avg = average(C1,C2,C3);
document.write("Average is =" + avg);