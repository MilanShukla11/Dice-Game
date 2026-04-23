let randomVariable1 = Math.floor(Math.random() * 6)+1;

let image1 = document.querySelector(".img1");
image1.setAttribute("src", "./images/dice"+randomVariable1+".png");

let randomVariable2 = Math.floor(Math.random() * 6)+1;

let image2 = document.querySelector(".img2");
image2.setAttribute("src", "./images/dice"+randomVariable2+".png");

let display = document.querySelector("h1");
if(randomVariable1===randomVariable2){
    display.innerHTML = "DRAW!";
}
else if(randomVariable1>randomVariable2){
    display.innerHTML = "Player 1 WON! 🚩";
}
else{
    display.innerHTML = "Player 2 WON! 🚩";
}