const input_field = document.querySelector(".user_input");
const form = document.querySelector('form')
const result = document.querySelector('.result');
const allguesses = document.querySelector('.all_guesses')
const newgame = document.querySelector('.newGameBtn');
const submitbtn = document.querySelector('.checkBtn');
newgame.disabled = true;


function a() {

    const Allguess = [];
let randomguessnumber = Math.round(Math.random()*100);


form.addEventListener('submit' ,(e) => { 

    e.preventDefault();
    const userinputvalue = parseInt(input_field.value)
    if(userinputvalue === randomguessnumber){
        result.innerText = 'You got it Congrats!'
           newgame.disabled = false;
            submitbtn.disabled = true;

    }
    else if(userinputvalue > randomguessnumber){
               result.innerText = 'Too High!'
    }

    else result.innerText = 'Too low!'
    Allguess.push(userinputvalue);
    allguesses.innerText = 'Your guesses:' + Allguess.join(',');
     form.reset(); // way of form reset
    //  input_field.value = "" way of form reset

})

newgame.addEventListener('click' , () => {
    result.innerText = '';
    allguesses.innerText = '';
    newgame.disabled = true;
    submitbtn.disabled = false;
    randomguessnumber = Math.round(Math.random()*100);
    Allguess.length = 0;
})
}

a();