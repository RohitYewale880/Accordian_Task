let cl = console.log;

const head = [...document.querySelectorAll('.Head')];

function onclick(eve){
    let getclass = eve.target.className;
    let active = document.querySelector('.Head.active');

    if(active){
        active.classList.remove('active')
    }

    eve.target.classList.add('active')

    if(getclass.includes('active')){
        eve.target.classList.remove('active')
    }else{
        eve.target.classList.add('active')
    }
}


head.forEach((c) =>{
    c.addEventListener('click', onclick);
})