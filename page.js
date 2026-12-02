(function(){
  try{var t=localStorage.getItem('theme');if(t==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.getElementById('tt');if(!b)return;
    function paint(){b.innerHTML=document.documentElement.getAttribute('data-theme')==='dark'?'<i class="fas fa-sun"></i>':'<i class="fas fa-moon"></i>'}
    paint();
    b.addEventListener('click',function(){
      var d=document.documentElement.getAttribute('data-theme')==='dark';
      if(d)document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme','dark');
      try{localStorage.setItem('theme',d?'light':'dark')}catch(e){}
      paint();
    });
  });
})();
