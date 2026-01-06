let title = document.getElementById('title');
let ul =document.getElementById('ul');
let btn=document.getElementById('btn');

btn.onclick=function(){
  window.location.reload();
}




window.addEventListener("online",function(){
  online();
}
);


window.addEventListener("offline",function(){offline();});
function online(){
title.innerHTML='Online';
title.style.color='green';

ul.classList.add('hidden');
btn.classList.add('hidden');

}
window.onload=function(){

  if(window.navigator.onLine){
    online();
  }else{

    offline();
  }
}

function offline(){


title.innerHTML='Offline';
title.style.color='rgb(255, 0, 0)';

ul.classList.remove('hidden');
btn.classList.remove('hidden');

}


window.addEventListener("online",function(){
  online();
}
);


window.addEventListener("offline",function(){offline();});