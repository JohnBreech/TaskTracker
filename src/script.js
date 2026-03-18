// Variables
const inputDis = document.querySelector('#inputDis')
const inputBut = document.querySelector('#inputButt')
const taskContainer = document.querySelector('.taskContainer')
let tasks = []

// Functions
function renderTasks() {
    taskContainer.innerHTML = ''

    tasks.forEach((task, index) => {
        const taskDiv = document.createElement('div')
        taskDiv.className = 'flex justify-between items-center p-2 border-b-2 border-gray-900'

        taskDiv.innerHTML = `
        <label class="inline-flex items-center cursor-pointer relative">
            <input type="checkbox" class="peer appearance-none w-7 h-7 bg-gray-100 border-2 border-gray-900 rounded-lg">
            <svg class="absolute w-5 h-5 text-gray-900 opacity-0 peer-checked:opacity-100 left-1 top-1" 
                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <path d="M5 13l4 4L19 7"/>
            </svg>
            <span class="ml-10 select-none font-mplus ${task.completed ? 'line-through' : ''}">${task.description}</span>
        </label>
        <button class="text-gray-900 text-2xl cursor-pointer deletetask"><i class="bi bi-trash-fill"></i></button>
        `

        const checkBox = taskDiv.querySelector('input[type="checkbox"]')
        checkBox.checked = task.completed
        checkBox.addEventListener('change', () => {
            task.completed = checkBox.checked  
            renderTasks()                     
        })

        const deleteBtn = taskDiv.querySelector('.deletetask')
        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1)
            renderTasks()
        })

        taskContainer.appendChild(taskDiv)

    });
}

function addTask() {
    const taskText = inputDis.value.trim()
    if (!taskText) return

    tasks.push({ description: taskText, completed: false })
    inputDis.value = ''
    renderTasks()
}

inputBut.addEventListener('click', addTask)
inputDis.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask()
})

renderTasks()
