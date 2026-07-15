const input=document.getElementById("#display");
const addbtn=document.getElementById("btn");
const list= document.getElementById("Todo-list");

// try to load saved todos from localstorage(if any)
const saved=localStorage.getItem('todos');
const todos=saved? JSON.parse(saved):[];


function savetodos(){
    // save current todos array to local storage
    localStorage('todos',JSON.stringify(todos));
    
}
// create a dom node for todo object and append it to the list
function createtodonode(todo,index){
    const li=document.createElement('li');
    checkbox.type='checkbox';
    checkbox.checked=!!todo.completed;  // !!(not not) this gives the answer on true or false 
    checkbox.addEventListener('change',()=>{
        todo.completed=checkbox.checked;
        // visiual feedback strike through when completed
    savetodos();
    })
    // text of the todo
    const textSpan=document.createEle
}

//Render the whole todo list from array
function render(){
    list.innerHTML='';
    // Recreate each item
    todos.forEach{(todo, index) => {
        const node=createtodonode(todo,index);
        list.appendChild(node)
    }};
}