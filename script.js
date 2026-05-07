const typing = document.querySelector('.typing');

const words = [
    'Software Developer',
    'Frontend Developer',
    'WordPress Developer',
    'AI Tools User'
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = '';
let isDeleting = false;

function typeEffect(){

    currentWord = words[wordIndex];

    if(!isDeleting){
        typing.textContent = currentWord.substring(0,charIndex + 1);
        charIndex++;
    }
    else{
        typing.textContent = currentWord.substring(0,charIndex - 1);
        charIndex--;
    }

    if(charIndex === currentWord.length){
        isDeleting = true;
        setTimeout(typeEffect,1000);
        return;
    }

    if(charIndex === 0){
        isDeleting = false;
        wordIndex++;

        if(wordIndex === words.length){
            wordIndex = 0;
        }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();


// CUSTOM CURSOR

const cursor = document.querySelector('.cursor');

window.addEventListener('mousemove',(e)=>{
    cursor.style.left = e.pageX + 'px';
    cursor.style.top = e.pageY + 'px';
});
