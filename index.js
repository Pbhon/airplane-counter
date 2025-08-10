//we have to initialize count as 0.
//listen for clicks on the increment button
//increment the count variable when the button is clicked
//we need to change count-el in the HTML
//We can do this by creating a click listener in the HTML
let count = 0
let countEl = document.getElementById('count-el') //called the DOM, document, object, model. basically what people refer to when they mean using javascript to modify websites
//holds the representation for this <h2 id="count-el">

function increment() {
    count += 1
    countEl.textContent = count //switching out innerText for textContent
    console.log(count)
}

let saveEl = document.getElementById("save-el")

function save() {
    let countHolder = count + " - "
    saveEl.textContent += countHolder //using textContent instead of innerText also allows for characters such as spaces to be read, innerText only reads "human-readable" objects so not spaces
    //next two lines reset the count to 0 and change the value displayed when the save button is pressed
    count = 0
    countEl.textContent = count
}