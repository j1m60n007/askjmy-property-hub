// Keep the portfolio in document flow. The sticky photo lands on its first tile.
(()=>{
 const get=s=>document.querySelector(s)
 const section=get('.journey'), stage=get('.stage'), canvas=get('.canvas')
 const photo=get('.window'), image=get('.window img'), sketch=get('.drawing')
 const intro=get('.invitation'), prompt=get('.prompt'), portfolio=get('#portofolio')
 const first=get('.project-lightbox'), cards=[...get('#project-grid').children]
 const narrow=matchMedia('(max-width:850px) and (orientation:portrait)')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const ease=n=>{const x=Math.max(0,Math.min(1,n));return x*x*(3-2*x)}
 let distance,width,height,goal,previous=-1,requested=false
 function measure(){
   
   width=canvas.clientWidth
   height=canvas.clientHeight
   distance=reduce.matches?0:Math.round(stage.offsetHeight*1.45)
   section.style.height=stage.offsetHeight+distance+'px'
   section.style.marginBottom=distance?-height+'px':'0px'
   const box=first.getBoundingClientRect()
   goal={x:box.left,y:box.top-portfolio.getBoundingClientRect().top,w:box.width,h:box.height}
   previous=-1
   draw()
 }
 function draw(){
   requested=false
   const p=distance?Math.max(0,Math.min(1,scrollY/distance)):0
   if(p===previous)return
   previous=p
   const done=p>=.999||!distance
   portfolio.inert=!done
   stage.style.visibility=p>=.999?'hidden':'visible'
   const opening=ease(p/.62), settle=ease((p-.64)/.36), fade=ease(p/.24)
   intro.inert=prompt.inert=fade>.85
   intro.style.opacity=prompt.style.opacity=1-fade
   intro.style.translate='0 '+(-32*fade)+'px'
   sketch.style.opacity=.76*(1-ease((p-.37)/.23))
   const mobile=narrow.matches
   const dx=mobile?0:42*(1-opening),dy=mobile?39*(1-opening):0
   for(const layer of [image,sketch]){
     layer.style.left=dx+'%';layer.style.top=dy+'%'
     layer.style.width=100-dx+'%';layer.style.height=100-dy+'%'
   }
   const cx=mobile?50:71,cy=mobile?70:51
   const rx=(mobile?30:19)+115*opening,ry=(mobile?23:36)+142*opening
   const roof=[[-1,-.28],[0,-1],[.59,-.58],[.59,-.8],[.79,-.8],[.79,-.43],[1,-.28],[1,1],[-1,1]]
   photo.style.clipPath=opening===1?'none':'polygon('+roof.map(([x,y])=>(cx+x*rx)+'% '+(cy+y*ry)+'%').join(',')+')'
   photo.style.left=goal.x*settle+'px'
   photo.style.top=goal.y*settle+'px'
   photo.style.width=width+(goal.w-width)*settle+'px'
   photo.style.height=height+(goal.h-height)*settle+'px'
   first.style.opacity=done?1:0
   portfolio.style.opacity=done?1:ease((settle-.04)/.76)
   cards.slice(1,5).forEach((card,i)=>{
     card.style.translate=done?'none':(1-settle)*(i+1)*28+'px '+(1-settle)*70+'px'
   })
 }
 function update(){if(!requested){requested=true;requestAnimationFrame(draw)}}
 addEventListener('scroll',update,{passive:true})
 addEventListener('resize',measure)
 addEventListener('pageshow',measure)
 reduce.addEventListener('change',measure)
 document.fonts.ready.then(measure)
 measure()
})()
