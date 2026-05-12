const inputBox=document.getElementById("input-box");
const listcontainer=document.getElementById("list-container");
function addtask(){
    if(inputBox.value===''){
        alert("You must write something");
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=inputBox.value;
        listcontainer.appendChild(li);
        let span=document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
    }
    inputBox.value=""; 
    saveData();
    updateProgress();
}
listcontainer.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
        saveData();
        updateProgress();

    }
    else if(e.target.tagName==="SPAN")
    {
        e.target.parentElement.remove();
        saveData();
        updateProgress();
    }
},false);
function saveData(){
    localStorage.setItem("data",listcontainer.innerHTML);
}
function showTask(){
    listcontainer.innerHTML=localStorage.getItem("data");
    updateProgress();
}
showTask();

const themeIcon = document.getElementById("theme-icon");
themeIcon.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});

const dust=document.getElementById("delete");
const listiteam=document.getElementById("list-container");
dust.addEventListener("click",function(){
    listiteam.innerHTML="";
    localStorage.removeItem("data");
    updateProgress();
    
});

const all=document.getElementById("complete");
const some=document.getElementById("pend");
const full=document.getElementById("done");
const listitem=document.getElementById("list-container");
all.addEventListener("click",function(){
     const tasks = listitem.querySelectorAll("li");
    tasks.forEach(task => {
        task.style.display = "block";
    });

});
some.addEventListener("click",function(){
    const tasks=listitem.querySelectorAll("li");
    tasks.forEach(task=>{
        if (task.classList.contains("checked")) {
            task.style.display = "none";
        } else {
            task.style.display = "block";
        }
    });
});
full.addEventListener("click", function () {
    const tasks = listitem.querySelectorAll("li");
    tasks.forEach(task => {
        if (task.classList.contains("checked")) {
            task.style.display = "block";
        } else {
            task.style.display = "none";
        }
    });
});
function updateProgress() {
    const tasks = document.querySelectorAll("#list-container li");
    const completedTasks = document.querySelectorAll("#list-container li.checked");

    const total = tasks.length;
    const completed = completedTasks.length;
    const pending = total - completed;

    document.getElementById("task-status").innerText = pending + " tasks left";

    let progress = 0;
    if (total > 0) {
        progress = (completed / total) * 100;
    }

    document.getElementById("progress-bar").style.width = progress + "%";
    document.getElementById("progress-text").innerText = completed + " / " + total + " completed";
}
inputBox.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addtask();
    }
});