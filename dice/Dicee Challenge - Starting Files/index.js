// const randomNumber1 = Math.floor(Math.random() * 6) + 1;
// const imgElement = document.querySelector(".img1");

// const randomNumber2 = Math.floor(Math.random() * 6) + 1;
// const imgElement2 = document.querySelector(".img2");

// switch(randomNumber1) {
//     case 1:
//         imgElement.setAttribute("src", "./images/dice1.png");
//         break;
//     case 2:
//         imgElement.setAttribute("src", "./images/dice2.png");
//         break;
//     case 3:
//         imgElement.setAttribute("src", "./images/dice3.png");
//         break;
//     case 4:
//         imgElement.setAttribute("src", "./images/dice4.png");
//         break;
//     case 5:
//         imgElement.setAttribute("src", "./images/dice5.png");
//         break;
//     case 6:
//         imgElement.setAttribute("src", "./images/dice6.png");
//         break;
//     default:
//         // Handle unexpected values if needed
//         break;
// }

// switch(randomNumber2) {
//     case 1:
//         imgElement2.setAttribute("src", "./images/dice1.png");
//         break;
//     case 2:
//         imgElement2.setAttribute("src", "./images/dice2.png");
//         break;
//     case 3:
//         imgElement2.setAttribute("src", "./images/dice3.png");
//         break;
//     case 4:
//         imgElement2.setAttribute("src", "./images/dice4.png");
//         break;
//     case 5:
//         imgElement2.setAttribute("src", "./images/dice5.png");
//         break;
//     case 6:
//         imgElement2.setAttribute("src", "./images/dice6.png");
//         break;
//     default:
//         // Handle unexpected values if needed
//         break;
// }


var randomNumber1 = Math.floor(Math.random() * 6) + 1;

var randomDiceImage = "dice"+randomNumber1+".png";

var randomImagesrc = "images/" + randomDiceImage;

var img1 = document.querySelectorAll("img")[0];

img1.setAttribute("src" , randomImagesrc);

var randomNumber2 = Math.floor(Math.random() * 6) + 1;

var randomDiceImage2 = "dice"+randomNumber2+".png";

var randomImagesrc2 = "images/" + randomDiceImage2;

var img2 = document.querySelectorAll("img")[1];

img2.setAttribute("src" , randomImagesrc2);


if(randomNumber1 > randomNumber2)
{
    document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";
}
else if(randomNumber1 < randomNumber2)
{
    document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
}
else if(randomNumber1 === randomNumber2)
{
    document.querySelector("h1").innerHTML = "Draw!";
}    


