import { NextResponse } from 'next/server';
import { Resend } from 'resend';
export const runtime='nodejs';
const validEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Best-effort per-instance throttle, not a distributed production anti-abuse control.
const hits=new Map<string,{count:number;until:number}>();
export async function POST(req:Request){
  const len=Number(req.headers.get('content-length')||0);
  if(len>12000)return NextResponse.json({error:'Message too large.'},{status:413});
  const ip=(req.headers.get('x-forwarded-for')||'unknown').split(',')[0].trim();
  const now=Date.now(); for(const [key,v] of hits)if(v.until<now)hits.delete(key);
  const old=hits.get(ip);if(old&&old.count>=5)return NextResponse.json({error:'Please try again in a few minutes.'},{status:429});
  let raw: unknown;try{const text=await req.text();if(text.length>12000)return NextResponse.json({error:'Message too large.'},{status:413});raw=JSON.parse(text)}catch{return NextResponse.json({error:'Invalid request.'},{status:400})}
  if(!raw||typeof raw!=='object')return NextResponse.json({error:'Invalid request.'},{status:400});
  const input=raw as Record<string,unknown>;const field=(key:string)=>typeof input[key]==='string'?(input[key] as string).trim():'';
  const name=field('name'),email=field('email'),phone=field('phone'),message=field('message');
  if(field('website'))return NextResponse.json({ok:true});
  if(!name||name.length>100||email.length>254||!validEmail.test(email)||phone.length>40||message.length<10||message.length>3000)return NextResponse.json({error:'Check your name, email and message (10–3000 characters).'},{status:400});
  const {RESEND_API_KEY,CONTACT_FROM,CONTACT_TO}=process.env;
  if(!RESEND_API_KEY||!CONTACT_FROM||!CONTACT_TO)return NextResponse.json({error:'Email delivery is not configured yet. Please use the email link instead.'},{status:503});
  hits.set(ip,{count:(old?.count||0)+1,until:old?.until||now+600000});
  try{const result=await new Resend(RESEND_API_KEY).emails.send({from:CONTACT_FROM,to:CONTACT_TO,replyTo:email,subject:'New portfolio enquiry',text:`Name: ${name}\nEmail: ${email}\nPhone: ${phone||'Not supplied'}\n\n${message}`});if(result.error)throw new Error('Delivery failed');return NextResponse.json({ok:true})}catch{return NextResponse.json({error:'Unable to deliver your message. Please try again or email directly.'},{status:502})}
}
