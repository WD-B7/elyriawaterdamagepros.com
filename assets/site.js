(function(){var t=document.querySelector('.navtoggle'),p=document.getElementById('navpanel');if(!t||!p)return;
t.addEventListener('click',function(){var o=p.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.setAttribute('aria-label',o?'Close menu':'Open menu')});
var b=document.querySelector('.hasdrop>button');if(b){b.addEventListener('click',function(){var li=b.parentNode,o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')})}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){p.classList.remove('open');t.setAttribute('aria-expanded','false')}});
})();
