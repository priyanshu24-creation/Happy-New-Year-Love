import {useEffect, useRef, useState} from 'react'
import {createRoot} from 'react-dom/client'
import defaults from '../content.json'

const pages={
  seal:['A sealed love letter',[['Open envelope','yes']]],
  yes:['Please accept the gift',[['Yes','gifts',18,74,30,26],['No','no',51,74,29,26]]],
  no:['Why did you click no?',[['Try again','yes']]],
  gifts:['Gift for you! Click any gift to open',[]], year:['Happy New Year',[]],
  letter:['Dear Love, Happy New Year',[]], award:['Best girlfriend award',[]],
  coupons:['Love coupons',[]], end:['Another year, same us',[]]
}
const art=k=>'/'+k+(['yes','no'].includes(k)?'.webp':'.png')

function ArrowButton({label,onClick}){return <button className="next-button" type="button" onClick={onClick}>{label}<span aria-hidden="true">→</span></button>}

function HeartPhoto({src}){
  return <svg className="heart-photo" viewBox="0 0 200 180" role="img" aria-label="A happy couple">
    <defs><clipPath id="new-year-heart"><path d="M100 171C90 160 13 111 13 53C13 23 48 9 70 31L100 61L130 31C152 9 187 23 187 53C187 111 110 160 100 171Z"/></clipPath></defs>
    <image href={src} x="0" y="0" width="200" height="180" preserveAspectRatio="xMidYMid slice" clipPath="url(#new-year-heart)"/>
    <path className="heart-border" d="M100 171C90 160 13 111 13 53C13 23 48 9 70 31L100 61L130 31C152 9 187 23 187 53C187 111 110 160 100 171Z"/>
  </svg>
}

function Calendar({year,monthName,photo}){
  const month=new Date(`${monthName} 1, ${year} UTC`).getUTCMonth()
  const start=new Date(Date.UTC(year,month,1)).getUTCDay()
  const total=new Date(Date.UTC(year,month+1,0)).getUTCDate()
  const cells=Array.from({length:Math.ceil((start+total)/7)*7},(_,i)=>i<start||i>=start+total?null:i-start+1)
  return <div className="calendar-wrap"><div className="calendar-paper"><div className="calendar-top"><span>♡</span><strong>{monthName} {year}</strong><span className="calendar-flourish">✦</span></div><div className="weekday-row">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(day=><span key={day}>{day}</span>)}</div><div className="date-grid">{cells.map((day,i)=><span className={day===1?'first-day':''} key={`${year}-${month}-${i}`}>{day}</span>)}</div></div><img className="calendar-photo" src={photo} alt="A sweet illustrated couple" loading="eager" decoding="async"/></div>
}

function OpenLetterIcon(){return <svg className="open-letter-icon" viewBox="0 0 48 36" aria-hidden="true"><path d="M4 6h40v25H4z" fill="none" stroke="currentColor" strokeWidth="3"/><path d="m5 8 19 15L43 8" fill="none" stroke="currentColor" strokeWidth="3"/><path d="m5 30 13-12M43 30 30 18" fill="none" stroke="currentColor" strokeWidth="3"/></svg>}
function YearPage({content,onNext,onBack}){return <div className="page-art year-art"><div className="year-gold-frame" aria-hidden="true"><span>❧</span><i>❧</i><b>❧</b><em>❧</em></div><button className="year-back" type="button" onClick={onBack} aria-label="Back to gifts">←</button><div className="year-music" aria-hidden="true">♫</div><div className="year-intro"><h1>{content.heading}</h1><div className="year-number"><span>✦</span>{content.year}<span>✦</span></div></div><div className="year-portrait"><HeartPhoto src={content.heroImage}/></div><Calendar year={content.year} monthName={content.month} photo={content.calendarImage}/><button className="gift-cta" type="button" onClick={onNext}><OpenLetterIcon/>{content.openLabel}<span aria-hidden="true">→</span></button></div>}

function Medal(){return <svg className="medal" viewBox="0 0 100 120" aria-label="Gold medal"><path d="M28 69L18 111L50 94L82 111L72 69" fill="#ce5b70" stroke="#8e3048" strokeWidth="3"/><circle cx="50" cy="48" r="31" fill="#f0b44b" stroke="#a54a4d" strokeWidth="5"/><circle cx="50" cy="48" r="20" fill="#ffe66e" stroke="#bc772b" strokeWidth="3"/><path d="m50 34 4 9 10 1-8 7 3 10-9-5-9 5 3-10-8-7 10-1z" fill="#e09b33"/></svg>}
function AwardPage({content,recipient,onNext}){const nameSize=Math.min(5.2,130/Math.max(1,recipient.length));return <div className="page-art award-art"><div className="certificate"><div className="certificate-border" aria-hidden="true"><span>✦</span><i>✦</i><b>✦</b><em>✦</em></div><div className="certificate-content"><div className="certificate-kicker">✦ &nbsp; WITH LOVE &nbsp; ✦</div><h1>{content.heading}</h1><div className="certificate-rule" aria-hidden="true"><span/><i/></div><p className="certificate-intro">{content.intro}</p><div className="recipient-name" style={{fontSize:`clamp(13px,${nameSize}cqw,54px)`}} aria-label={`Award recipient: ${recipient}`}>{recipient}</div><p className="award-copy">{content.message}</p><Medal/><p className="certificate-signature">{content.signature||'With love, always'}</p></div></div><ArrowButton label={content.nextLabel} onClick={onNext}/></div>}

function Camera(){return <svg className="camera" viewBox="0 0 120 80" aria-hidden="true"><path d="M12 25h25l8-12h30l8 12h25v43H12z" fill="#d9d4c8" stroke="#602f28" strokeWidth="4"/><circle cx="60" cy="47" r="19" fill="#55413b" stroke="#eee3ca" strokeWidth="5"/><circle cx="60" cy="47" r="9" fill="#8bb0af"/><circle cx="95" cy="34" r="4" fill="#602f28"/></svg>}
function Vinyl(){return <div className="vinyl" aria-hidden="true"><span/><i/></div>}
function AnniversaryPage({content,onNext}){return <div className="page-art anniversary-art"><div className="star-sparkle" aria-hidden="true">✦　✧　✦</div><h1>{content.heading}</h1><div className="anniversary-ribbon" aria-hidden="true"><span/><i/></div><div className="anniversary-photo-frame"><img src={content.image} alt="Us together" loading="eager" decoding="async"/></div><p className="anniversary-copy"><strong>{content.year}</strong> {content.message}</p><Camera/><Vinyl/><ArrowButton label={content.nextLabel} onClick={onNext}/></div>}

function Envelope(){return <div className="envelope" aria-hidden="true"><div className="envelope-flap"/><div className="envelope-seal">♥</div></div>}
function GiftIcon(){return <svg className="gift-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M7 20h34v23H7zM4 13h40v8H4zM24 13v30M24 13c-7 0-12-2-12-6 0-3 3-4 5-3 4 1 7 6 7 9Zm0 0c7 0 12-2 12-6 0-3-3-4-5-3-4 1-7 6-7 9Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/></svg>}
function LetterPage({content,letter,onNext,onBack,onReset}){return <div className="page-art letter-art"><div className="letter-topbar"><button type="button" onClick={onBack} aria-label="Back">←</button><div className="letter-date" aria-label="January 1, 2027"><span>01</span><i>•</i><span>01</span><i>•</i><span>2027</span></div><button type="button" onClick={onReset} aria-label="Start over">↻</button></div><div className="polaroid-stack">{content.images.map((src,i)=><figure className={`polaroid polaroid-${i+1}`} key={src}><img src={src} alt="A couple together" loading="eager" decoding="async"/></figure>)}</div><Envelope/><article className="letter-card"><div className="letter-wax-seal" aria-hidden="true">♡</div><h1>{content.heading}</h1><p>{letter}</p></article><div className="letter-ribbon" aria-hidden="true"><span/><i/></div><button className="next-button letter-gift-button" type="button" onClick={onNext}><GiftIcon/>{content.nextLabel}<span aria-hidden="true">→</span></button></div>}

function GiftBox({number,label,onClick}){return <button type="button" className="gift-box" onClick={onClick} aria-label={`Gift ${number}: ${label}`}><span className="gift-number" aria-hidden="true">{number}</span><span className="gift-lid"/><span className="gift-body"/><span className="gift-bow"/></button>}
function GiftsPage({onSelect}){return <div className="page-art gifts-art"><h1>Gifts For You!</h1><p>Choose a little surprise</p><div className="gift-row"><GiftBox number="1" label="Open New Year letter" onClick={()=>onSelect('year')}/><GiftBox number="2" label="Open girlfriend award" onClick={()=>onSelect('award')}/><GiftBox number="3" label="Open love coupons" onClick={()=>onSelect('coupons')}/></div></div>}
function DateNightNote({experience}){return <article className="date-night-note" lang="bn"><div className="date-night-mark">☾</div>{experience.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}<p className="date-night-closing"><strong>{experience.closing}</strong></p><p className="date-night-question">{experience.question}</p></article>}
function CouponExperience({experience,onClose}){return <div className="coupon-stage" role="dialog" aria-modal="true" aria-label={experience.label} onClick={event=>{if(event.target===event.currentTarget)onClose()}}><div className={`experience-card experience-${experience.type}`}><button className="experience-close" type="button" onClick={onClose} aria-label="Close coupon message">×</button><div className="experience-glow" aria-hidden="true"/><p className="experience-eyebrow">{experience.eyebrow}</p>{experience.type==='date-night'?<DateNightNote experience={experience}/>:<><div className="gif-frame"><img src={experience.image} alt={experience.label} className="experience-gif"/></div><p className="experience-caption">{experience.caption}</p></>}</div></div>}
function ArtworkPage({page,title,links,onSelect}){return <div className={`artwork-page artwork-${page}`}><div className="artwork-frame"><img draggable="false" alt={title} src={art(page)} />{links.map(([label,to,x=0,y=0,w=100,h=100])=><button key={label} aria-label={label} onClick={()=>onSelect(to)} className="absolute rounded-xl" style={{left:`${x}%`,top:`${y}%`,width:`${w}%`,height:`${h}%`}}/>)}</div></div>}
function FloatingHearts(){return <div className="floating-hearts" aria-hidden="true"><span>♡</span><span>♥</span><span>♡</span><span>✦</span></div>}
function MobileGif({src,alt,className=''}){return <div className={`mobile-gif-frame ${className}`}><img src={src} alt={alt} draggable="false"/></div>}
function MobileIntroPage({onNext}){return <div className="mobile-artwork mobile-intro"><FloatingHearts/><p className="mobile-kicker">Sealed with love</p><h1>A Little Surprise<br/>For You</h1><div className="intro-envelope"><img src="/seal.png" alt="A sealed envelope with a wax seal"/><button className="rose-seal-hit" type="button" aria-label="Open the sealed letter" onClick={onNext}/></div><p className="tap-hint">Tap the rose seal</p></div>}
function MobileYesPage({onSelect}){return <div className="mobile-artwork mobile-yes"><FloatingHearts/><p className="mobile-kicker">One tiny question</p><h1>Please Accept<br/>The Gift</h1><MobileGif src="/i-love-you.gif" alt="A cute bear holding an I love you heart" className="love-gif"/><div className="choice-row"><button className="choice-button choice-yes" type="button" onClick={()=>onSelect('gifts')}>Yes <span aria-hidden="true">♥</span></button><button className="choice-button choice-no" type="button" onClick={()=>onSelect('no')}>No <span aria-hidden="true">♡</span></button></div></div>}
function MobileNoPage({onSelect}){const [heartBroken,setHeartBroken]=useState(false);return <div className="mobile-artwork mobile-no"><FloatingHearts/>{heartBroken?<><p className="mobile-kicker">You broke my heart</p><h1>That really hurt...</h1><MobileGif src="/bubu-cry.gif" alt="A sad crying bear" className="cry-gif"/><button className="mobile-primary-button try-again-button" type="button" onClick={()=>setHeartBroken(false)}>Try again <span aria-hidden="true">↻</span></button></>:<><p className="mobile-kicker">Oh no, love</p><h1>Why did you<br/>click No?</h1><MobileGif src="/milk-rage.gif" alt="An angry milk and mocha bear" className="rage-gif"/><div className="choice-row"><button className="choice-button choice-yes" type="button" onClick={()=>onSelect('gifts')}>Yes <span aria-hidden="true">♥</span></button><button className="choice-button choice-no" type="button" onClick={()=>setHeartBroken(true)}>No <span aria-hidden="true">♡</span></button></div></>}</div>}
function MobileArtworkPage({page,onSelect}){if(page==='seal')return <MobileIntroPage onNext={()=>onSelect('yes')}/>;if(page==='yes')return <MobileYesPage onSelect={onSelect}/>;return <MobileNoPage onSelect={onSelect}/>}
function Fireworks({content,onClose}){
  const canvasRef=useRef(null),closeRef=useRef(null)
  useEffect(()=>{
    const canvas=canvasRef.current,ctx=canvas.getContext('2d'),reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width=0,height=0,dpr=1,frameId=0,alive=true,last=0,nextLaunch=0
    const rockets=[],particles=[],embers=[],palette=['#ffd166','#ff8fa3','#8be9fd','#d9b3ff','#fff4c2','#ff9f68']
    const stars=Array.from({length:110},()=>({x:Math.random(),y:Math.random()*.66,size:Math.random()*1.6+.25,alpha:Math.random()*.65+.2,phase:Math.random()*Math.PI*2}))
    const random=(min,max)=>min+Math.random()*(max-min)
    const resize=()=>{const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
    const launch=(x=random(.12,.88),targetY=random(.18,.48))=>{const startX=width*x;rockets.push({x:startX,y:height+12,targetX:startX+random(-width*.12,width*.12),targetY:height*targetY,vy:-random(height*.013,height*.019),color:palette[Math.floor(Math.random()*palette.length)],trail:[]})}
    const explode=rocket=>{
      const count=Math.floor(random(72,112)),shape=Math.random(),baseAngle=random(0,Math.PI*2)
      for(let i=0;i<count;i++){
        const angle=shape<.28?(i/count)*Math.PI*2+baseAngle:random(0,Math.PI*2),speed=shape<.28?random(1.7,3.8):random(1.1,4.7),ring=shape<.28
        particles.push({x:rocket.x,y:rocket.y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed*(ring?.82:1),life:0,maxLife:random(52,92),gravity:random(.018,.035),drag:random(.982,.993),size:random(.65,1.7),color:rocket.color,history:[]})
      }
      for(let i=0;i<18;i++)embers.push({x:rocket.x,y:rocket.y,vx:random(-1.8,1.8),vy:random(-2.2,.2),life:0,maxLife:random(24,48),color:rocket.color,size:random(.7,1.4)})
    }
    const drawBackdrop=time=>{
      const sky=ctx.createLinearGradient(0,0,0,height);sky.addColorStop(0,'#030716');sky.addColorStop(.48,'#091536');sky.addColorStop(.82,'#17254a');sky.addColorStop(1,'#050812');ctx.fillStyle=sky;ctx.fillRect(0,0,width,height)
      const moonX=width*.82,moonY=height*.15,moonGlow=ctx.createRadialGradient(moonX,moonY,0,moonX,moonY,width*.16);moonGlow.addColorStop(0,'#fff7d955');moonGlow.addColorStop(.35,'#b8d9ff18');moonGlow.addColorStop(1,'transparent');ctx.fillStyle=moonGlow;ctx.fillRect(0,0,width,height);ctx.fillStyle='#fff5d6';ctx.beginPath();ctx.arc(moonX,moonY,Math.max(7,width*.012),0,Math.PI*2);ctx.fill()
      for(const star of stars){const twinkle=star.alpha*(.7+.3*Math.sin(time*.001+star.phase));ctx.fillStyle=`rgba(255,245,221,${twinkle})`;ctx.beginPath();ctx.arc(star.x*width,star.y*height,star.size,0,Math.PI*2);ctx.fill()}
      const haze=ctx.createLinearGradient(0,height*.62,0,height);haze.addColorStop(0,'transparent');haze.addColorStop(1,'#071126cc');ctx.fillStyle=haze;ctx.fillRect(0,height*.58,width,height*.42)
      ctx.fillStyle='#02050e';ctx.beginPath();ctx.moveTo(0,height*.9);ctx.lineTo(width*.08,height*.86);ctx.lineTo(width*.18,height*.89);ctx.lineTo(width*.28,height*.84);ctx.lineTo(width*.39,height*.9);ctx.lineTo(width*.52,height*.87);ctx.lineTo(width*.66,height*.91);ctx.lineTo(width*.79,height*.85);ctx.lineTo(width*.9,height*.89);ctx.lineTo(width,height*.86);ctx.lineTo(width,height);ctx.lineTo(0,height);ctx.fill()
      const reflection=ctx.createLinearGradient(0,height*.9,0,height);reflection.addColorStop(0,'#223d6750');reflection.addColorStop(1,'transparent');ctx.fillStyle=reflection;ctx.fillRect(0,height*.89,width,height*.11)
    }
    const draw=now=>{
      drawBackdrop(now);ctx.globalCompositeOperation='lighter'
      for(let i=rockets.length-1;i>=0;i--){const rocket=rockets[i];rocket.trail.push({x:rocket.x,y:rocket.y});if(rocket.trail.length>10)rocket.trail.shift();rocket.x+=(rocket.targetX-rocket.x)*.018;rocket.y+=rocket.vy;rocket.vy*=.998;ctx.strokeStyle=rocket.color+'88';ctx.lineWidth=1.5;ctx.beginPath();rocket.trail.forEach((point,index)=>index?ctx.lineTo(point.x,point.y):ctx.moveTo(point.x,point.y));ctx.stroke();const glow=ctx.createRadialGradient(rocket.x,rocket.y,0,rocket.x,rocket.y,16);glow.addColorStop(0,rocket.color+'ff');glow.addColorStop(1,rocket.color+'00');ctx.fillStyle=glow;ctx.beginPath();ctx.arc(rocket.x,rocket.y,16,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fffbe5';ctx.beginPath();ctx.arc(rocket.x,rocket.y,2,0,Math.PI*2);ctx.fill();if(rocket.y<=rocket.targetY){explode(rocket);rockets.splice(i,1)}}
      for(let i=particles.length-1;i>=0;i--){const particle=particles[i];particle.history.push({x:particle.x,y:particle.y});if(particle.history.length>7)particle.history.shift();particle.x+=particle.vx;particle.y+=particle.vy;particle.vx*=particle.drag;particle.vy=particle.vy*particle.drag+particle.gravity;particle.life++;const fade=1-particle.life/particle.maxLife;ctx.lineWidth=Math.max(.35,particle.size*fade);ctx.strokeStyle=particle.color+Math.floor(Math.max(0,fade)*150).toString(16).padStart(2,'0');ctx.beginPath();particle.history.forEach((point,index)=>index?ctx.lineTo(point.x,point.y):ctx.moveTo(point.x,point.y));ctx.stroke();const spark=ctx.createRadialGradient(particle.x,particle.y,0,particle.x,particle.y,particle.size*5);spark.addColorStop(0,particle.color+Math.floor(Math.max(0,fade)*240).toString(16).padStart(2,'0'));spark.addColorStop(1,particle.color+'00');ctx.fillStyle=spark;ctx.beginPath();ctx.arc(particle.x,particle.y,particle.size*5,0,Math.PI*2);ctx.fill();if(particle.life>=particle.maxLife)particles.splice(i,1)}
      for(let i=embers.length-1;i>=0;i--){const ember=embers[i];ember.x+=ember.vx;ember.y+=ember.vy;ember.vy+=.04;ember.life++;const fade=1-ember.life/ember.maxLife;ctx.fillStyle=ember.color+Math.floor(Math.max(0,fade)*220).toString(16).padStart(2,'0');ctx.beginPath();ctx.arc(ember.x,ember.y,ember.size,0,Math.PI*2);ctx.fill();if(ember.life>=ember.maxLife)embers.splice(i,1)}
      ctx.globalCompositeOperation='source-over'
    }
    resize();window.addEventListener('resize',resize);closeRef.current?.focus({preventScroll:true});launch(.28,.38);launch(.72,.3);launch(.5,.2)
    if(reduced){draw(0);return()=>{alive=false;window.removeEventListener('resize',resize)}}
    const animate=now=>{if(!alive)return;const delta=Math.min(40,now-last||16);last=now;if(now>nextLaunch){launch(random(.12,.88),random(.16,.5));if(Math.random()>.65)setTimeout(()=>launch(random(.18,.82),random(.2,.43)),random(140,360));nextLaunch=now+random(700,1250)}draw(now);frameId=requestAnimationFrame(animate)}
    frameId=requestAnimationFrame(animate)
    return()=>{alive=false;cancelAnimationFrame(frameId);window.removeEventListener('resize',resize)}
  },[])
  return <div className="fireworks-stage" role="dialog" aria-modal="true" aria-label={content.title} onClick={event=>{if(event.target===event.currentTarget)onClose()}}><canvas ref={canvasRef} className="fireworks-canvas" aria-label="A night sky filled with fireworks"/><div className="fireworks-vignette" aria-hidden="true"/><div className="fireworks-copy"><span>✦ &nbsp; ✧ &nbsp; ✦</span><h2>{content.title}</h2><p>{content.subtitle}</p></div><button ref={closeRef} type="button" className="fireworks-close" onClick={onClose}>{content.closeLabel}<span aria-hidden="true">×</span></button><div className="fireworks-signature" aria-hidden="true">with love ♡</div></div>
}

function CouponsPage({coupons,experiences,ticket,setTicket,onNext,onFireworks,fireworksOpen,fireworksContent}){const active=ticket===null?null:(experiences?.[ticket]||{label:coupons[ticket],type:'wish',image:'/coupons/wish.gif',eyebrow:'A little something for you',caption:'Always yours.'});return <div className="page-art coupons-art"><h1>Love coupons</h1><p>Use them freely… I never run out when it comes to you</p><div className="tickets">{coupons.map((coupon,i)=><button type="button" key={coupon} aria-pressed={ticket===i} onClick={()=>setTicket(ticket===i?null:i)}>{ticket===i?'♥  ':''}{coupon}</button>)}</div><button className="fireworks-trigger" type="button" onClick={onFireworks}><span aria-hidden="true">✦</span>{fireworksContent.buttonLabel}<span aria-hidden="true">✦</span></button><ArrowButton label="Back to gifts" onClick={onNext}/>{active&&<CouponExperience experience={active} onClose={()=>setTicket(null)}/>} {fireworksOpen&&<Fireworks content={fireworksContent} onClose={onFireworks}/>}</div>}

function App(){
  const [history,setHistory]=useState({stack:['seal'],pos:0}),[gift]=useState(defaults),[ticket,setTicket]=useState(null),[fireworksOpen,setFireworksOpen]=useState(false)
  const screen=useRef(null),{stack,pos}=history,key=stack[pos],[title]=pages[key]
  const turn=target=>{setTicket(null);setFireworksOpen(false);setHistory(h=>target==='reset'?{stack:['seal'],pos:0}:typeof target==='number'?{...h,pos:Math.max(0,Math.min(h.stack.length-1,h.pos+target))}:{stack:[...h.stack.slice(0,h.pos+1),target],pos:h.pos+1})}
  useEffect(()=>{screen.current?.focus({preventScroll:true})},[key])
  const renderPage=()=>{
    if(key==='year')return <YearPage content={gift.newYear} onNext={()=>turn('letter')} onBack={()=>turn(-1)}/>
    if(key==='award')return <AwardPage content={gift.award} recipient={gift.recipient} onNext={()=>turn('gifts')}/>
    if(key==='end')return <AnniversaryPage content={gift.anniversary} onNext={()=>turn('gifts')}/>
    if(key==='letter')return <LetterPage content={gift.dearLove} letter={gift.letter} onNext={()=>turn('gifts')} onBack={()=>turn(-1)} onReset={()=>turn('reset')}/>
    if(key==='gifts')return <GiftsPage onSelect={turn}/>
    if(key==='coupons')return <CouponsPage coupons={gift.coupons} experiences={gift.couponExperiences} ticket={ticket} setTicket={setTicket} onNext={()=>turn('gifts')} fireworksOpen={fireworksOpen} fireworksContent={gift.fireworks||defaults.fireworks} onFireworks={()=>{setTicket(null);setFireworksOpen(open=>!open)}}/>
    return <><div className="desktop-artwork"><ArtworkPage page={key} title={title} links={pages[key][1]} onSelect={turn}/></div><MobileArtworkPage page={key} onSelect={turn}/></>
  }
  return <main className="relative mx-auto" onKeyDown={e=>{if(e.key==='Escape')fireworksOpen?setFireworksOpen(false):ticket!==null?setTicket(null):turn(-1)}}><nav className="absolute flex" aria-label="Navigation"><button aria-label="Back" title="Back" disabled={!pos} onClick={()=>turn(-1)}><span aria-hidden="true">←</span></button><button aria-label="Forward" title="Forward" disabled={pos===stack.length-1} onClick={()=>turn(1)}><span aria-hidden="true">→</span></button><button aria-label="Start over" title="Start over" onClick={()=>turn('reset')}><span aria-hidden="true">↻</span></button></nav><section ref={screen} tabIndex={-1} aria-label={title} aria-live="polite" className={`absolute outline-none ${key}`}><div key={key} className="scene absolute inset-0">{renderPage()}</div></section></main>
}

createRoot(document.getElementById('root')).render(<App/>)
