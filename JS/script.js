let name = "MSD"
const age = "47"
 
document.getElementById("studentName").textContent =
        "Name :" + name;
 document.getElementById("studentAge").textContent =
        "Age :" + age;
document.getElementById("result").innerHTML = "Name :" + name + "<br>Age :" + age;
document.write("Name :" + name + "<br>Age :" + age)
function greeting()
{
    alert("Hello Students");
}
greeting();
