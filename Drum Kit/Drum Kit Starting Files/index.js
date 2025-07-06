
for(var i=0 ; i < document.querySelectorAll(".drum").length ;i++)
{
    document.querySelectorAll("button")[i].addEventListener("click" , handleclick);


}

// button press

function handleclick()
{
    var choice = this.innerHTML;

    buttonAnimation(choice);

    switch (choice) 
    {
        case 'w':
            var audio = new Audio('sounds/tom-1.mp3');
            audio.play();
            break;

        case 'a':
            var audio = new Audio('sounds/tom-2.mp3');
            audio.play();
            break;

        case 's':
            var audio = new Audio('sounds/tom-3.mp3');
            audio.play();
            break;    

        case 'd':
            var audio = new Audio('sounds/tom-4.mp3');
            audio.play();
            break;

        case 'j':
            var audio = new Audio('sounds/snare.mp3');
            audio.play();
            break;
            
        case 'k':
            var audio = new Audio('sounds/crash.mp3');
            audio.play();
            break;

        case 'l':
            var audio = new Audio('sounds/kick-bass.mp3');
            audio.play();
            break;    
    
        default:
            break;
    }
}

// keyboard press

addEventListener("keypress" , function(event) {

    var target = event.key;

    buttonAnimation(target);

    switch (target) 
    {
        case 'w':
            var audio = new Audio('sounds/tom-1.mp3');
            audio.play();
            break;

        case 'a':
            var audio = new Audio('sounds/tom-2.mp3');
            audio.play();
            break;

        case 's':
            var audio = new Audio('sounds/tom-3.mp3');
            audio.play();
            break;    

        case 'd':
            var audio = new Audio('sounds/tom-4.mp3');
            audio.play();
            break;

        case 'j':
            var audio = new Audio('sounds/snare.mp3');
            audio.play();
            break;
            
        case 'k':
            var audio = new Audio('sounds/crash.mp3');
            audio.play();
            break;

        case 'l':
            var audio = new Audio('sounds/kick-bass.mp3');
            audio.play();
            break;    

        default:
            break;
    }

})

function buttonAnimation(currentKey)
{
    var abutton = document.querySelector("." + currentKey);

    abutton.classList.add("pressed");

    setTimeout(function() { abutton.classList.remove("pressed"); } , 100);


}


