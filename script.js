// Mobile menu
var menu=document.querySelector('.menu'),nav=document.getElementById('nav');
menu.addEventListener('click',function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
// Contact form: opens the visitor's email app (no server needed)
document.getElementById('form').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target,err=document.getElementById('err');
  if(!f.name.value.trim()||!f.contact.value.trim()||!f.msg.value.trim()){err.hidden=false;return}
  err.hidden=true;
  var body='Name: '+f.name.value+'\nI am a: '+f.role.value+'\nContact: '+f.contact.value+'\n\n'+f.msg.value;
  location.href='mailto:referral@peireentryprogram.ca.pe?subject='+encodeURIComponent('Reentry program inquiry')+'&body='+encodeURIComponent(body);
});
