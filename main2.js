const toggleDark = document.getElementById('toggleDark');
const increment = document.getElementById('incrementBtn');
const decrement = document.getElementById('decrementBtn');
const reset = document.getElementById('resetBtn');
const counterValueDisplay = document.getElementById('counterValue');

let counter = 0;

toggleDark.addEventListener('click', () => {
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        toggleDark.classList.remove("fa-moon");
        toggleDark.classList.add("fa-sun");
    }
    else{
        toggleDark.classList.remove("fa-sun");
        toggleDark.classList.add("fa-moon");
    }
})

increment.addEventListener("click", ()=>{
    counter++;
    counterValueDisplay.textContent = counter;
})

decrement.addEventListener("click", ()=>{
    counter--;
    counterValueDisplay.textContent = counter;
})

reset.addEventListener("click", ()=>{
    counter = 0;
    counterValueDisplay.textContent = counter;
})