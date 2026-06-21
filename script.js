let buttons = document.querySelectorAll(".question");

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        let answer = button.nextElementSibling;

        if(answer){
            answer.classList.toggle("show");
        }

        let icon = button.querySelector("i");
        icon.classList.toggle("rotate");

    });

});