<?php
$conn = mysqli_connect("localhost", "root", "", "smart_car_home");

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
?>