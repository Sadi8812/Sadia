// script.js

// Function to track progress of tasks  
let progress = 0;  
const tasks = [{name: 'Task 1', completed: false}, {name: 'Task 2', completed: false}, {name: 'Task 3', completed: false}];  

// Function to update progress  
function updateProgress() {  
    const completedTasks = tasks.filter(task => task.completed).length;  
    progress = (completedTasks / tasks.length) * 100;  
    updateProgressCircle();  
}  

// Function to handle checkbox interaction  
document.querySelectorAll('input[type="checkbox"]').forEach((checkbox, index) => {  
    checkbox.addEventListener('change', () => {  
        tasks[index].completed = checkbox.checked;  
        updateProgress();  
    });  
});  

// Function to update the progress circle  
function updateProgressCircle() {  
    const progressCircle = document.getElementById('progress-circle');  
    progressCircle.style.background = `conic-gradient(green ${progress}%, gray ${progress}%)`;  
}  

// Initial call to set progress circle  
updateProgress();