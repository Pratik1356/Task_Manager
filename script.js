
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const search = document.getElementById("search");
const filter = document.getElementById("filter");
const total = document.getElementById("total");
const pending = document.getElementById("pending");
const completed = document.getElementById("completed");

const themeBtn = document.getElementById("themeBtn");



let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;


renderTasks();

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeBtn.innerHTML = '<i class="ri-sun-line"></i>';
}



taskForm.addEventListener("submit", function(e){

    e.preventDefault();

    const text = taskInput.value.trim();

    if(text === ""){
        alert("Enter task");
        return;
    }

    if(editId === null){

        tasks.unshift({
            id:Date.now(),
            text:text,
            completed:false
        });

    }else{

        const task = tasks.find(t=>t.id===editId);

        task.text = text;

        editId = null;

        addBtn.innerHTML =
        '<i class="ri-add-line"></i> Add';

    }

    saveTasks();

    renderTasks();

    taskForm.reset();

});


function renderTasks(list = tasks){

    taskList.innerHTML="";

    if(list.length===0){

        taskList.innerHTML=
        "<h3>No Tasks Found</h3>";

        updateCounter();

        return;

    }

    list.forEach(task=>{

        const li=document.createElement("li");

        li.className=task.completed
        ?"task completed"
        :"task";

        li.dataset.id=task.id;

        li.innerHTML = `
        <span class="task-text">${task.text}</span>

        <div class="actions">
            <button class="complete-btn">${task.completed ? "Undo" : "Done"}</button>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>`;

        taskList.appendChild(li);

    });

    updateCounter();

}



taskList.addEventListener("click",function(e){

    const li=e.target.closest(".task");

    if(!li) return;

    const id=Number(li.dataset.id);


    if(e.target.classList.contains("delete-btn")){

        if(confirm("Delete this task?")){

            tasks=tasks.filter(task=>task.id!==id);

        }

    }


    if(e.target.classList.contains("complete-btn")){

        const task=tasks.find(task=>task.id===id);

        task.completed=!task.completed;

    }


    if(e.target.classList.contains("edit-btn")){

        const task=tasks.find(task=>task.id===id);

        taskInput.value=task.text;
        editId=id;
        addBtn.innerHTML=
        '<i class="ri-save-line"></i> Update';
        taskInput.focus();

    }
    saveTasks();
    renderTasks();

});


search.addEventListener("input",function(){

    const value=this.value.toLowerCase();

    const filtered=tasks.filter(task=>task.text.toLowerCase().includes(value));

    renderTasks(filtered);

});


filter.addEventListener("change",function(){

    let list=[...tasks];

    if(this.value==="completed"){

        list=list.filter(task=>task.completed);

    }

    if(this.value==="pending"){

        list=list.filter(task=>!task.completed);

    }

    renderTasks(list);

});


function updateCounter(){

    total.textContent=tasks.length;

    completed.textContent= tasks.filter(task=>task.completed).length;

    pending.textContent= tasks.filter(task=>!task.completed).length;

}



function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}


themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML='<i class="ri-sun-line"></i>';

    }else{

        localStorage.setItem("theme","light");

        themeBtn.innerHTML= '<i class="ri-moon-line"></i>';

    }

});

