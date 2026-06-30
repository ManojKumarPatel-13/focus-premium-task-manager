let tasksArray = JSON.parse(localStorage.getItem("myTasks")) || [];

const btnAddTask = document.querySelector("#addTask");
const addTaskBlur = document.querySelector("#addTaskBlur");
const doneAdding = document.querySelector("#adding-task-done");
const todoAppear = document.querySelector("#toDoAppear");
const searchInput = document.querySelector("#searchField")
const doneSearching = document.querySelector("#searchDone-btn")
const taskHeading = document.querySelector("#taskHeading");
const aboutTask = document.querySelector("#aboutTask");


let editingTaskId = null;

btnAddTask.addEventListener("click", (e) => {
    editingTaskId = null;
    taskHeading.value = "";
    aboutTask.value = "";
    addTaskBlur.classList.remove("none");
});

doneAdding.addEventListener("click", (e) => {
    addTaskBlur.classList.add("none");

    const inputTaskHeading = taskHeading.value.trim();
    const inputAboutTask = aboutTask.value.trim();

    if (editingTaskId) {
        const taskIndex = tasksArray.findIndex(t => t.id === Number(editingTaskId));
        if (taskIndex !== -1) {
            tasksArray[taskIndex].heading = inputTaskHeading;
            tasksArray[taskIndex].about = inputAboutTask;

            saveToLocalStorage();

            const taskCard = document.querySelector(`[data-id="${editingTaskId}"]`);
            taskCard.querySelector(".taskHeading h2").textContent = inputTaskHeading;
            taskCard.querySelector(".aboutTask p").textContent = inputAboutTask;
        }

        editingTaskId = null;
    } else {
        const uniqueId = Date.now();

        const newTask = {
            id: uniqueId,
            heading: inputTaskHeading,
            about: inputAboutTask
        };

        tasksArray.push(newTask);
        saveToLocalStorage();

        const taskCreated = ` 
        <div class="task" data-id="${uniqueId}">
            <div class="taskHeading">
                <h2>${inputTaskHeading}</h2>
            </div>
            <div class="aboutTask">
                <p>${inputAboutTask}</p>
            </div>
            <div class="tags">
                <p><span>Tags</span> incoming</p>
            </div>
            <div class="taskButton">
                <button class="delete-btn">Delete</button>
                <button class="edit-btn">Edit</button> 
            </div>
        </div> `;
        todoAppear.insertAdjacentHTML('beforeend', taskCreated);
    }
});

todoAppear.addEventListener("click", (e) => {
    const taskCard = e.target.closest('.task');
    if (!taskCard) return;

    if (e.target.classList.contains("delete-btn")) {
        const cardId = Number(taskCard.dataset.id);

        tasksArray = tasksArray.filter(task => task.id !== cardId);

        saveToLocalStorage();
        taskCard.remove();
    }

    if (e.target.classList.contains("edit-btn")) {
        editingTaskId = taskCard.dataset.id;

        const currentTask = tasksArray.find(t => t.id === Number(editingTaskId));

        if (currentTask) {
            taskHeading.value = currentTask.heading;
            aboutTask.value = currentTask.about;

            addTaskBlur.classList.remove("none");
        }

    }
});

searchInput.addEventListener("input", (e) => {
    const searchText = e.target.value

    if (searchText) {
        const searchFilter = tasksArray.filter(task => task.heading.slice(0, searchText.length).toLowerCase() === searchText.toLowerCase())
        todoAppear.innerHTML = ""

        searchFilter.forEach(task => {
            const taskCreated = `
            <div class="task" data-id="${task.id}">
            <div class="taskHeading">
            <h2>${task.heading}</h2>
            </div>
            <div class="aboutTask">
            <p>${task.about}</p>
            </div>
            <div class="tags">
            <p><span>Tags</span> incoming</p>
            </div>
            <div class="taskButton">
            <button class="delete-btn">Delete</button>
            <button class="edit-btn">Edit</button>
            </div>
            </div> `;

            todoAppear.insertAdjacentHTML('beforeend', taskCreated);
        });
    }
})

doneSearching.addEventListener("click", (e) => {
    location.reload()
})


function saveToLocalStorage() {
    localStorage.setItem("myTasks", JSON.stringify(tasksArray));
}


tasksArray.forEach(task => {
    const taskCreated = `
        <div class="task" data-id="${task.id}">
            <div class="taskHeading">
                <h2>${task.heading}</h2>
            </div>
            <div class="aboutTask">
                <p>${task.about}</p>
            </div>
            <div class="tags">
                <p><span>Tags</span> incoming</p>
            </div>
            <div class="taskButton">
                <button class="delete-btn">Delete</button>
                <button class="edit-btn">Edit</button>
            </div>
        </div> `;

    todoAppear.insertAdjacentHTML('beforeend', taskCreated);
});
