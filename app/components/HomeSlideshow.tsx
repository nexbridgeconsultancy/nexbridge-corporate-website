"use client";
import {useEffect,useState} from "react";
import {Pause,Play} from "lucide-react";
const slides=["nb-slide-singapore","nb-slide-office","nb-slide-architecture"];
export default function HomeSlideshow(){
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false);
 useEffect(()=>{const preference=window.matchMedia("(prefers-reduced-motion: reduce)");let timer:number|undefined;const sync=()=>{if(timer!==undefined)window.clearInterval(timer);timer=undefined;if(!paused&&!preference.matches&&!document.hidden)timer=window.setInterval(()=>setActive(i=>(i+1)%slides.length),6500)};sync();preference.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);return()=>{if(timer!==undefined)window.clearInterval(timer);preference.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync)}},[paused]);
 return <><div className="v5-slideshow" aria-hidden="true">{slides.map((x,i)=><div key={x} className={"v5-slide "+x+(i===active?" is-active":"")}/>)}<div className="v5-overlay"/></div><button type="button" className="v5-slide-control" aria-label={paused?"Resume slideshow":"Pause slideshow"} onClick={()=>setPaused(p=>!p)}>{paused?<Play size={15}/>:<Pause size={15}/>}<span>{paused?"Resume":"Pause"}</span></button></>
}
