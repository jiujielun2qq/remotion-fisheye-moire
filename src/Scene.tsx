import React from 'react'
import {Screen,smooth,Paint} from './Lens'
const draw:Paint=(c,f)=>{
 c.fillStyle='#020202';c.fillRect(0,0,1080,1102)
 const t=smooth(f,4,36)
 c.translate(540+167*t,551-38*t);c.rotate(.072*t);c.transform(1,.02*t,.31*t,1,0,0);c.translate(-540,-551)
 c.fillStyle='#111';c.fillRect(-300,-300,1600,565)
 function text(s:string,x:number,y:number,size:number,color='#ddd'){
  c.fillStyle=color;c.font=size+'px "Microsoft YaHei","Noto Sans CJK SC",sans-serif';c.fillText(s,x,y)
 }
 c.textAlign='center'
 c.fillStyle='#717681';c.beginPath();c.ellipse(540,105,88,69,0,0,7);c.fill()
 c.fillStyle='#ddd';c.beginPath();c.arc(540,84,27,0,7);c.fill();c.beginPath();c.ellipse(540,143,50,23,0,0,7);c.fill()
 text('1068••••70779  ›',540,224,32);text('信息 · 短信',540,341,36,'#aaa');text('前天 21:07',540,388,36,'#aaa')
 text('‹  52',64,97,43,'#1383ed');text('▴  ▰  34',942,90,33)
 c.fillStyle='#242426';c.beginPath();c.roundRect(-290,451,1353,372,54);c.fill()
 c.textAlign='left'
 const rows=['【浙江大学】欢迎您在2026年09月04','日至2026年09月04日访问紫金港校区。','支付宝“浙大通”小程序通行码或本人','身份证进入校园。']
 c.save();c.scale(.91,1)
 for(let i=0;i<4;i++){
  const x=-140,y=526+i*82
  if(i===2){
   c.font='67px "Microsoft YaHei","Noto Sans CJK SC",sans-serif'
   const l=x+c.measureText('支付宝“').width
   c.fillStyle='#caa51e';c.fillRect(l,y-65, c.measureText('浙大').width*smooth(f,27,44),83)
  }
  text(rows[i],x,y,67)
 }
 c.restore()
}
export const Scene=()=> <Screen w={1080} h={1102} paint={draw} strength={.244} texture={.079} shade={.22}/>

