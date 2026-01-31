const input = document.querySelector(".text")
const list = document.querySelector(".ul")
const button = document.querySelector(".btn");
let items = JSON.parse(localStorage.getItem("items")) || [];


function renderItems() {
    list.innerHTML = "";

    items.forEach((item, index)=>{
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = item;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        deleteBtn.style.marginLeft = "10px";

        deleteBtn.addEventListener("click", ()=>{
            deleteTrem(index);
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

function addItem(){
    const itemText = input.value.trim();

    if(itemText === "") return;

    items.push(itemText);
    localStorage.setItem("items", JSON.stringify(items));

    renderItems();
    input.value = "";
}
renderItems();

function deleteTrem(index){
    items.splice(index, 1);
    localStorage.setItem("items", JSON.stringify(items));
    renderItems();
}

button.addEventListener("click", addItem);


input.addEventListener("keydown", (event) => {
    if(event.key === "Enter"){
        addItem();
    }
});

