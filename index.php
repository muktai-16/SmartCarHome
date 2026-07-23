<?php
include "php/db.php";
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Smart Car Notifications</title>

    <link rel="stylesheet" href="css/style.css">

    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet">
</head>

<body>

<div class="container">

    <h1><i class="fa-solid fa-bell"></i> Smart Car Notifications</h1>

    <div class="controls">

        <button onclick="engineOn()">
            <i class="fa-solid fa-car"></i><br>
            Engine ON
        </button>

        <button onclick="engineOff()">
            <i class="fa-solid fa-car"></i><br>
            Engine OFF
        </button>

        <button onclick="acOn()">
            <i class="fa-solid fa-fan"></i><br>
            AC ON
        </button>

        <button onclick="acOff()">
            <i class="fa-solid fa-fan"></i><br>
            AC OFF
        </button>

        <button onclick="lightOn()">
            <i class="fa-solid fa-lightbulb"></i><br>
            Lights ON
        </button>

        <button onclick="lightOff()">
            <i class="fa-solid fa-lightbulb"></i><br>
            Lights OFF
        </button>

        <button onclick="lockDoor()">
            <i class="fa-solid fa-lock"></i><br>
            Lock Door
        </button>

        <button onclick="unlockDoor()">
            <i class="fa-solid fa-lock-open"></i><br>
            Unlock Door
        </button>

        <button onclick="wiperOn()">
            <i class="fa-solid fa-cloud-rain"></i><br>
            Wiper ON
        </button>

        <button onclick="wiperOff()">
            <i class="fa-solid fa-cloud-rain"></i><br>
            Wiper OFF
        </button>

        <button onclick="hornOn()">
            <i class="fa-solid fa-volume-high"></i><br>
            Horn ON
        </button>

        <button onclick="musicOn()">
            <i class="fa-solid fa-music"></i><br>
            Music ON
        </button>

    </div>

    <div class="notification-box">

        <div class="top-bar">
    <h2>Live Notifications</h2>

    <button class="clear-btn" onclick="clearNotifications()">
        🗑 Clear All
    </button>
</div>

<div id="notifications"></div>
        <div id="notifications">

        </div>

    </div>

</div>

<script src="js/script.js"></script>

</body>
</html>