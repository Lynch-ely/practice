const input = document.querySelector(".inputs input");
const addBtn = document.getElementById("addBtn");
const task = document.querySelector(".tasks");

addBtn.addEventListener("click", () => {
    const inputValue = input.value;
    
    if(inputValue === "") return;

    const p = document.createElement("p");
    p.className = "task";

    const icon1 = document.createElement("i");
    icon1.className = "fa-regular fa-circle";

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = inputValue;

    const icon2 = document.createElement("i");
    icon2.className = "fa-solid fa-x";
    
    icon1.addEventListener("click", () => {
        const isFilled = icon1.classList.toggle("filled");

        if(isFilled){
            icon1.classList.remove("fa-regular");
            icon1.classList.add("fa-solid");
            text.classList.add("line");
        }else{
            icon1.classList.remove("fa-solid");
            icon1.classList.add("fa-regular");
            text.classList.remove("line");
        }
    });

    icon2.addEventListener("click", () => {
        p.remove();
    });


    p.appendChild(icon1);
    p.appendChild(text);
    p.appendChild(icon2);

    task.appendChild(p);

    input.value = "";

    console.log(task.innerHTML);
})

