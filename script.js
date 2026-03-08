const container = document.getElementById("seatContainer");
const message = document.getElementById("message");

for(let i=1;i<=20;i++){

let seat = document.createElement("button");
seat.innerText = i;
seat.classList.add("seat");

seat.addEventListener("click",function(){

if(seat.classList.contains("booked")){
message.innerText="Seat already booked";
return;
}

let confirmSeat = confirm("Confirm booking seat " + i + "?");

if(confirmSeat){
seat.classList.add("booked");
message.innerText="Seat "+i+" booked successfully";
}

});

container.appendChild(seat);
}