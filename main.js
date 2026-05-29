// main.js

const inp = document.querySelector(".inp");
const addBtn = document.querySelector(".addBtn");
const list = document.querySelector(".list");
const filter = document.querySelector(".filter");

const tasks = [];

function renderTasks(data){

    list.innerHTML = "";

    data.forEach((item) => {

        const div = document.createElement("div");

        div.classList.add("task");

        if(item.complete === true){
            div.classList.add("green");
        }else{
            div.classList.add("red");
        }

        div.innerText = item.text;

        div.onclick = function(){

            item.complete = !item.complete;

            renderFilter();
        }

        list.append(div);
    });
}

addBtn.onclick = function(){

    if(inp.value === ""){
        alert("Введите задачу");
        return;
    }

    const task = {
        text: inp.value,
        complete: false
    };

    tasks.push(task);

    renderFilter();

    inp.value = "";
}

function renderFilter(){

    if(filter.value === "all"){
        renderTasks(tasks);
    }

    if(filter.value === "done"){

        const doneTasks = tasks.filter((item) => {
            return item.complete === true;
        });

        renderTasks(doneTasks);
    }

    if(filter.value === "notDone"){

        const notDoneTasks = tasks.filter((item) => {
            return item.complete === false;
        });

        renderTasks(notDoneTasks);
    }
}

filter.onchange = function(){
    renderFilter();
}