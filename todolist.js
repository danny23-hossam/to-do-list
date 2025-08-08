
    const add=document.getElementById("add");
     const lists=document.getElementById("tasks");
     const clear=document.getElementById("clear");
     let tasks=[];

    
    

     function addtask(){
          const input=document.getElementById("input").value.trim();
        
        if(input!==""){
            tasks.push({value:input,completed:false});
        }
 display();
     }

     function display(){
        const div=tasks.map((li,index)=>`<div class="d-flex fluid-container"><li class="do">${li.value}</li> <input type="checkbox" onchange="update(${index})"></div>`);
        lists.innerHTML=div.join("");
       
     }

     function update(index){
       tasks[index].completed=!tasks[index].completed;
       
     }




     function clearcompleted(){

      tasks=tasks.filter(task=>task.completed===false);
       
       display();
     }
   