// =======================
// INITIAL ARRAYS
// =======================


localStorage.clear();
let selectCategery= () =>{};

let allTasks = [];
let Default = [];
let personal = [];
let shopping = [];
let wishList = [];
let work = [];
let finished = [];

// =======================
// LOAD SAVED DATA FIRST
// =======================

let savedData = JSON.parse(localStorage.getItem("ToDoData"));

if(savedData){
    allTasks = savedData.TASKS || [];
    Default = savedData.DEFAULT || [];
    personal = savedData.PERSONAL || [];
    shopping = savedData.SHOPPING || [];
    wishList = savedData.WISHLIST || [];
    work = savedData.WORK || [];
    finished = savedData.FINISHED || [];
}

// =======================
// STORAGE OBJECT
// =======================

let storage = {
    TASKS : allTasks,
    DEFAULT : Default,
    PERSONAL: personal,
    SHOPPING: shopping,
    WISHLIST: wishList,
    WORK: work,
    FINISHED: finished
};

// =======================
// FUNCTIONS TI SEGREGATION OF DATA
// =======================
function TASKS(data){
    allTasks.push(data);

    localStorage.setItem("ToDoData", JSON.stringify(storage));
}

function DEFAULT(data){
    Default.push(data);
    allTasks.push(data);

    localStorage.setItem("ToDoData", JSON.stringify(storage));

}



function PERSONAL(data){
    personal.push(data);
    allTasks.push(data);
    localStorage.setItem("ToDoData", JSON.stringify(storage));

    
}

function SHOPPING(data){
    shopping.push(data);
    allTasks.push(data);
    localStorage.setItem("ToDoData", JSON.stringify(storage));

    
}

function WISHLIST(data){
    wishList.push(data);
    allTasks.push(data);
    localStorage.setItem("ToDoData", JSON.stringify(storage));

   

}

function WORK(data){
    work.push(data);
    allTasks.push(data);
    localStorage.setItem("ToDoData", JSON.stringify(storage));

    
}
function FINISHED(data){
    finished.push(data);
   
    localStorage.setItem("ToDoData", JSON.stringify(storage));

    
}
// =======================
// CREATING ELEMENTS IN THE TASKS DIVISION
// =======================

function creation(arr){
    console.log("creation function is called");

    let element_sec = document.getElementById("elements_ul");
    element_sec.replaceChildren();

    let h3 = document.createElement("h3");
    h3.innerHTML = "<li><h3>MY TASKS</h3></li>" ;
    h3.classList.add("h3_tag");
    
    
    element_sec.append(h3);

    for(let i = 0;i < arr.length ; i++ ){
        let element = document.createElement("li");

        element.innerHTML = `<p>${arr[i]} <button>X</button></p>`;
         
        element_sec.appendChild(element);
        console.log(arr[i]);

        
       
       
    }
    
}




/*

function creation(arr){
    console.log("creation function is called");

    let element_sec = document.getElementById("elements_ul");
    element_sec.replaceChildren();

    let h1 = document.createElement("h1");
    h1.innerText = "MY TASKS";
    h1.id = "taskTitle"; // give id
    element_sec.appendChild(h1);

    // 🔥 ADD EVENT HERE
    h1.addEventListener("mouseover", () => {
        h1.style.textDecoration = "none";
    });

    h1.addEventListener("mouseout", () => {
        h1.style.textDecoration = "underline";
    });

    for(let i = 0; i < arr.length; i++){
        let li = document.createElement("li");
        li.innerHTML = `<p>${arr[i]} <button>X</button></p>`;
        element_sec.appendChild(li);
    }
}
*/
// =======================
// BUTTON EVENT LISTENER
// =======================

let btn = document.getElementById("button");
btn.addEventListener("click", retrieveInput);

function retrieveInput(e){
    e.preventDefault();

    let input = document.getElementById("input");
    let inputData = input.value;

    if(inputData.trim() === "") return;
    selectCategery(inputData);
    
}

let btn_allTasks= document.getElementById("allTasks");
btn_allTasks.addEventListener("click",btn_allTasks_cate);

function  btn_allTasks_cate(){
    selectCategery = TASKS ;
    creation(allTasks);
}

let btn_default = document.getElementById("default");
btn_default.addEventListener("click",btn_default_cate);

function  btn_default_cate(){
    selectCategery = DEFAULT ;
    creation(Default);
}


let btn_personal = document.getElementById("personal");
btn_personal.addEventListener("click",btn_personal_cate);

function  btn_personal_cate(){
    selectCategery = PERSONAL ;
    creation(personal);
}


let btn_shopping = document.getElementById("shopping");
btn_shopping.addEventListener("click",btn_shopping_cate);

function  btn_shopping_cate(){
    selectCategery = SHOPPING ;
    creation(shopping);
}

let btn_wishList = document.getElementById("wishList");
btn_wishList.addEventListener("click",btn_wishList_cate);

function  btn_wishList_cate(){
    selectCategery = WISHLIST ;
    creation(wishList);
}

let btn_work = document.getElementById("work");
btn_work.addEventListener("click",btn_work_cate);

function  btn_work_cate(){
    selectCategery = WORK ;
    creation(work);
}

let btn_finished = document.getElementById("finished");
btn_finished.addEventListener("click",btn_finished_cate);

function  btn_finished_cate(){
    console.log("category of finished");
    creation(finished);
}



// =======================
// DELETING ELEMENTS IN THE TASKS DIVISION
// =======================
/*
 let element_sec = document.getElementById("elements_ul");
let p = element_sec.querySelector("p");
let btn1 = p.querySelector("button");

btn1.addEventListener("click",()=>{
    let element_sec1 = document.getElementById("elements_ul");
    let p1 = element_sec.querySelector("p");
    let btn = p.querySelector("button");
    
   alert("button clciked");
});

*/
let element_sec = document.getElementById("elements_ul");

element_sec.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        
        let li = e.target.closest("li");
        FINISHED(li.innerText);
        li.remove();
        console.log("Task deleted");
       
    }

   
});
