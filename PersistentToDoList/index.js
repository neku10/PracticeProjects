let items = []
const itemsDiv = document.getElementById("items")
const itemInput = document.getElementById("itemInput")
const storageKey = "items"


function renderItems(){
    itemsDiv.innerHTML = null
    for(let [idx, item] of Object.entries(items)){
        let container = document.createElement("div")
        container.style.marginBottom = "10px"

        let text = document.createElement("p")
        text.textContent = item
        text.style.display = "inline"
        text.style.marginRight = "10px"

        let button = document.createElement("button")
        button.textContent = "Delete"
        button.onclick = () => removeItem(idx)

        container.appendChild(text)
        container.appendChild(button)
        itemsDiv.appendChild(container)

    }
}

function loadItems(){
    const oldItems = localStorage.getItem(storageKey)
    if(oldItems) items = JSON.parse(oldItems)
        renderItems()

}

function saveItems(){
    const stringItems = JSON.stringify(items)
    localStorage.setItem(storageKey, stringItems)

}

function addItem(){
    let value = itemInput.value
    if(!value) {
        alert("You cannot add an empty item")
        return
    }
    items.push(value)
    renderItems()
    itemInput.value = ""
    saveItems()

}

function removeItem(idx){
    items.splice(idx, 1)
    renderItems()
    saveItems()
}

document.addEventListener("DOMContentLoaded", loadItems)