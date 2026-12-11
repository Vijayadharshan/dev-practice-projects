let tasks = JSON.parse(localStorage.getItem("tasks")) || []
const input = document.getElementById("taskinput")
const add = document.getElementById("submitbox")
const tasklist = document.querySelector('.task-list')
const all = document.getElementById('all')
const upcoming = document.getElementById('upcoming')
const completed = document.getElementById('completed')
const counter = document.getElementById('counter')
let currentFilter = 'all'

function rendertasks(){
    tasklist.innerHTML = ""
    let filteredtask = tasks
    if(currentFilter === 'upcoming'){
        filteredtask = tasks.filter(task => !task.done)
    }
    if(currentFilter === 'completed'){
        filteredtask = tasks.filter(task => task.done)
    }
    
    filteredtask.forEach((task, index) => {
        const taskDiv = document.createElement('div')
        taskDiv.classList.add('task');

        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.checked = task.done
        checkbox.id = `task${index}`

        const label = document.createElement('label')
        label.htmlFor = `task${index}`
        label.innerHTML = task.text;

        const button = document.createElement('button')
        button.textContent = 'X'
        button.id = `button${index}`

        checkbox.addEventListener('change', () => {
            task.done = checkbox.checked
            localStorage.setItem("tasks", JSON.stringify(tasks))
            rendertasks()

        })

        taskDiv.appendChild(checkbox)
        taskDiv.appendChild(label)
        taskDiv.appendChild(button)
        tasklist.appendChild(taskDiv)

        button.addEventListener('click', () => {
            const position = tasks.findIndex(item => item === task)
            tasks.splice(position,1)
            localStorage.setItem("tasks", JSON.stringify(tasks))
            rendertasks()
        })
         

    })

    counter.innerText = `${(tasks.filter(task => task.done)).length} / ${tasks.length}  Tasks Completed`
}

function addTask(){
    const text = input.value.trim()
    if (text !== ""){
        tasks.unshift({text: text, done: false})
        rendertasks()
        input.value = "";
        
        localStorage.setItem("tasks", JSON.stringify(tasks))

    }
}

add.addEventListener('click', () => {
    addTask()
})



all.addEventListener('click', () => {
    currentFilter = 'all'
    rendertasks()
})

upcoming.addEventListener('click', () => {
    currentFilter = 'upcoming'
    rendertasks()
})

completed.addEventListener('click', () => {
    currentFilter = 'completed'
    rendertasks()
})

document.addEventListener('keydown', (e) =>{
    if (e.key === "Enter"){
        addTask()
    }
})

rendertasks()
