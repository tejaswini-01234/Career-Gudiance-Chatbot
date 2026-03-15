let history = [];

function sendMessage(){

let input = document.getElementById("userInput").value;

if(input.trim()==="") return;

let messages = document.getElementById("messages");

messages.innerHTML += "<p><b>You:</b> "+input+"</p>";

history.push(input);
updateHistory();

fetch("/chat",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({message:input})
})

.then(response => response.json())

.then(data => {

messages.innerHTML += "<p><b>Bot:</b> "+data.reply+"</p>";

messages.scrollTop = messages.scrollHeight;

});

document.getElementById("userInput").value="";

}

function updateHistory(){

let historyList = document.getElementById("historyList");

historyList.innerHTML="";

history.forEach(function(item){

historyList.innerHTML += "<li>"+item+"</li>";

});

}