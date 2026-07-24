function addItem(){

let item=document.getElementById("item").value;

let category=document.getElementById("category").value;

if(item==""){

alert("Enter Item");

return;

}

let date=new Date();

let time=date.toLocaleString();

let li=document.createElement("li");

li.innerHTML=`

<div class="left">

<b>${item}</b>

<span>${category}</span>

<span class="time">${time}</span>

</div>

<div class="action">

<button class="buy" onclick="buyItem(this)">✔</button>

<button class="delete" onclick="removeItem(this)">🗑</button>

</div>

`;

document.getElementById("list").appendChild(li);

document.getElementById("item").value="";

}

function removeItem(btn){

btn.parentElement.parentElement.remove();

}

function buyItem(btn){

let text=btn.parentElement.parentElement.querySelector("b");

text.classList.toggle("done");

}

function searchItem(){

let input=document.getElementById("search").value.toLowerCase();

let li=document.querySelectorAll("#list li");

li.forEach(function(item){

let text=item.querySelector("b").innerHTML.toLowerCase();

if(text.indexOf(input)>-1)

item.style.display="flex";

else

item.style.display="none";

});

}