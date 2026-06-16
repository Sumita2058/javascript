

let employeeinfo = [
    {
        name:"sita",
        position:"manager",
        salary:3000,
    },
      {
        name:"gita",
        position:"developer",
        salary:5000,
    },
      {
        name:"ram",
        position:"desiner",
        salary:8000,
    },
]
   function displayInfo() {
 let info = document.getElementById("emp_mng");
 innerHTML= employeeinfo.map(function(emp){
    return <p> "name:" +emp.name+ 
            "<br/> position:" +emp.position+
            "<br/> salary:" +emp.salary </p>
         
 })
 
   }
 displayInfo();

  

 