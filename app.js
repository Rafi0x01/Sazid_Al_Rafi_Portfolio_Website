// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if(t) t.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// portrait tilt effect
const outer = document.querySelector('.portrait-outer');
if(outer){
  document.addEventListener('mousemove', e=>{
    const r = outer.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width/2)/20;
    const y = (e.clientY - r.top - r.height/2)/20;
    outer.style.transform = `rotateX(${ -y }deg) rotateY(${ x }deg)`;
  });
  document.addEventListener('mouseleave', ()=> outer.style.transform = 'rotateX(0) rotateY(0)');
}
