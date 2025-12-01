const todoInput = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const todoList = document.getElementById('todo-list')
const successMsg = document.getElementById('success-msg')

let tasks = JSON.parse(localStorage.getItem('todo.tasks.v1')) || [
    {id: Date.now()+1+'', text:'Edit Project Video', completed:true, createdAt:Date.now()},
    {id: Date.now()+2+'', text:'Upload Project Video', completed:true, createdAt:Date.now()},
    {id: Date.now()+3+'', text:'Record New Video', completed:false, createdAt:Date.now()},
    {id: Date.now()+4+'', text:'Thanks for Watching', completed:false, createdAt:Date.now()}
]

function saveTasks() {
    localStorage.setItem('todo.tasks.v1', JSON.stringify(tasks))
}

function showSuccess() {
    successMsg.style.opacity = '1'
    setTimeout(()=>successMsg.style.opacity='0',2000)
}

function createTaskElement(task) {
    const li = document.createElement('li')
    li.className = 'todo-item'
    if(task.completed) li.classList.add('completed')
    li.dataset.id = task.id
    const span = document.createElement('span')
    span.textContent = task.text
    span.tabIndex = 0
    li.appendChild(span)
    const icons = document.createElement('div')
    icons.className = 'todo-icons'
    const editBtn = document.createElement('button')
    editBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`
    editBtn.setAttribute('aria-label','Edit Task')
    const deleteBtn = document.createElement('button')
    deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6m5-3h4l1 3H9l1-3z"/></svg>`
    deleteBtn.setAttribute('aria-label','Delete Task')
    icons.appendChild(editBtn)
    icons.appendChild(deleteBtn)
    li.appendChild(icons)
    return li
}

function renderTasks() {
    todoList.innerHTML = ''
    tasks.sort((a,b)=>b.createdAt-a.createdAt).forEach(task=>{
        const li = createTaskElement(task)
        todoList.appendChild(li)
    })
}

function addTask(text) {
    const task = {id:Date.now()+'', text:text, completed:false, createdAt:Date.now()}
    tasks.unshift(task)
    saveTasks()
    renderTasks()
    showSuccess()
}

addBtn.addEventListener('click',()=>{
    const value = todoInput.value.trim()
    if(!value) return
    addTask(value)
    todoInput.value = ''
})

todoInput.addEventListener('keypress', e=>{
    if(e.key==='Enter'){
        const value = todoInput.value.trim()
        if(!value) return
        addTask(value)
        todoInput.value = ''
    }
})

todoList.addEventListener('click', e=>{
    const li = e.target.closest('.todo-item')
    if(!li) return
    const id = li.dataset.id
    if(e.target.closest('.todo-icons button[aria-label="Delete Task"]')){
        li.style.opacity='0'
        li.style.transform='translateY(-20px)'
        setTimeout(()=>{
            tasks = tasks.filter(t=>t.id!==id)
            saveTasks()
            renderTasks()
        },250)
    }
    else if(e.target.closest('.todo-icons button[aria-label="Edit Task"]')){
        const task = tasks.find(t=>t.id===id)
        const span = li.querySelector('span')
        const input = document.createElement('input')
        input.type = 'text'
        input.value = task.text
        input.className = 'todo-edit-input'
        li.replaceChild(input, span)
        input.focus()
        input.select()
        input.addEventListener('keypress', e=>{
            if(e.key==='Enter'){
                const val = input.value.trim()
                if(val) task.text = val
                li.replaceChild(span, input)
                saveTasks()
                renderTasks()
            } else if(e.key==='Escape'){
                li.replaceChild(span, input)
            }
        })
        input.addEventListener('blur', ()=>{
            const val = input.value.trim()
            if(val) task.text = val
            li.replaceChild(span, input)
            saveTasks()
            renderTasks()
        })
    }
    else if(e.target.tagName==='SPAN'){
        const task = tasks.find(t=>t.id===id)
        task.completed = !task.completed
        saveTasks()
        renderTasks()
    }
})

renderTasks()
