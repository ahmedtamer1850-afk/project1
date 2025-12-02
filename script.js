let h1=document.querySelector('h1');
let p=document.querySelector('p');

let dark=document.getElementById('dark');
let light=document.getElementById('light');

dark.onclick=function(){
    document.body.style.backgroundColor='black';
    h1.style.color='white';
    p.style.color='white';
}

light.onclick=function(){
    document.body.style.backgroundColor='white';
    h1.style.color='black';
    p.style.color='black';
}