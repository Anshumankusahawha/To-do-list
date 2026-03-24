function addtask(){
    let input = document.getElementById("entertext")
    if(input.value !== ""){
    let li = document.createElement("li");
    li.innerText = input.value;
   li.innerHTML = input.value + " <button onclick='delete1(this)'>❌</button>"
    document.getElementById("list1").appendChild(li);
    input.value = "";
   }
}

function delete1(button){
    button.parentElement.remove();
}

