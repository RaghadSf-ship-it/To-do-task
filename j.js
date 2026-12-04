function getTasksFromStorage(){
    let retrievedTasks = JSON.parse(localStorage.getItem("tasks"));
    tasks = retrievedTasks ?? []
    }

getTasksFromStorage();
function fillTaskONPage(){

    document.getElementById("tasks").innerHTML = "" 
    let index=0
    for(task of tasks){
         let content = ` <div class="task ${task.isDone ? 'done' : ''}">
                        <div style="width:70%;">
                            <h2>${task.title}</h2>
                        <div>
                            <span class="material-symbols-outlined">
                                calendar_month
                            </span>
                            <span>
                                ${task.date}
                            </span>
                        </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; width: 20%; ">
                            <button onclick="deleteTask(${index})" class="circular" style="background-color:crimson ; color:white">
                                <span class="material-symbols-outlined">
                                     delete 
                                </span>
                            </button>
                            ${task.isDone ? `
                                <button onclick="toggleTaskCompleted(${index})" class="circular" style="background-color:rgb(118, 0, 101) ; color:white">
                                <span class="material-symbols-outlined">
                                     cancel
                                </span>
                                ` : `
                                <button onclick="toggleTaskCompleted(${index})" class="circular" style="background-color:rgb(12, 165, 12) ; color:white">
                                <span class="material-symbols-outlined">
                                     check
                                </span>`
                            }
                           
                            <button class="circular" style="background-color:blue; color:white">
                                 <span onclick="editTask(${index})" class="material-symbols-outlined">
                                    edit
                                </span>
                            </button>
                        </div>
                    </div>`;           
    
    document.getElementById("tasks").innerHTML += content;
 
    index++;
    }
}
 fillTaskONPage();
 
document.getElementById("add-btn").addEventListener("click", function(){
  let now = new Date()
  let date = now.getDate() + "/" + (now.getMonth()+1) + "/" + now.getFullYear() + " | " + now.getHours() + ":" + now.getMinutes();
  let taskname = prompt("ادخل المهمة الجديدة");
 
  let taskObj = {
      "title":taskname,
      "date":date,
      "isDone":false
  }
  tasks.push(taskObj)
  storageTasks();
  fillTaskONPage()
})        

function deleteTask(index){
   let task = tasks[index];
   if(confirm("هل انت متأكد من حذف مهمة " + task.title + " ؟")){
        tasks.splice(index, 1);
        storageTasks();
        fillTaskONPage();
    }
}

function toggleTaskCompleted(index){
    let task = tasks[index]; 
    task.isDone = !task.isDone;
    storageTasks();
    fillTaskONPage();
}

 function editTask(index){
    let task = tasks[index];
    let newTitle = prompt("ادخل المهمة الجديدة", task.title);
    if(newTitle){
        task.title = newTitle;
        storageTasks();
        fillTaskONPage();
    }
}
//==========STORAGE FUNCTIONS===========
function storageTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks))
}