function openDay(event,id){
  document.querySelectorAll('.tabs-content').forEach(panel=>{
    panel.style.display=panel.id===id?'block':'none'
  })
  document.querySelectorAll('.tabs__btn').forEach(btn=>{
    btn.classList.toggle('tabs__btn--active',btn===event.currentTarget)
  })
}

for(const name of ['categories','gallery','testimonials']){
  const section=document.querySelector('.'+name)
  const track=section.querySelector('.swiper-wrapper,.testimonials__wrapper')
  function update(){
    Array.from(track.children).forEach((card,index)=>{
      const active=index===Math.floor(track.children.length/2)
      if(name==='testimonials'){
        card.classList.toggle('testimonial--side',!active)
        card.classList.toggle('testimonial--main',active)
      }else card.classList.toggle('swiper-slide-active',active)
    })
  }
  function move(next){
    if(next) track.append(track.firstElementChild)
    else track.prepend(track.lastElementChild)
    update()
  }
  for(const dir of ['prev','next']){
    let button=section.querySelector('.'+name+'__nav--'+dir)
    if(!button){
      button=document.createElement('button')
      button.className='review-nav '+dir
      button.innerHTML='<i class="fas fa-chevron-'+(dir==='next'?'right':'left')+'"></i>'
      section.append(button)
    }
    button.setAttribute('aria-label',dir==='next'?'Next':'Previous')
    button.onclick=()=>move(dir==='next')
  }
  let start
  track.ontouchstart=e=>start=e.touches[0].clientX
  track.ontouchend=e=>{
    const delta=e.changedTouches[0].clientX-start
    if(Math.abs(delta)>45) move(delta<0)
  }
  update()
}
