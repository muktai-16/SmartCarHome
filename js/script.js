function addNotification(message,type){

    const box=document.getElementById("notifications");

    const note=document.createElement("div");

    note.className="notification "+type;

    const time=new Date().toLocaleTimeString();

    note.innerHTML=`
    <div>
        <div class="msg">${message}</div>
        <div class="time">${time}</div>
    </div>

    <button class="delete-btn" onclick="this.parentElement.remove()">
        ✖
    </button>
    `;

    box.prepend(note);

}
/* Engine */
function engineOn(){
    addNotification("🚗 Engine Turned ON Successfully","success");
}

function engineOff(){
    addNotification("🛑 Engine Turned OFF","danger");
}

/* AC */
function acOn(){
    addNotification("❄️ Air Conditioner Turned ON","success");
}

function acOff(){
    addNotification("🌡️ Air Conditioner Turned OFF","danger");
}

/* Headlights */
function lightOn(){
    addNotification("💡 Headlights Turned ON","success");
}

function lightOff(){
    addNotification("🌙 Headlights Turned OFF","danger");
}

/* Door */
function lockDoor(){
    addNotification("🔒 Doors Locked Successfully","success");
}

function unlockDoor(){
    addNotification("🔓 Doors Unlocked Successfully","warning");
}

/* Wiper */
function wiperOn(){
    addNotification("🌧️ Wipers Turned ON","success");
}

function wiperOff(){
    addNotification("☀️ Wipers Turned OFF","danger");
}

/* Horn */
function hornOn(){
    addNotification("📢 Horn Activated","warning");
}

/* Music */
function musicOn(){
    addNotification("🎵 Music System Turned ON","success");
}
function clearNotifications(){

    document.getElementById("notifications").innerHTML="";

    addNotification("🗑 All Notifications Cleared","warning");

}