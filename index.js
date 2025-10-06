//how to use alert
//alert ('ready')


// to log in your documents title or body you do

//console.log(document.title)
//console.log(document.body)


//there are different ways of seleceting elements:

//document.getElementById()
//document.getElementByClassName()
//document.getElementByTagName()
//document.querySelector()
//document.querySelectorAll()


//on your index.html, we have different written elemnts
//in h1, p, button tag, and then we assigned either a
//class or id name to these tags

//below is how to select different elements
// title is a variable name that you generated
//main-title is the id name of the h1 tag
//const title = document.getElementById('main-title');
//console.log(title);

//const desk = document.getElementsByClassName('description');
//console.log(desk);

//const desk = document.getElementsByClassName('description');
//console.log(desk.length);
//.LENGTH tells you how many p tags are existing with
//the aforementioned classname

//const desk = document.getElementsByClassName('description');
//console.log(desk.innerHTML);
//.innerHTML tells you what the write up is that
//inside the p tag


//query selector can select any type of element

//.change-title is used when the element is a class
// #change-title is used when the element is an id
//const but = document.querySelector('.change-title');
//console.log(but);

//selection by tag name
//this method is not really used cos you could have
//several button tags, and you wouldnt be able to select
//just one button
//const tag = document.getElementsByTagName('button');
//console.log(tag);




//how to alter text, elements from javascript without
//using css

//to change the text in the h1 tag
//const title = document.getElementById('main-title');
//title.textContent = 'Javascript is fun'

//to change the colour to red
//title.style.color = 'red'


//we have two p tags with thesame classname called description
//and we want to style the p tags differnetly.
//this is how we go about it
// [0] will affect the first p tag
// [1] will affect the second p tag
//const desk = document.getElementsByClassName('description');
//desk[0].style.color = 'blue';
//desk[0].style.fontSize = 'blue';
//desk[1].style.color = 'green';

//do you want to alter te write up that is within
//the p tag then we use .innerhtml
//if you noticed we altered the p tag into a bold tag
//const desk = document.getElementsByClassName('description');
//desk[1].innerHTML = '<b>JS is used to manipulate webpage</b>'


//functions

//method 1 --arrow function
//in this method, on the html button tag, we didnt give the button
//tag a function name
//when you click on the button it will change the 
//write up in the h1 tag

//const but = document.querySelector('.change-title');
//const title = document.getElementById('main-title');

//but.addEventListener ('click', () => {
//    title.textContent = 'Javascript Only'
//})

//method 2 --normal function
//you create a function name in the button tag in the html tag
//and then call the function in your javascript and execute the change
//this implies that you will initialise (i.e no need for const but =..) the button tag
//in the javascript

//const title = document.getElementById('main-title');

/*function chan(){
    title.textContent = 'Javascript only';
     title.style.color = 'yellow'

}
*/

//if else statement
//type your codes on html. then we implement our func
//function here on js


//method 1
/*function checkAge(){
    const age = document.getElementById('ageInput').value;

    const resultd = document.getElementById('result');

    //condition
    if (age >= 18){
        resultd.textContent = 'You are old enough to watch this movie';
        resultd.addClassList = 'resultGreen';

    }else{
        resultd.textContent = 'Sorry, you must be up to 18 to watch this';
        resultd.style.color = 'red'
        
    }

}
    */





// method2
//using ternary operator for if else statement


/*
function checkAge(){
    const age = document.getElementById('ageInput').value;

    const resultd = document.getElementById('result');

    //condition
    //ternary operator
    
    //the ternary operator is limited when it comes to styling

    resultd.textContent = age >= 18 ? 'You are old enough to watch this movie' : 'sorry, you must be up to 18 to watch this movie'

}
    */