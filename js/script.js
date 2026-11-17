document.addEventListener("DOMContentLoaded",()=>{
  const menu=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
  if(menu&&nav){
    menu.addEventListener("click",()=>{
      const open=nav.classList.toggle("nav-open");
      menu.setAttribute("aria-expanded",String(open));
      menu.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");
    });
    nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("nav-open");menu.setAttribute("aria-expanded","false");}));
  }
  function carousel(viewportId,trackId,prevId,nextId,itemSelector){
    const viewport=document.getElementById(viewportId),track=document.getElementById(trackId),prev=document.getElementById(prevId),next=document.getElementById(nextId);
    if(!viewport||!track||!prev||!next)return;
    let index=0;
    const move=direction=>{
      const items=[...track.querySelectorAll(itemSelector)];
      const itemWidth=items[0].getBoundingClientRect().width;
      const gap=parseFloat(getComputedStyle(track).gap)||0;
      const max=Math.max(0,items.length-Math.floor(viewport.clientWidth/(itemWidth+gap)));
      index=Math.max(0,Math.min(max,index+direction));
      track.style.transform=`translateX(${-index*(itemWidth+gap)}px)`;
    };
    prev.addEventListener("click",()=>move(-1));
    next.addEventListener("click",()=>move(1));
    window.addEventListener("resize",()=>{index=0;track.style.transform="translateX(0)"});
  }
  carousel("productViewport","productTrack","productPrev","productNext",".product-card");
  carousel("testimonialViewport","testimonialTrack","testimonialPrev","testimonialNext",".testimonial-card");
});
