import React, { useState, useEffect, useRef, useCallback } from "react";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const LOGO_DATA = "data:image/png;base64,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4tPo9481kZrTeXEuUixQw13HZWX2izTyjZQI5tgC9ro+pB5GktO3UEg9dlIl+j5/RsW/vNiQ4O5avUGTX8ZYxtpr3xzV5uvI9h2Ja7s9h7h/mD5dlHNdawm09moqDJsBVjdjpbz5crdNcSckgb4cZAPvdd/P5Lb6N0/DpnDDHRSiV75pJ5nNZ4bHSPO55W7nkaOgA3OwHmdytfqbB5a1qetmsbDgrbI8fJTdBlI5HNBMok5hyA79tiOii0OhZL5d4l0ufBbeTvk8/lnR6aZisfWitZtj5DHkHyN9nAr+KWkNG5d5LIxOpIJ9MXM3ko46zMfLZiu+FJ4se8BIcY3bDnB26dN/LuFpbfDulkMDpvAZeWPIUMVFNHOJGFr5fEhMbTHt/VlpPTr0ACy5tKXbmjMdpe9bqsqwTxstupRmAz1oySwNDdhG55EfNt06P27qRNYcopJ+/ctXV3M/TWesZTScmUt0W0cjXbLHdqPfv4E0YJLCfyO/oVrdN65izlTTViCoYn5Z8kNqCU7SVJY6xmLSPPfpsfNrgfNZeN0vLi7uZ9lyFierlqo8QW55JpRZDDH4nMf3TH4YI9Yx6rAx+hG0cvpbLRWwyxiaQq3mRj6u3yVnQxybeT27kA/dOx7BU2wvq/sVfUO82p9QRnNZJmJoWcRibs1eZkViQXDHEGl7w0t5HkNJPLuCQOh3UwryxWII7EMokjkYJGPHZzSNwfyUMfpzU73ZvGR5LF1sTlr09iWxHHI622OUAPjYDtGDsC3m67b77bqZVoYq1eKvCwRxRMEcbB2YwDYD8goOX0eK4bb/AIMlXL3PVERa4khERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQD8EREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREB//9k=";

const DRESS_TYPES = ["Saree","Gown","Blouse","Lehenga","Salwar Kameez","Kurti","Anarkali","Churidar","Pavadai","Other"];
const PRODUCT_CATEGORIES = [...DRESS_TYPES,"Fabric","Accessories","Dupatta","Inner Wear"];
const MEASURE_FIELDS = [["Shoulder","shoulder"],["Bust","bust"],["Waist","waist"],["Hip","hip"],["Sleeve","sleeve"],["Blouse Length","blouseLen"],["Neck","neck"],["Armhole","armhole"]];
// FEATURE 7: Unified WhatsApp & SMS notification template
const MSG_TEMPLATES = [
  {label:"Order Confirmation",text:"━━━━━━━━━━━━━━━━━━━━━\n🧵 KAARIGAI DESIGNS 🧵\n━━━━━━━━━━━━━━━━━━━━━\nRef: [ORDER_ID]\nName: [NAME]\nPhone: [PHONE]\nDress: [DRESS]\nOrder Date: [ORDER_DATE]\nDelivery: [DELIVERY]\nStatus: [STATUS]\n━━━━━━━━━━━━━━━━━━━━━\nTotal: [TOTAL]\nPaid: [PAID]\nBalance: [BALANCE]\n━━━━━━━━━━━━━━━━━━━━━\nInstagram:\nhttps://www.instagram.com/kaarigai_pennea_"},
  {label:"Festival Offer",text:"🎊 Happy [Festival]! Celebrate with Kaarigai Designs — Where Style Meets Craftsmanship — enjoy [X]% off on all [Product]. Limited time offer. Visit us today!\n\n📸 @kaarigai_pennea_\nhttps://www.instagram.com/kaarigai_pennea_"},
  {label:"New Collection",text:"✨ New [Collection] just arrived! Exclusive handpicked pieces for you. Limited stock. Call us to book your favourite!\n\n📸 @kaarigai_pennea_\nhttps://www.instagram.com/kaarigai_pennea_"},
  {label:"Birthday",text:"🎂 Happy Birthday [Name]! You deserve to look fabulous. Enjoy [X]% off your next visit to Kaarigai Designs. Valid this month only!\n\n📸 @kaarigai_pennea_\nhttps://www.instagram.com/kaarigai_pennea_"},
  {label:"Order Ready",text:"━━━━━━━━━━━━━━━━━━━━━\n🧵 KAARIGAI DESIGNS 🧵\n━━━━━━━━━━━━━━━━━━━━━\n📦 Your order [ORDER_ID] is READY!\nDear [NAME], your [DRESS] is ready for pickup/delivery.\n\nInstagram:\nhttps://www.instagram.com/kaarigai_pennea_"},
  {label:"VIP Exclusive",text:"👑 Exclusive VIP preview! Our new collection drops tomorrow. As a valued VIP customer, you get first access. Contact us to schedule your private viewing.\n\n📸 @kaarigai_pennea_\nhttps://www.instagram.com/kaarigai_pennea_"},
  {label:"Payment Reminder",text:"━━━━━━━━━━━━━━━━━━━━━\n🧵 KAARIGAI DESIGNS 🧵\n━━━━━━━━━━━━━━━━━━━━━\nHi [NAME], a gentle reminder that ₹[BALANCE] is pending for order [ORDER_ID].\nPlease settle at your earliest convenience. 🙏\n\nhttps://www.instagram.com/kaarigai_pennea_"},
];
const C = {wine:"#9B2335",wineD:"#6E1422",wineL:"#C03048",gold:"#C8861A",goldL:"#E8A830",cream:"#FBF5E8",creamy:"#F5EBCF",ink:"#1C1007",inkL:"#3A2010",muted:"#9C7D5A",border:"#E2C98A",white:"#FFFDF4",green:"#1B6B3A",greenL:"#E3F5E8",red:"#B22222",redL:"#FAE8E8",amber:"#B8660A",amberL:"#FEF0D0",blue:"#1A4E7A",blueL:"#E0EEF8",purple:"#5C2D8A",purpleL:"#F0E8FF",wa:"#25D366",waL:"#E8FAF0"};

// ── RESPONSIVE HOOK ──────────────────────────────────────────────────────────
const useIsMobile = () => {
  const [mob, setMob] = useState(()=>window.innerWidth < 768);
  useEffect(()=>{
    const h = ()=>setMob(window.innerWidth < 768);
    window.addEventListener("resize",h);
    return ()=>window.removeEventListener("resize",h);
  },[]);
  return mob;
};
const useIsTablet = () => {
  const [tab, setTab] = useState(()=>window.innerWidth < 1024);
  useEffect(()=>{
    const h = ()=>setTab(window.innerWidth < 1024);
    window.addEventListener("resize",h);
    return ()=>window.removeEventListener("resize",h);
  },[]);
  return tab;
};

// ── SEED DATA (empty — all real data comes from Supabase) ────────────────────
const INIT_CUSTOMERS = [];
const INIT_ORDERS    = [];
const INIT_PRODUCTS  = [];
const INIT_STAFF     = [];
const INIT_CAMPAIGNS = [];
const INIT_INTEGRATIONS = {
  // "Me" — your personal WhatsApp number (wa.me direct link, always works)
  me:{phone:"",enabled:true},
  // WhatsApp Business API (Meta) - for bulk campaigns if you have it
  whatsapp:{phoneNumberId:"",accessToken:"",businessAccountId:"",enabled:false},
  sms:{provider:"msg91",apiKey:"",senderId:"KAARGD",enabled:false},
};
const INIT_ROLES = [
  {id:"R001",name:"Admin",permissions:{dashboard:"write",customers:"write",orders:"write",inventory:"write",staff:"write",marketing:"write",reports:"write",users:"write"}},
  {id:"R002",name:"Sales Staff",permissions:{dashboard:"read",customers:"write",orders:"write",inventory:"read",staff:"none",marketing:"read",reports:"read",users:"none"}},
  {id:"R003",name:"Tailor",permissions:{dashboard:"read",customers:"read",orders:"read",inventory:"read",staff:"none",marketing:"none",reports:"none",users:"none"}},
];
const INIT_USERS = [
  {id:"U001",name:"Kaveri Devi",username:"admin",email:"kaveri@kaarigai.com",password:"admin123",roleId:"R001",roleName:"Admin",status:"Active"},
];
const revenueData=[];
const catData=[];

// ── UTILS ────────────────────────────────────────────────────────────────────
const uid = p => p + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2,5).toUpperCase();
// FIX: Order number format changed to ORD-YYYY-MM-UNIQUENUMBER
const orderUid = () => { const n=new Date(); return `ORD-${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(Math.floor(Math.random()*9000)+1000)}`; };
const fmtMoney = n => "₹" + Number(n||0).toLocaleString("en-IN");
const stockStatus = p => p.stock===0?"Out of Stock":p.stock<=p.lowAt?"Low Stock":"In Stock";
const toDateStr = d => d.toISOString().split('T')[0];
const todayStr = toDateStr(new Date());
const tomorrowStr = (() => { const d = new Date(); d.setDate(d.getDate()+1); return toDateStr(d); })();

// ── GOOGLE SHEETS / LOCAL STORAGE CONFIG ────────────────────────────────────
// Set your Google Apps Script Web App URL here — or leave blank for local storage.
// You can also set it via the ⚙ Database Settings button in the app header.
let GS_SCRIPT_URL = localStorage.getItem("kd_gs_url") || "https://script.google.com/macros/s/AKfycbwxunDVQAsfv-URWMoy3Ul5PGvTpd23PyuiKZL-pbMMGoozFUhQkfDZM9D0gn2DhiVs/exec";

// ── SYNC STATUS MODULE ────────────────────────────────────────────────────────
let _syncStatus = GS_SCRIPT_URL ? "sheets" : "local";
const _syncListeners = new Set();
const onSyncChange = (fn) => { _syncListeners.add(fn); return () => _syncListeners.delete(fn); };
const setSyncStatus = (s) => { _syncStatus = s; _syncListeners.forEach(f => f(s)); };
const getSyncStatus = () => _syncStatus;

// ── STORAGE HOOK ──────────────────────────────────────────────────────────────
const useStorage = () => {
  // Google Sheets via Apps Script
  const sheetsGet = useCallback(async (key) => {
    const r = await fetch(GS_SCRIPT_URL + "?action=get&key=" + encodeURIComponent(key), { redirect: "follow" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const j = await r.json();
    if (j.status !== "ok") throw new Error(j.error || "no data");
    return j.value;
  }, []);

  const sheetsSet = useCallback(async (key, value) => {
    const r = await fetch(GS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ action: "set", key, value }),
      redirect: "follow",
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const j = await r.json();
    if (j.status !== "ok") throw new Error(j.error || "save failed");
  }, []);

  // Local machine (this browser)
  const localGet = useCallback(async (key) => {
    try { const v = localStorage.getItem("kd_" + key); return v ? JSON.parse(v) : null; }
    catch(e) { return null; }
  }, []);

  const localSet = useCallback(async (key, value) => {
    try { localStorage.setItem("kd_" + key, JSON.stringify(value)); }
    catch(e) {}
  }, []);

  const get = useCallback(async (key) => {
    if (GS_SCRIPT_URL) {
      setSyncStatus("syncing");
      try { const v = await sheetsGet(key); setSyncStatus("sheets"); return v; }
      catch(e) { console.warn("[CRM] Sheets GET failed, using local:", key, e.message); setSyncStatus("error"); return await localGet(key); }
    }
    setSyncStatus("local");
    return await localGet(key);
  }, [sheetsGet, localGet]);

  const set = useCallback(async (key, value) => {
    await localSet(key, value); // Always write local first (instant)
    if (GS_SCRIPT_URL) {
      setSyncStatus("syncing");
      try { await sheetsSet(key, value); setSyncStatus("sheets"); }
      catch(e) { console.warn("[CRM] Sheets SET failed:", key, e.message); setSyncStatus("error"); }
    }
  }, [sheetsSet, localSet]);

  return { get, set };
};

// ── PERMISSION HELPER ────────────────────────────────────────────────────────
const canAccess = (user, roles, module, level="read") => {
  if(!user || !user.roleId) return false;
  const role = roles.find(r => r.id === user.roleId);
  if(!role || !role.permissions) return false;
  const pval = role.permissions[module] || "none";
  if(pval === "none") return false;
  if(level === "read") return pval === "read" || pval === "write";
  if(level === "write") return pval === "write";
  return false;
};

// ── CSV EXPORT ───────────────────────────────────────────────────────────────
const exportCSV = (rows, filename) => {
  if(!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(','), ...rows.map(r => headers.map(h => `"${String(r[h]||'').replace(/"/g,'""')}"`).join(','))].join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename + '.csv';
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
};

// ── WHATSAPP META BUSINESS API (for those who have it) ──────────────────────
async function sendWhatsAppAPI(to, message, imageUrl, creds) {
  try {
    const phone = to.replace(/\D/g,"");
    const num = phone.length===10?`91${phone}`:phone;
    const body = imageUrl
      ? {messaging_product:"whatsapp",to:num,type:"image",image:{link:imageUrl,caption:message}}
      : {messaging_product:"whatsapp",to:num,type:"text",text:{body:message,preview_url:false}};
    const res = await fetch(`https://graph.facebook.com/v20.0/${creds.phoneNumberId}/messages`,{
      method:"POST",headers:{"Authorization":`Bearer ${creds.accessToken}`,"Content-Type":"application/json"},body:JSON.stringify(body)
    });
    const data = await res.json();
    if(data.messages?.[0]?.id) return {ok:true,msgId:data.messages[0].id};
    return {ok:false,error:data.error?.message||"API error"};
  } catch(e) { return {ok:false,error:e.message}; }
}


// ── WA.ME LINK — opens WhatsApp on your phone (always works, zero setup) ─────
function waLink(phone, message) {
  const num = (phone||"").replace(/\D/g,"");
  const e = encodeURIComponent(message||"");
  return `https://wa.me/${num.length===10?"91"+num:num}?text=${e}`;
}

// ── SMS SENDER ────────────────────────────────────────────────────────────────
async function sendSMS(to, message, creds) {
  try {
    const phone = to.replace(/\D/g,"");
    const num = phone.length===10?`91${phone}`:phone;
    const body = {sender:creds.senderId,route:"4",country:"91",sms:[{message,to:[num]}]};
    const res = await fetch("https://api.msg91.com/api/v5/flow/",{
      method:"POST",headers:{"authkey":creds.apiKey,"Content-Type":"application/json"},body:JSON.stringify(body)
    });
    const data = await res.json();
    if(data.type==="success") return {ok:true};
    return {ok:false,error:data.message||"SMS API error"};
  } catch(e) { return {ok:false,error:e.message}; }
}

// ── SHARED UI ─────────────────────────────────────────────────────────────────
const SC = {"Ready":{bg:C.greenL,color:C.green},"In Tailoring":{bg:C.amberL,color:C.amber},"Delivered":{bg:C.blueL,color:C.blue},"Pending":{bg:C.redL,color:C.red},"Active":{bg:C.greenL,color:C.green},"Inactive":{bg:C.redL,color:C.red},"Leave":{bg:C.amberL,color:C.amber},"In Stock":{bg:C.greenL,color:C.green},"Low Stock":{bg:C.amberL,color:C.amber},"Out of Stock":{bg:C.redL,color:C.red},"Paid":{bg:C.greenL,color:C.green},"Partial":{bg:C.amberL,color:C.amber},"Unpaid":{bg:C.redL,color:C.red},"Sent":{bg:C.blueL,color:C.blue},"Draft":{bg:C.purpleL,color:C.purple},"Cancelled":{bg:C.redL,color:C.red},"Scheduled":{bg:C.amberL,color:C.amber},"Completed":{bg:C.greenL,color:C.green},"In Progress":{bg:C.amberL,color:C.amber},"Not Started":{bg:C.redL,color:C.red},"VIP":{bg:"#FDF2DC",color:C.gold},"Regular":{bg:C.blueL,color:C.blue},"New":{bg:C.greenL,color:C.green},"Admin":{bg:C.purpleL,color:C.purple},"Tailor":{bg:C.amberL,color:C.amber},"Sales Staff":{bg:C.blueL,color:C.blue}};
const Badge = ({label}) => { const s=SC[label]||{bg:C.creamy,color:C.muted}; return <span style={{background:s.bg,color:s.color,padding:"2px 10px",borderRadius:20,fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>{label}</span>; };

const Btn = ({children,onClick,variant="primary",small,disabled,full,style:sx={}}) => {
  const base={border:"none",borderRadius:8,cursor:disabled?"not-allowed":"pointer",fontWeight:700,fontFamily:"inherit",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:6,opacity:disabled?0.55:1,transition:"opacity 0.15s",width:full?"100%":"auto"};
  const vs={primary:{background:C.wine,color:C.white,padding:small?"6px 14px":"9px 20px",fontSize:small?12:13},secondary:{background:C.white,color:C.inkL,border:`1.5px solid ${C.border}`,padding:small?"5px 13px":"8px 18px",fontSize:small?12:13},ghost:{background:"transparent",color:C.muted,padding:small?"3px 8px":"5px 10px",fontSize:small?12:13},danger:{background:C.redL,color:C.red,border:`1px solid #F5A0A0`,padding:small?"5px 13px":"8px 18px",fontSize:small?12:13},green:{background:C.greenL,color:C.green,border:`1px solid #A8D8BC`,padding:small?"5px 13px":"8px 18px",fontSize:small?12:13},wa:{background:C.wa,color:C.white,padding:small?"6px 14px":"9px 20px",fontSize:small?12:13},purple:{background:C.purple,color:C.white,padding:small?"6px 14px":"9px 20px",fontSize:small?12:13}};
  return <button onClick={disabled?undefined:onClick} style={{...base,...(vs[variant]||vs.primary),...sx}}>{children}</button>;
};

const Inp = ({label,value,onChange,type="text",placeholder,options,required,half,mono,note}) => {
  const [showPw,setShowPw]=useState(false);
  const isPass=type==="password";
  const realType=isPass?(showPw?"text":"password"):type;
  return(
  <div style={{display:"flex",flexDirection:"column",gap:5,flex:half?"1 1 calc(50% - 7px)":"1 1 100%",minWidth:0}}>
    {label&&<label style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em"}}>{label}{required&&<span style={{color:C.red}}> *</span>}</label>}
    {options?(<select value={value} onChange={e=>onChange(e.target.value)} style={{border:`1.5px solid ${C.border}`,borderRadius:8,padding:"9px 12px",fontSize:13,color:C.ink,background:C.cream,outline:"none",fontFamily:"inherit",cursor:"pointer"}}>{options.map(o=><option key={o.value!==undefined?o.value:o} value={o.value!==undefined?o.value:o}>{o.label!==undefined?o.label:o}</option>)}</select>):type==="textarea"?(<textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} rows={4} style={{border:`1.5px solid ${C.border}`,borderRadius:8,padding:"9px 12px",fontSize:13,color:C.ink,background:C.cream,outline:"none",resize:"vertical",fontFamily:mono?"monospace":"inherit"}}/>):isPass?(
    <div style={{position:"relative"}}>
      <input type={realType} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{width:"100%",boxSizing:"border-box",border:`1.5px solid ${C.border}`,borderRadius:8,padding:"9px 40px 9px 12px",fontSize:13,color:C.ink,background:C.cream,outline:"none",fontFamily:"inherit"}}/>
      <button type="button" onClick={()=>setShowPw(x=>!x)} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",fontSize:15,color:C.muted,padding:2,lineHeight:1}}>{showPw?"🙈":"👁"}</button>
    </div>
  ):(<input type={realType} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{border:`1.5px solid ${C.border}`,borderRadius:8,padding:"9px 12px",fontSize:13,color:C.ink,background:C.cream,outline:"none",fontFamily:mono?"monospace":"inherit"}}/>)}
    {note&&<span style={{fontSize:11,color:C.muted}}>{note}</span>}
  </div>
);};

function Modal({title,subtitle,onClose,onSave,saveLabel="Save",children,wide,extraWide,noFooter}) {
  const mob = window.innerWidth < 768;
  return (
    <div onClick={e=>{if(e.target===e.currentTarget)onClose();}} style={{position:"fixed",inset:0,background:"rgba(26,18,16,0.65)",zIndex:1000,display:"flex",alignItems:mob?"flex-end":"center",justifyContent:"center",padding:mob?0:16}}>
      <div style={{background:C.white,borderRadius:mob?"18px 18px 0 0":18,width:"100%",maxWidth:mob?"100%":extraWide?940:wide?700:500,maxHeight:mob?"92vh":"94vh",overflow:"hidden",display:"flex",flexDirection:"column",boxShadow:"0 -8px 40px rgba(0,0,0,0.3)"}}>
        {mob&&<div style={{width:40,height:4,background:C.border,borderRadius:2,margin:"10px auto 0",flexShrink:0}}/>}
        <div style={{padding:mob?"12px 18px 10px":"20px 24px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"flex-start",justifyContent:"space-between",flexShrink:0}}>
          <div><h3 style={{margin:0,fontSize:mob?16:18,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif"}}>{title}</h3>{subtitle&&<p style={{margin:"3px 0 0",fontSize:11,color:C.muted}}>{subtitle}</p>}</div>
          <button onClick={onClose} style={{background:"none",border:"none",fontSize:24,color:C.muted,cursor:"pointer",lineHeight:1,padding:"0 4px",marginTop:-2}}>×</button>
        </div>
        <div style={{padding:mob?"16px 18px":"22px 24px",overflowY:"auto",flex:1,WebkitOverflowScrolling:"touch"}}>{children}</div>
        {!noFooter&&<div style={{padding:mob?"12px 18px 20px":"16px 24px",borderTop:`1px solid ${C.border}`,display:"flex",gap:10,justifyContent:"flex-end",flexShrink:0,background:C.cream}}>
          <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
          <Btn onClick={onSave}>{saveLabel}</Btn>
        </div>}
      </div>
    </div>
  );
}

function Confirm({msg,onConfirm,onClose}) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(26,18,16,0.65)",zIndex:1100,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{background:C.white,borderRadius:16,padding:"28px 32px",maxWidth:360,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.3)",textAlign:"center"}}>
        <div style={{fontSize:36,marginBottom:12}}>⚠️</div>
        <p style={{fontSize:14,color:C.inkL,margin:"0 0 24px",lineHeight:1.65}}>{msg}</p>
        <div style={{display:"flex",gap:10,justifyContent:"center"}}>
          <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
          <Btn variant="danger" onClick={onConfirm}>Yes, Delete</Btn>
        </div>
      </div>
    </div>
  );
}

function Toast({msg,type}) {
  if(!msg) return null;
  const icon = type==="error"?"✗":type==="info"?"ℹ":"✦";
  return <div style={{position:"fixed",bottom:26,right:26,background:type==="error"?C.red:type==="info"?C.blue:C.green,color:C.white,padding:"12px 20px",borderRadius:12,fontSize:13,fontWeight:600,zIndex:2000,boxShadow:"0 8px 30px rgba(0,0,0,0.25)",maxWidth:340}}>{icon} {msg}</div>;
}



// ── MOBILE CARD COMPONENTS ────────────────────────────────────────────────────
const MobileOrderCard = ({o, canWrite, canPatch, patch, onEdit, onDel, onView, onBill, onWa}) => {
  const bal = o.balanceAmount || 0;
  const statusColor = {Pending:C.red,"In Tailoring":C.amber,Ready:C.green,Delivered:C.blue,Cancelled:C.muted}[o.status]||C.muted;
  const statusBg    = {Pending:C.redL,"In Tailoring":C.amberL,Ready:C.greenL,Delivered:C.blueL,Cancelled:C.creamy}[o.status]||C.creamy;
  return (
    <div className="kd-card" onClick={()=>onView&&onView(o)} style={{cursor:"pointer"}}>
      <div style={{padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontWeight:700,fontSize:14,color:C.ink,marginBottom:2}}>{o.customer||"—"}</div>
          <div style={{fontSize:12,color:C.muted}}>{o.dressType||"—"} · {o.id}</div>
        </div>
        <div style={{textAlign:"right",flexShrink:0,marginLeft:10}}>
          <div style={{fontWeight:700,fontSize:15,color:C.ink}}>{fmtMoney(o.totalAmount)}</div>
          {bal>0&&<div style={{fontSize:11,color:C.red,fontWeight:600}}>₹{bal.toLocaleString("en-IN")} due</div>}
        </div>
      </div>
      <div style={{padding:"0 14px 10px",display:"flex",gap:6,flexWrap:"wrap"}}>
        <span style={{background:statusBg,color:statusColor,padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700}}>{o.status}</span>
        {o.delivery&&<span style={{background:C.creamy,color:C.muted,padding:"3px 10px",borderRadius:20,fontSize:11}}>📅 {o.delivery}</span>}
        {o.urgency&&o.urgency!=="Normal"&&<span style={{background:C.redL,color:C.red,padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700}}>{o.urgency}</span>}
      </div>
      <div className="kd-action-row" onClick={e=>e.stopPropagation()}>
        {canPatch&&<select value={o.status} onChange={e=>{e.stopPropagation();patch(o,"status",e.target.value);}} style={{flex:1,fontSize:13,border:`1.5px solid ${C.border}`,borderRadius:8,padding:"7px 10px",background:C.cream,color:C.ink,fontFamily:"inherit",outline:"none"}}>
          {["Pending","In Tailoring","Ready","Delivered","Cancelled"].map(s=><option key={s}>{s}</option>)}
        </select>}
        <button onClick={e=>{e.stopPropagation();onBill&&onBill(o);}} style={{padding:"7px 12px",background:C.creamy,border:`1px solid ${C.border}`,borderRadius:8,fontSize:13,cursor:"pointer"}}>📋</button>
        <button onClick={e=>{e.stopPropagation();onWa&&onWa(o);}} style={{padding:"7px 12px",background:"#E8FAF0",border:`1px solid #A0DDB8`,borderRadius:8,fontSize:13,cursor:"pointer",color:"#25D366",fontWeight:700}}>WA</button>
        {canWrite&&<button onClick={e=>{e.stopPropagation();onEdit&&onEdit(o);}} style={{padding:"7px 12px",background:C.blueL,border:`1px solid #90C0E0`,borderRadius:8,fontSize:13,cursor:"pointer",color:C.blue,fontWeight:600}}>Edit</button>}
      </div>
    </div>
  );
};

const MobileCustomerCard = ({c, canWrite, onEdit, onDel, onVip, integrations}) => {
  const tag = c.isVip?"VIP":c.orders===0?"New":"Regular";
  const tagColor = {VIP:C.gold,"New":C.green,Regular:C.blue}[tag]||C.muted;
  const tagBg    = {VIP:"#FDF2DC","New":C.greenL,Regular:C.blueL}[tag]||C.creamy;
  const phone = c.whatsapp||c.phone||"";
  const mePhone = integrations?.me?.phone;
  return (
    <div className="kd-card">
      <div style={{padding:"12px 14px",display:"flex",alignItems:"center",gap:12}}>
        <div style={{width:42,height:42,borderRadius:21,background:`linear-gradient(135deg,${C.gold}66,${C.wine}44)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,fontWeight:700,color:C.wine,flexShrink:0,border:`1.5px solid ${C.gold}44`}}>{(c.name||"?")[0].toUpperCase()}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontWeight:700,fontSize:14,color:C.ink,display:"flex",alignItems:"center",gap:6}}>
            {c.name}
            <span style={{background:tagBg,color:tagColor,padding:"2px 8px",borderRadius:12,fontSize:10,fontWeight:700}}>{c.isVip?"⭐ VIP":tag}</span>
          </div>
          <div style={{fontSize:12,color:C.muted,marginTop:2}}>{c.phone||"—"}</div>
        </div>
        <div style={{textAlign:"right",flexShrink:0}}>
          <div style={{fontSize:12,fontWeight:600,color:C.ink}}>{c.orders||0} orders</div>
          <div style={{fontSize:11,color:C.muted}}>{fmtMoney(c.spent||0)}</div>
        </div>
      </div>
      <div className="kd-action-row" style={{gap:8}}>
        {phone&&<a href={`tel:${phone}`} style={{flex:1,padding:"8px",background:C.greenL,border:`1px solid #A8D8BC`,borderRadius:8,textAlign:"center",textDecoration:"none",color:C.green,fontSize:12,fontWeight:700}}>📞 Call</a>}
        {phone&&<a href={mePhone?`https://wa.me/${mePhone.replace(/\D/g,"")}?text=Hi%20${encodeURIComponent(c.name)}`:`https://wa.me/${phone.replace(/\D/g,"")}${phone.length===10?"":""}?text=Hi`} target="_blank" rel="noreferrer" style={{flex:1,padding:"8px",background:"#E8FAF0",border:`1px solid #A0DDB8`,borderRadius:8,textAlign:"center",textDecoration:"none",color:"#25D366",fontSize:12,fontWeight:700}}>💬 WhatsApp</a>}
        {canWrite&&<button onClick={()=>onEdit&&onEdit(c)} style={{flex:1,padding:"8px",background:C.blueL,border:`1px solid #90C0E0`,borderRadius:8,fontSize:12,cursor:"pointer",color:C.blue,fontWeight:600}}>Edit</button>}
        {canWrite&&<button onClick={()=>onVip&&onVip(c)} style={{padding:"8px 10px",background:C.creamy,border:`1px solid ${C.border}`,borderRadius:8,fontSize:14,cursor:"pointer"}}>{c.isVip?"★":"☆"}</button>}
      </div>
    </div>
  );
};

const MobileProductCard = ({p, canWrite, onEdit, onDel, onAdj}) => {
  const st = p.stock===0?"Out of Stock":p.stock<=p.lowAt?"Low Stock":"In Stock";
  const stColor = {"Out of Stock":C.red,"Low Stock":C.amber,"In Stock":C.green}[st];
  const stBg    = {"Out of Stock":C.redL,"Low Stock":C.amberL,"In Stock":C.greenL}[st];
  const margin = p.sellingPrice&&p.manufacturingCost ? Math.round(((p.sellingPrice-p.manufacturingCost)/p.sellingPrice)*100) : 0;
  return (
    <div className="kd-card">
      <div style={{padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontWeight:700,fontSize:14,color:C.ink}}>{p.name}</div>
          <div style={{fontSize:11,color:C.muted,marginTop:2}}>{p.productCode} · {p.category}</div>
        </div>
        <span style={{background:stBg,color:stColor,padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700,flexShrink:0,marginLeft:8}}>{st}</span>
      </div>
      <div style={{padding:"0 14px 10px",display:"flex",gap:16}}>
        <div><div style={{fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase"}}>Sell</div><div style={{fontSize:14,fontWeight:700,color:C.ink}}>{fmtMoney(p.sellingPrice)}</div></div>
        <div><div style={{fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase"}}>Margin</div><div style={{fontSize:14,fontWeight:700,color:margin>30?C.green:margin>10?C.amber:C.red}}>{margin}%</div></div>
        <div style={{marginLeft:"auto",textAlign:"right"}}>
          <div style={{fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase"}}>Stock</div>
          <div style={{fontSize:18,fontWeight:700,color:stColor}}>{p.stock}</div>
        </div>
      </div>
      {canWrite&&<div className="kd-action-row">
        <button onClick={()=>onAdj&&onAdj(p,-1)} style={{width:38,height:38,borderRadius:8,border:`1.5px solid ${C.border}`,background:C.cream,fontSize:20,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:C.red}}>−</button>
        <button onClick={()=>onAdj&&onAdj(p,1)}  style={{width:38,height:38,borderRadius:8,border:`1.5px solid ${C.border}`,background:C.cream,fontSize:20,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:C.green}}>+</button>
        <button onClick={()=>onEdit&&onEdit(p)} style={{flex:1,padding:"8px",background:C.blueL,border:`1px solid #90C0E0`,borderRadius:8,fontSize:13,cursor:"pointer",color:C.blue,fontWeight:600}}>Edit</button>
        <button onClick={()=>onDel&&onDel(p)}  style={{padding:"8px 12px",background:C.redL,border:`1px solid #F5A0A0`,borderRadius:8,fontSize:13,cursor:"pointer",color:C.red,fontWeight:600}}>Del</button>
      </div>}
    </div>
  );
};

// ── DB SYNC BADGE (header) ────────────────────────────────────────────────────
function SyncBadge({onConfigure}) {
  const [status, setStatus] = useState(getSyncStatus);
  useEffect(() => { const u = onSyncChange(setStatus); return u; }, []);
  const cfg = {
    sheets:  { icon:"🟢", label:"Google Sheets", color:C.green,  bg:C.greenL,  border:"#A8D8BC" },
    syncing: { icon:"🔄", label:"Syncing…",      color:C.amber,  bg:C.amberL,  border:"#E8C87A" },
    error:   { icon:"🔴", label:"Sync Error",    color:C.red,    bg:C.redL,    border:"#F5A0A0" },
    local:   { icon:"💾", label:"Local Only",    color:C.blue,   bg:C.blueL,   border:"#90C0E0" },
  };
  const s = cfg[status] || cfg.local;
  return (
    <button onClick={onConfigure} title="Click to configure database" style={{display:"flex",alignItems:"center",gap:5,padding:"5px 10px",borderRadius:8,background:s.bg,border:`1.5px solid ${s.border}`,cursor:"pointer",fontFamily:"inherit",fontSize:11,fontWeight:700,color:s.color}}>
      <span style={{fontSize:11}}>{s.icon}</span><span>{s.label}</span><span style={{opacity:0.5,fontSize:10,marginLeft:2}}>⚙</span>
    </button>
  );
}

// ── DB CONFIG MODAL ────────────────────────────────────────────────────────────
function DbConfigModal({onClose}) {
  const [url, setUrl] = useState(GS_SCRIPT_URL);
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState(null);

  const test = async () => {
    if (!url.trim()) { setResult({ok:false,msg:"Please enter the Apps Script URL first."}); return; }
    setTesting(true); setResult(null);
    try {
      const r = await fetch(url.trim() + "?action=ping", { redirect:"follow" });
      const j = await r.json();
      setResult(j.status==="ok" ? {ok:true,msg:"✅ Connected! Google Sheets is ready."} : {ok:false,msg:"❌ Response error: "+JSON.stringify(j)});
    } catch(e) { setResult({ok:false,msg:"❌ Failed: "+e.message+". Make sure the script is deployed as 'Anyone' access."}); }
    setTesting(false);
  };

  const save = () => {
    GS_SCRIPT_URL = url.trim();
    localStorage.setItem("kd_gs_url", GS_SCRIPT_URL);
    setSyncStatus(GS_SCRIPT_URL ? "sheets" : "local");
    onClose();
    window.location.reload();
  };

  const clearLocal = () => {
    if (!window.confirm("Clear all locally cached data? Your Google Sheets data is safe.")) return;
    Object.keys(localStorage).filter(k=>k.startsWith("kd_")).forEach(k=>localStorage.removeItem(k));
    window.location.reload();
  };

  return (
    <div onClick={e=>{if(e.target===e.currentTarget)onClose();}} style={{position:"fixed",inset:0,background:"rgba(26,18,16,0.72)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{background:C.white,borderRadius:18,width:"100%",maxWidth:620,maxHeight:"92vh",overflowY:"auto",boxShadow:"0 30px 90px rgba(0,0,0,0.4)"}}>
        <div style={{padding:"20px 24px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><h3 style={{margin:0,fontSize:18,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif"}}>🗄️ Database Settings</h3><p style={{margin:"3px 0 0",fontSize:12,color:C.muted}}>Choose where your CRM data is stored</p></div>
          <button onClick={onClose} style={{background:"none",border:"none",fontSize:24,color:C.muted,cursor:"pointer"}}>×</button>
        </div>
        <div style={{padding:"22px 24px",display:"flex",flexDirection:"column",gap:18}}>
          <div style={{background:C.cream,borderRadius:10,padding:"12px 16px",border:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:20}}>{GS_SCRIPT_URL?"🟢":"💾"}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:700,color:C.ink}}>Currently: <span style={{color:GS_SCRIPT_URL?C.green:C.blue}}>{GS_SCRIPT_URL?"Google Sheets ✓":"Local Storage (this device only)"}</span></div>
              {GS_SCRIPT_URL&&<div style={{fontSize:11,color:C.muted,marginTop:2,wordBreak:"break-all"}}>{GS_SCRIPT_URL}</div>}
            </div>
          </div>
          <div style={{border:`2px solid #C8E6C9`,borderRadius:12,overflow:"hidden"}}>
            <div style={{background:"#F1F8E9",padding:"14px 18px",borderBottom:`1px solid #C8E6C9`}}>
              <div style={{fontWeight:700,color:"#2E7D32",display:"flex",alignItems:"center",gap:8,fontSize:14}}>📊 Option 1 — Google Sheets <span style={{fontSize:11,background:"#A5D6A7",color:"#1B5E20",padding:"2px 8px",borderRadius:10,fontWeight:700}}>RECOMMENDED</span></div>
              <div style={{fontSize:12,color:"#388E3C",marginTop:2}}>Your data lives in your own Google account. Syncs across all devices.</div>
            </div>
            <div style={{padding:"16px 18px",display:"flex",flexDirection:"column",gap:12}}>
              <div style={{fontSize:12,color:C.inkL,lineHeight:1.9,background:C.cream,padding:"12px 14px",borderRadius:8,border:`1px solid ${C.border}`}}>
                <b style={{color:C.wine}}>One-time setup (~5 min):</b><br/>
                1. Go to <a href="https://script.google.com" target="_blank" rel="noreferrer" style={{color:C.blue,fontWeight:600}}>script.google.com</a> → New Project<br/>
                2. Paste the Apps Script code from the README file provided<br/>
                3. Click <b>Deploy → New Deployment → Web App</b><br/>
                4. Set <b>Execute as: Me</b> · <b>Who has access: Anyone</b><br/>
                5. Copy the deployment URL and paste below
              </div>
              <div style={{display:"flex",gap:8,alignItems:"flex-end"}}>
                <div style={{flex:1}}>
                  <label style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em",display:"block",marginBottom:5}}>Apps Script Deployment URL</label>
                  <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://script.google.com/macros/s/AKfycb.../exec" style={{width:"100%",boxSizing:"border-box",border:`1.5px solid ${C.border}`,borderRadius:8,padding:"9px 12px",fontSize:12,color:C.ink,background:C.cream,outline:"none",fontFamily:"monospace"}}/>
                </div>
                <Btn variant="secondary" onClick={test} disabled={testing} small>{testing?"…":"Test"}</Btn>
              </div>
              {result&&<div style={{padding:"10px 14px",borderRadius:8,background:result.ok?C.greenL:C.redL,color:result.ok?C.green:C.red,fontSize:12,fontWeight:600}}>{result.msg}</div>}
            </div>
          </div>
          <div style={{border:`2px solid ${C.blueL}`,borderRadius:12,overflow:"hidden"}}>
            <div style={{background:C.blueL,padding:"14px 18px",borderBottom:`1px solid #B0CDE8`}}>
              <div style={{fontWeight:700,color:C.blue,fontSize:14}}>💾 Option 2 — Local Storage</div>
              <div style={{fontSize:12,color:"#5B8DB8",marginTop:2}}>No setup. Works offline. Data stays on this machine only.</div>
            </div>
            <div style={{padding:"14px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
              <div style={{fontSize:12,color:C.inkL}}>To use local storage, clear the URL above and save.<br/><span style={{color:C.muted,fontSize:11}}>⚠ Data will not sync to other devices or your phone.</span></div>
              <Btn variant="danger" small onClick={clearLocal}>🗑 Clear Cache</Btn>
            </div>
          </div>
        </div>
        <div style={{padding:"14px 24px",borderTop:`1px solid ${C.border}`,display:"flex",gap:10,justifyContent:"flex-end",background:C.cream,borderRadius:"0 0 18px 18px"}}>
          <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
          <Btn onClick={save}>💾 Save & Reload</Btn>
        </div>
      </div>
    </div>
  );
}

function DataTable({cols,rows,renderRow,emptyMsg}) {
  return (
    <div style={{overflowX:"auto",WebkitOverflowScrolling:"touch",borderRadius:4}}>
      <table style={{width:"100%",borderCollapse:"collapse",minWidth:480}}>
        <thead><tr>{cols.map(c=><th key={c} style={{padding:"10px 12px",textAlign:"left",fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.06em",whiteSpace:"nowrap",background:C.creamy}}>{c}</th>)}</tr></thead>
        <tbody>{rows.length===0?<tr><td colSpan={cols.length} style={{textAlign:"center",padding:"40px 20px",color:C.muted,fontSize:13}}>{emptyMsg||"No records found."}</td></tr>:rows.map((r,i)=><tr key={i} style={{borderBottom:`1px solid ${C.border}`}} onMouseEnter={e=>e.currentTarget.style.background=C.creamy} onMouseLeave={e=>e.currentTarget.style.background=""}>{renderRow(r)}</tr>)}</tbody>
      </table>
    </div>
  );
}
const TD = ({bold,children,warn}) => <td style={{padding:"11px 14px",fontSize:13,color:warn?C.red:bold?C.ink:C.inkL,fontWeight:bold||warn?600:400,whiteSpace:"nowrap"}}>{children}</td>;
const SH = ({title,sub,action,onAction,extra}) => {
  const mob = window.innerWidth < 768;
  return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:mob?12:18,flexWrap:"wrap",gap:8}}>
      <div style={{minWidth:0,flex:1}}><h2 style={{margin:0,fontSize:mob?17:21,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif"}}>{title}</h2>{sub&&<p style={{margin:"3px 0 0",fontSize:11,color:C.muted}}>{sub}</p>}</div>
      <div style={{display:"flex",gap:8,alignItems:"center",flexShrink:0}}>{extra}{action&&<Btn small={mob} onClick={onAction}><span>+</span> {action}</Btn>}</div>
    </div>
  );
};


// ── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({customers,orders,products,isAdmin}) {
  // ── Core metrics ──────────────────────────────────────────────────────────
  const activeOrders=orders.filter(o=>o.status!=="Cancelled");
  const totalRev=activeOrders.reduce((s,o)=>s+(o.totalAmount||0),0);
  const totalCollected=activeOrders.reduce((s,o)=>s+(o.paidAmount||0),0);
  const totalOutstanding=activeOrders.reduce((s,o)=>s+(o.balanceAmount||0),0);
  const collectionRate=totalRev>0?Math.round((totalCollected/totalRev)*100):0;
  const avgOrderVal=activeOrders.length>0?Math.round(totalRev/activeOrders.length):0;
  const low=products.filter(p=>p.stock>0&&p.stock<=p.lowAt);
  const out=products.filter(p=>p.stock===0);

  // ── Delivery alerts ───────────────────────────────────────────────────────
  const overdueD=orders.filter(o=>o.delivery&&o.delivery<todayStr&&!["Delivered","Cancelled"].includes(o.status));
  const todayD=orders.filter(o=>o.delivery===todayStr&&!["Delivered","Cancelled"].includes(o.status));
  const tomD=orders.filter(o=>o.delivery===tomorrowStr&&!["Delivered","Cancelled"].includes(o.status));

  // ── Revenue by month from real orders ────────────────────────────────────
  const monthRevMap={};
  activeOrders.forEach(o=>{
    // Use delivery date if set, else fall back to order creation date
    const dateStr=o.delivery||o.createdAt||todayStr;
    const d=new Date(dateStr);
    if(isNaN(d)) return;
    const key=d.toLocaleString("en-IN",{month:"short",year:"2-digit"});
    if(!monthRevMap[key]) monthRevMap[key]={month:key,revenue:0,collected:0,orders:0,ts:d.getTime()};
    monthRevMap[key].revenue+=(o.totalAmount||0);
    monthRevMap[key].collected+=(o.paidAmount||0);
    monthRevMap[key].orders+=1;
  });
  const revChart=Object.values(monthRevMap).sort((a,b)=>a.ts-b.ts).slice(-7);
  // Show real data as soon as there is at least 1 order
  const chartData=revChart.length>=1?revChart:revenueData;

  // ── Category breakdown from real orders ──────────────────────────────────
  const catMap={};
  activeOrders.forEach(o=>{const k=o.dressType||"Other";catMap[k]=(catMap[k]||0)+(o.totalAmount||0);});
  const PIE_COLORS=[C.wine,C.gold,C.blue,"#059669",C.purple,C.amber,C.muted,"#EC4899"];
  const catChart=Object.entries(catMap).sort((a,b)=>b[1]-a[1]).slice(0,7).map(([name,value],i)=>({name,value,color:PIE_COLORS[i%PIE_COLORS.length]}));
  const useCatData=catChart.length>0?catChart:catData;

  // ── Top customers ─────────────────────────────────────────────────────────
  const topCust=[...customers].sort((a,b)=>b.spent-a.spent).slice(0,5);

  // ── Payment breakdown ─────────────────────────────────────────────────────
  const payPaid=activeOrders.filter(o=>o.payment==="Paid").length;
  const payPartial=activeOrders.filter(o=>o.payment==="Partial").length;
  const payUnpaid=activeOrders.filter(o=>o.payment==="Unpaid").length;
  const payTotal=payPaid+payPartial+payUnpaid||1;

  // ── Pipeline ──────────────────────────────────────────────────────────────
  const pipe=[
    {l:"Pending",n:orders.filter(o=>o.status==="Pending").length,c:"#6B7280",icon:"🕐"},
    {l:"In Tailoring",n:orders.filter(o=>o.status==="In Tailoring").length,c:C.amber,icon:"🪡"},
    {l:"Ready",n:orders.filter(o=>o.status==="Ready").length,c:C.green,icon:"🌿"},
    {l:"Delivered",n:orders.filter(o=>o.status==="Delivered").length,c:C.blue,icon:"🎁"},
    {l:"Cancelled",n:orders.filter(o=>o.status==="Cancelled").length,c:C.red,icon:"✗"},
  ];

  function OAlert({o}){
    return (
      <div style={{background:C.white,borderRadius:10,padding:"8px 14px",fontSize:12,display:"flex",gap:10,alignItems:"center",border:`1px solid ${C.border}`,flexWrap:"wrap"}}>
        <div style={{width:32,height:32,borderRadius:8,background:C.wine+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0}}>🧶</div>
        <div style={{flex:1,minWidth:100}}>
          <div style={{fontWeight:700,color:C.ink,fontSize:12}}>{o.customer}</div>
          <div style={{color:C.muted,fontSize:11}}>{o.product||o.dressType}</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontWeight:700,color:C.wine,fontSize:12}}>{fmtMoney(o.totalAmount)}</div>
          {o.balanceAmount>0&&<div style={{color:C.red,fontSize:11}}>Bal: {fmtMoney(o.balanceAmount)}</div>}
        </div>
        <Badge label={o.status}/>
        <div style={{fontSize:11,color:C.muted}}>📅 {o.delivery||"—"}</div>
      </div>
    );
  }

  const StatCard=({icon,label,value,sub,color,accent})=>(
    <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:16,padding:"20px 22px",display:"flex",gap:16,alignItems:"flex-start",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:color,borderRadius:"16px 16px 0 0"}}/>
      <div style={{width:48,height:48,borderRadius:14,background:color+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{icon}</div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:26,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif",lineHeight:1,letterSpacing:"-0.5px"}}>{value}</div>
        <div style={{fontSize:12,fontWeight:700,color:color,marginTop:5,textTransform:"uppercase",letterSpacing:"0.04em"}}>{label}</div>
        {sub&&<div style={{fontSize:11,color:C.muted,marginTop:3}}>{sub}</div>}
      </div>
    </div>
  );

  const Card=({title,children,action,style:sx={}})=>(
    <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:16,overflow:"hidden",...sx}}>
      <div style={{padding:"16px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{fontSize:14,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif"}}>{title}</div>
        {action}
      </div>
      <div style={{padding:"16px 20px"}}>{children}</div>
    </div>
  );

  return (
    <div style={{display:"flex",flexDirection:"column",gap:16}}>

      {/* Header */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
        <div>
          <h2 style={{margin:0,fontSize:26,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif"}}>🪔 Business Dashboard</h2>
          <p style={{margin:"4px 0 0",fontSize:13,color:C.muted}}>Where Style Meets Craftsmanship — live from your data.</p>
        </div>
        <div style={{fontSize:12,color:C.muted,background:C.white,border:`1px solid ${C.border}`,padding:"7px 16px",borderRadius:10,fontWeight:600}}>
          📅 {new Date().toLocaleDateString("en-IN",{weekday:"long",day:"2-digit",month:"long",year:"numeric"})}
        </div>
      </div>

      {/* Delivery Alerts */}
      {(overdueD.length>0||todayD.length>0||tomD.length>0)&&(
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {overdueD.length>0&&(
            <div style={{border:`2px solid ${C.wine}`,borderRadius:14,padding:"14px 20px",background:"#FDF5F6"}}>
              <div style={{fontSize:13,fontWeight:700,color:C.wine,marginBottom:10}}>🔔 OVERDUE — {overdueD.length} order{overdueD.length>1?"s":""} past delivery date!</div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>{overdueD.map(o=><OAlert key={o.id} o={o}/>)}</div>
            </div>
          )}
          {todayD.length>0&&(
            <div style={{border:`2px solid ${C.red}`,borderRadius:14,padding:"14px 20px",background:"#FFF5F5"}}>
              <div style={{fontSize:13,fontWeight:700,color:C.red,marginBottom:10}}>🪔 Deliver TODAY — {todayD.length} order{todayD.length>1?"s":""}</div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>{todayD.map(o=><OAlert key={o.id} o={o}/>)}</div>
            </div>
          )}
          {tomD.length>0&&(
            <div style={{border:`2px solid ${C.amber}`,borderRadius:14,padding:"14px 20px",background:"#FFFBF0"}}>
              <div style={{fontSize:13,fontWeight:700,color:C.amber,marginBottom:10}}>🌼 Deliver TOMORROW — {tomD.length} order{tomD.length>1?"s":""}</div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>{tomD.map(o=><OAlert key={o.id} o={o}/>)}</div>
            </div>
          )}
        </div>
      )}

      {/* KPI Cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14}}>
        {isAdmin&&<StatCard icon="🪙" label="Total Revenue" value={fmtMoney(totalRev)} sub={`${activeOrders.length} active orders`} color={C.wine}/>}
        {isAdmin&&<StatCard icon="✅" label="Collected" value={fmtMoney(totalCollected)} sub={`${collectionRate}% collection rate`} color={C.green}/>}
        {isAdmin&&<StatCard icon="⏳" label="Outstanding" value={fmtMoney(totalOutstanding)} sub={`${activeOrders.filter(o=>o.balanceAmount>0).length} orders pending`} color={C.amber}/>}
        {isAdmin&&<StatCard icon="📿" label="Avg Order Value" value={fmtMoney(avgOrderVal)} sub={`across ${activeOrders.length} orders`} color={C.blue}/>}
        <StatCard icon="🌺" label="Customers" value={customers.length} sub={`${customers.filter(c=>c.isVip).length} VIP · ${customers.filter(c=>c.status==="Active").length} active`} color={C.purple}/>
        <StatCard icon="📦" label="Active Orders" value={activeOrders.length} sub={`${orders.filter(o=>o.status==="Pending").length} pending · ${orders.filter(o=>o.status==="In Tailoring").length} tailoring`} color={C.amber}/>
        <StatCard icon="🪡" label="Inventory" value={products.length} sub={`${out.length} out · ${low.length} low stock`} color={out.length>0?C.red:"#1B6B3A"}/>
      </div>

      {/* Order Pipeline */}
      <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:16,padding:"20px 22px"}}>
        <div style={{fontSize:14,fontWeight:700,color:C.ink,marginBottom:14,fontFamily:"Georgia,serif"}}>🧵 Order Pipeline</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10}}>
          {pipe.map(s=>{
            const pct=orders.length>0?Math.round((s.n/orders.length)*100):0;
            return (
              <div key={s.l} style={{textAlign:"center",padding:"16px 10px",borderRadius:12,background:s.c+"14",border:`1.5px solid ${s.c}35`,position:"relative"}}>
                <div style={{fontSize:10,marginBottom:4}}>{s.icon}</div>
                <div style={{fontSize:30,fontWeight:700,color:s.c,fontFamily:"Georgia,serif",lineHeight:1}}>{s.n}</div>
                <div style={{fontSize:11,fontWeight:600,color:C.inkL,marginTop:5}}>{s.l}</div>
                <div style={{fontSize:10,color:C.muted,marginTop:2}}>{pct}% of total</div>
              </div>
            );
          })}
        </div>
        {/* Pipeline progress bar */}
        <div style={{marginTop:16,height:8,borderRadius:999,overflow:"hidden",display:"flex",gap:2}}>
          {pipe.filter(p=>p.n>0).map(p=>(
            <div key={p.l} title={p.l} style={{flex:p.n,background:p.c,borderRadius:999,transition:"flex 0.4s ease"}}/>
          ))}
        </div>
        <div style={{display:"flex",gap:16,marginTop:8,flexWrap:"wrap"}}>
          {pipe.map(p=><div key={p.l} style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:C.inkL}}><div style={{width:8,height:8,borderRadius:2,background:p.c}}/>{p.l}</div>)}
        </div>
      </div>

      {/* Revenue chart + Category pie — Admin only */}
      {isAdmin&&<div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:14}}>
        <Card title="🪙 Revenue Trend (by delivery month)">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData} margin={{top:4,right:4,left:0,bottom:0}}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.wine} stopOpacity={0.22}/>
                  <stop offset="95%" stopColor={C.wine} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.green} stopOpacity={0.18}/>
                  <stop offset="95%" stopColor={C.green} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border}/>
              <XAxis dataKey="month" tick={{fontSize:11,fill:C.muted}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:C.muted}} axisLine={false} tickLine={false} tickFormatter={v=>`₹${(v/1000).toFixed(0)}k`}/>
              <Tooltip formatter={(v,n)=>[`₹${Number(v).toLocaleString("en-IN")}`,n==="revenue"?"Revenue":"Collected"]} contentStyle={{borderRadius:10,border:`1px solid ${C.border}`,fontSize:12}}/>
              <Area type="monotone" dataKey="revenue" name="revenue" stroke={C.wine} strokeWidth={2.5} fill="url(#revGrad)" dot={{fill:C.wine,r:3,strokeWidth:0}}/>
              {chartData[0]?.collected!==undefined&&<Area type="monotone" dataKey="collected" name="collected" stroke={C.green} strokeWidth={2} fill="url(#colGrad)" dot={{fill:C.green,r:3,strokeWidth:0}}/>}
            </AreaChart>
          </ResponsiveContainer>
          <div style={{display:"flex",gap:20,marginTop:4}}>
            <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:C.inkL}}><div style={{width:12,height:3,background:C.wine,borderRadius:2}}/> Revenue</div>
            <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:C.inkL}}><div style={{width:12,height:3,background:C.green,borderRadius:2}}/> Collected</div>
          </div>
        </Card>

        <Card title="🌸 Sales by Category">
          <ResponsiveContainer width="100%" height={170}>
            <PieChart>
              <Pie data={useCatData} cx="50%" cy="50%" innerRadius={42} outerRadius={68} paddingAngle={3} dataKey="value" nameKey="name">
                {useCatData.map((e,i)=><Cell key={i} fill={e.color}/>)}
              </Pie>
              <Tooltip formatter={(v,n)=>[`₹${Number(v).toLocaleString("en-IN")}`,n]} contentStyle={{borderRadius:10,border:`1px solid ${C.border}`,fontSize:12}}/>
            </PieChart>
          </ResponsiveContainer>
          <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:4}}>
            {useCatData.map(d=>{
              const pct=totalRev>0?Math.round((d.value/totalRev)*100):d.value;
              return(
                <div key={d.name} style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{width:8,height:8,borderRadius:2,background:d.color,flexShrink:0}}/>
                  <div style={{fontSize:11,color:C.inkL,flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.name}</div>
                  <div style={{fontSize:11,fontWeight:700,color:C.ink}}>{pct}%</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>}

      {/* Payment health + Top customers + Stock */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 2fr 1fr",gap:14}}>

        {/* Payment Health — admin only */}
        {isAdmin&&<Card title="🪷 Payment Health">
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {/* Collection rate ring */}
            <div style={{textAlign:"center",padding:"8px 0"}}>
              <div style={{fontSize:36,fontWeight:700,color:collectionRate>=80?C.green:collectionRate>=50?C.amber:C.red,fontFamily:"Georgia,serif"}}>{collectionRate}%</div>
              <div style={{fontSize:11,color:C.muted,marginTop:2}}>Collection Rate</div>
            </div>
            {/* Bar breakdown */}
            <div style={{height:8,borderRadius:999,overflow:"hidden",display:"flex",gap:1,marginBottom:4}}>
              <div style={{flex:payPaid,background:C.green,borderRadius:999}}/>
              <div style={{flex:payPartial,background:C.amber}}/>
              <div style={{flex:payUnpaid,background:C.red,borderRadius:999}}/>
            </div>
            {[["🌿 Fully Paid",payPaid,C.green],["🌼 Partial",payPartial,C.amber],["✗ Unpaid",payUnpaid,C.red]].map(([l,v,clr])=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 10px",borderRadius:8,background:clr+"10"}}>
                <span style={{fontSize:12,color:C.inkL}}>{l}</span>
                <div style={{textAlign:"right"}}>
                  <span style={{fontWeight:700,color:clr,fontSize:14}}>{v}</span>
                  <span style={{fontSize:10,color:C.muted,marginLeft:4}}>{Math.round(v/payTotal*100)}%</span>
                </div>
              </div>
            ))}
            <div style={{borderTop:`1px solid ${C.border}`,paddingTop:10,display:"flex",justifyContent:"space-between",fontSize:12}}>
              <span style={{color:C.muted}}>Total collected</span>
              <span style={{fontWeight:700,color:C.green}}>{fmtMoney(totalCollected)}</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:12}}>
              <span style={{color:C.muted}}>Still owed</span>
              <span style={{fontWeight:700,color:C.red}}>{fmtMoney(totalOutstanding)}</span>
            </div>
          </div>
        </Card>}

        {/* Top Customers */}
        <Card title="🌺 Top Customers by Revenue">
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {topCust.length===0&&<div style={{color:C.muted,fontSize:13,textAlign:"center",padding:20}}>No customers yet.</div>}
            {topCust.map((c,i)=>{
              const pct=totalRev>0?Math.round((c.spent/totalRev)*100):0;
              const medals=["✨","🌟","⭐","4️⃣","5️⃣"];
              return(
                <div key={c.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",borderRadius:10,background:i===0?C.wine+"08":C.cream,border:`1px solid ${i===0?C.wine+"30":C.border}`}}>
                  <div style={{fontSize:18,flexShrink:0}}>{medals[i]||"•"}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:13,fontWeight:700,color:C.ink,display:"flex",alignItems:"center",gap:6}}>
                      {c.name}{c.isVip&&<span style={{fontSize:10,background:"#FDF2DC",color:C.gold,padding:"1px 6px",borderRadius:10,fontWeight:700}}>VIP ✦</span>}
                    </div>
                    <div style={{fontSize:11,color:C.muted}}>{c.orders} orders · {c.status}</div>
                    <div style={{marginTop:5,height:4,borderRadius:999,background:C.border,overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${pct}%`,background:i===0?C.wine:C.gold,borderRadius:999,minWidth:4}}/>
                    </div>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0}}>
                    <div style={{fontSize:14,fontWeight:700,color:C.wine}}>{fmtMoney(c.spent)}</div>
                    <div style={{fontSize:10,color:C.muted}}>{pct}% of rev</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Stock Alerts */}
        <Card title="🌿 Inventory Alerts">
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:4}}>
              <div style={{textAlign:"center",padding:"12px 8px",borderRadius:10,background:out.length>0?C.redL:"#F0FDF4",border:`1.5px solid ${out.length>0?"#F5A0A0":"#86EFAC"}`}}>
                <div style={{fontSize:24,fontWeight:700,color:out.length>0?C.red:C.green,fontFamily:"Georgia,serif"}}>{out.length}</div>
                <div style={{fontSize:10,color:C.muted,fontWeight:600}}>Out of Stock</div>
              </div>
              <div style={{textAlign:"center",padding:"12px 8px",borderRadius:10,background:low.length>0?C.amberL:"#F0FDF4",border:`1.5px solid ${low.length>0?"#E8C070":"#86EFAC"}`}}>
                <div style={{fontSize:24,fontWeight:700,color:low.length>0?C.amber:C.green,fontFamily:"Georgia,serif"}}>{low.length}</div>
                <div style={{fontSize:10,color:C.muted,fontWeight:600}}>Low Stock</div>
              </div>
            </div>
            {out.length===0&&low.length===0&&(
              <div style={{textAlign:"center",padding:"16px 8px",color:C.green,fontSize:13,fontWeight:600}}>✅ All items well stocked!</div>
            )}
            {out.map(p=>(
              <div key={p.id} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 10px",borderRadius:8,background:C.redL,border:`1px solid #F5A0A0`}}>
                <span style={{fontSize:14}}>❌</span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,fontWeight:700,color:C.red,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</div>
                  <div style={{fontSize:10,color:C.muted}}>{p.category}</div>
                </div>
                <span style={{fontSize:11,fontWeight:700,color:C.red}}>0</span>
              </div>
            ))}
            {low.map(p=>(
              <div key={p.id} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 10px",borderRadius:8,background:C.amberL,border:`1px solid #E8C070`}}>
                <span style={{fontSize:14}}>⚠</span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,fontWeight:700,color:C.amber,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</div>
                  <div style={{fontSize:10,color:C.muted}}>{p.category}</div>
                </div>
                <span style={{fontSize:11,fontWeight:700,color:C.amber}}>{p.stock} left</span>
              </div>
            ))}
            <div style={{borderTop:`1px solid ${C.border}`,paddingTop:10,display:"flex",justifyContent:"space-between",fontSize:12,color:C.muted}}>
              <span>Total SKUs</span><span style={{fontWeight:700,color:C.ink}}>{products.length}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card title="🎁 Recent Orders">
        <div style={{display:"flex",flexDirection:"column",gap:0}}>
          {orders.slice(0,8).map((o,i)=>(
            <div key={o.id} style={{display:"flex",alignItems:"center",gap:14,padding:"11px 0",borderBottom:i<7?`1px solid ${C.border}`:"none",flexWrap:"wrap"}}>
              <div style={{width:36,height:36,borderRadius:10,background:C.wine+"14",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>🧶</div>
              <div style={{flex:2,minWidth:120}}>
                <div style={{fontSize:13,fontWeight:700,color:C.ink}}>{o.customer} <span style={{fontSize:11,color:C.muted,fontWeight:400}}>· {o.id}</span></div>
                <div style={{fontSize:11,color:C.muted}}>{o.product||o.dressType} · 📅 {o.delivery||"—"}</div>
              </div>
              <div style={{flex:1,minWidth:80,textAlign:"right"}}>
                <div style={{fontSize:14,fontWeight:700,color:C.wine}}>{fmtMoney(o.totalAmount)}</div>
                {o.balanceAmount>0&&<div style={{fontSize:11,color:C.red}}>Bal: {fmtMoney(o.balanceAmount)}</div>}
              </div>
              <Badge label={o.payment}/>
              <Badge label={o.status}/>
            </div>
          ))}
          {orders.length===0&&<div style={{textAlign:"center",padding:40,color:C.muted}}>No orders yet. Add your first order!</div>}
        </div>
      </Card>

    </div>
  );
}

// ── BILL SCREENSHOT ─────────────────────────────────────────────────────────
// GLOBAL: Same bill format for ALL roles. Full message is editable before sharing.
function BillModal({order,customer,onClose}) {
  const meas=order.measurements||{};
  const measLines=MEASURE_FIELDS.filter(([,k])=>meas[k]).map(([l,k])=>`  ${l}: ${meas[k]}"`).join("\n");
  const orderDate=order.createdAt?new Date(order.createdAt).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):todayStr;
  const delivDate=order.delivery?new Date(order.delivery).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"-";

  const buildBillText=(extraNote="")=>[
    "━━━━━━━━━━━━━━━━━━━━━",
    "🧵 KAARIGAI DESIGNS 🧵",
    "━━━━━━━━━━━━━━━━━━━━━",
    `📌 Ref     : ${order.id}`,
    `👤 Name    : ${order.customer}`,
    `📞 Phone   : ${customer?.phone||"-"}`,
    `👗 Dress   : ${order.dressType}`,
    `📅 Order   : ${orderDate}`,
    `🚚 Delivery: ${delivDate}`,
    `📍 Status  : ${order.status}`,
    measLines?"📐 MEASUREMENTS":"",
    measLines?"━━━━━━━━━━━━━━━━━━━━━":"",
    measLines,
    "━━━━━━━━━━━━━━━━━━━━━",
    `Total  : ${fmtMoney(order.totalAmount)}`,
    `Paid   : ${fmtMoney(order.paidAmount)}`,
    `Balance: ${fmtMoney(order.balanceAmount)}`,
    "━━━━━━━━━━━━━━━━━━━━━",
    extraNote?`📝 ${extraNote}`:"",
    "📸 @kaarigai_pennea_",
    "https://www.instagram.com/kaarigai_pennea_",
  ].filter(x=>x!==undefined&&x!=="").join("\n");

  const [editMode,setEditMode]=useState(false);
  const [billText,setBillText]=useState(buildBillText(order.billNote||""));
  const [note,setNote]=useState(order.billNote||"");

  const resetBill=()=>{setBillText(buildBillText(note));setEditMode(false);};

  const copyBill=()=>{navigator.clipboard?.writeText(billText).then(()=>alert("Bill copied to clipboard!")).catch(()=>{});};
  const shareBill=()=>{if(navigator.share){navigator.share({title:"Kaarigai Bill",text:billText}).catch(()=>{});}else{copyBill();}};

  return(
    <Modal title="📋 Order Bill" subtitle={`${order.id} · ${order.customer}`} onClose={onClose} noFooter wide>
      <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
        {/* Bill preview / edit area */}
        <div style={{flex:"1 1 280px",minWidth:280}}>
          {editMode?(
            <textarea
              value={billText}
              onChange={e=>setBillText(e.target.value)}
              rows={20}
              style={{width:"100%",boxSizing:"border-box",background:"#1C1007",borderRadius:14,padding:"20px 22px",fontFamily:"'Courier New',monospace",fontSize:13,color:"#FFF8E8",lineHeight:1.7,border:"none",outline:"2px solid #C8861A",resize:"vertical"}}
            />
          ):(
            <div style={{background:"#1C1007",borderRadius:14,padding:"20px 22px",fontFamily:"'Courier New',monospace",fontSize:13,color:"#FFF8E8",lineHeight:1.7,whiteSpace:"pre-wrap",wordBreak:"break-word"}}>
              {billText}
            </div>
          )}
          <div style={{display:"flex",gap:8,marginTop:10}}>
            {editMode?(
              <><Btn small onClick={resetBill} variant="secondary">↺ Reset to Default</Btn><Btn small onClick={()=>setEditMode(false)}>✓ Done Editing</Btn></>
            ):(
              <Btn small variant="secondary" onClick={()=>setEditMode(true)}>✏ Edit Message</Btn>
            )}
          </div>
        </div>
        {/* Actions */}
        <div style={{flex:"0 0 200px",display:"flex",flexDirection:"column",gap:12}}>
          <div style={{fontSize:12,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em"}}>Actions</div>
          <Btn variant="secondary" onClick={copyBill}>📋 Copy Bill Text</Btn>
          <Btn variant="wa" onClick={shareBill}>📤 Share Bill</Btn>
          <div style={{borderTop:`1px solid ${C.border}`,paddingTop:12}}>
            <div style={{fontSize:12,fontWeight:700,color:C.muted,textTransform:"uppercase",marginBottom:8}}>Quick Note</div>
            <textarea value={note} onChange={e=>{setNote(e.target.value);if(!editMode)setBillText(buildBillText(e.target.value));}} rows={3} placeholder="Add a note to bill…" style={{border:`1.5px solid ${C.border}`,borderRadius:8,padding:"8px 10px",fontSize:12,color:C.ink,background:C.cream,outline:"none",resize:"vertical",fontFamily:"inherit",width:"100%",boxSizing:"border-box"}}/>
            <div style={{fontSize:11,color:C.muted,marginTop:4}}>Note updates the bill automatically</div>
          </div>
          <div style={{borderTop:`1px solid ${C.border}`,paddingTop:12}}>
            <Btn variant="secondary" onClick={onClose} full>Close</Btn>
          </div>
        </div>
      </div>
    </Modal>
  );
}

// ── WA NOTIFY DIALOG ─────────────────────────────────────────────────────────
function WaNotifyDialog({order,customer,integrations,onClose}) {
  const buildMsg=(o,c)=>{
    const meas=o.measurements||{};
    const measLines=MEASURE_FIELDS.filter(([,k])=>meas[k]).map(([l,k])=>`  ${l}: ${meas[k]}"`).join("\n");
    const od=o.createdAt?new Date(o.createdAt).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):todayStr;
    const dd=o.delivery?new Date(o.delivery).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"-";
    return ["━━━━━━━━━━━━━━━━━━━━━","🧵 KAARIGAI DESIGNS 🧵","━━━━━━━━━━━━━━━━━━━━━",`Ref: ${o.id}`,`Name: ${o.customer}`,`Phone: ${c?.phone||"-"}`,`Dress: ${o.dressType}`,`Order Date: ${od}`,`Delivery: ${dd}`,`Status: ${o.status}`,measLines?"📐 MEASUREMENTS":"",measLines,"━━━━━━━━━━━━━━━━━━━━━",`Total: ${fmtMoney(o.totalAmount)}`,`Paid: ${fmtMoney(o.paidAmount)}`,`Balance: ${fmtMoney(o.balanceAmount)}`,"━━━━━━━━━━━━━━━━━━━━━","https://www.instagram.com/kaarigai_pennea_"].filter(x=>x!==undefined&&x!=="").join("\n");
  };
  const [msg,setMsg] = useState(buildMsg(order,customer));
  const customerTo = customer?.whatsapp || customer?.phone || "";
  // "Me" mode: send to YOUR number (owner reviews before sending)
  const myPhone = integrations.me?.phone||"";
  const waApi=integrations.whatsapp||{};
  const waApiOk=waApi.enabled&&waApi.phoneNumberId&&waApi.accessToken;
  const [sending,setSending]=useState(false);
  const [result,setResult]=useState(null);

  const sendViaAPI=async()=>{
    setSending(true);
    const r=await sendWhatsAppAPI(customerTo,msg,"",waApi);
    setResult(r);setSending(false);
  };

  return (
    <Modal title="📱 Send WhatsApp" subtitle={`To: ${customer?.name} · ${customerTo}`} onClose={onClose} noFooter>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        <Inp label="Message" type="textarea" value={msg} onChange={setMsg}/>
        {result&&<div style={{padding:"10px 14px",borderRadius:8,background:result.ok?C.greenL:C.redL,color:result.ok?C.green:C.red,fontWeight:600,fontSize:13}}>{result.ok?"✅ Sent via WhatsApp API!":"❌ "+result.error}</div>}
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {/* Send to customer directly via wa.me */}
          <a href={waLink(customerTo,msg)} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"11px 18px",borderRadius:10,background:C.wa,color:C.white,fontWeight:700,fontSize:14,textDecoration:"none"}}>
            📱 Send to Customer (opens WhatsApp)
          </a>
          <div style={{fontSize:11,color:C.muted,textAlign:"center"}}>↑ Opens WhatsApp on your device pre-filled with the order message — tap Send</div>
          {/* Send to My number first (review before sending) */}
          {myPhone&&<a href={waLink(myPhone,msg)} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"10px 18px",borderRadius:10,border:`2px solid ${C.wa}`,background:C.white,color:C.wa,fontWeight:700,fontSize:13,textDecoration:"none"}}>
            👤 Send to Me First (review message)
          </a>}
          {/* WhatsApp Business API auto-send */}
          {waApiOk&&<button onClick={sendViaAPI} disabled={sending} style={{padding:"9px 18px",borderRadius:10,border:`2px solid #128C7E`,background:C.white,color:"#128C7E",fontWeight:700,fontSize:13,cursor:"pointer"}}>{sending?"Sending…":"📡 Auto-Send via WhatsApp Business API"}</button>}
          {!myPhone&&!waApiOk&&<div style={{background:C.creamy,borderRadius:8,padding:"10px 14px",fontSize:12,color:C.muted,textAlign:"center"}}>
            💡 Add your number in <strong>Marketing → Integrations → Me</strong> to enable quick review before sending
          </div>}
          <button onClick={onClose} style={{padding:"8px",borderRadius:8,border:`1px solid ${C.border}`,background:C.white,color:C.inkL,fontSize:13,cursor:"pointer"}}>Close</button>
        </div>
      </div>
    </Modal>
  );
}

// ── ORDERS ───────────────────────────────────────────────────────────────────
function Orders({orders,setOrders,customers,setCustomers,products,integrations,toast,canWrite,canPatch,storage}) {
  const [sFilter,setSFilter] = useState("All");
  const [balFilter,setBalFilter] = useState("All");
  const [search,setSearch] = useState("");
  const [modal,setModal] = useState(null);
  const [del,setDel] = useState(null);
  const [viewDlg,setViewDlg] = useState(null);
  const [waDlg,setWaDlg] = useState(null);
  const [billDlg,setBillDlg] = useState(null); // FEATURE 1: Bill screenshot dialog
  const [showQuickAdd,setShowQuickAdd] = useState(false);
  const blank = {customerId:"",dressType:"",productId:"",qty:"1",totalAmount:"",paidAmount:"0",method:"Cash",status:"Pending",tailoring:"Not Started",delivery:"",notes:"",urgency:"Normal",measurements:{}};
  const [f,setF] = useState(blank);
  const F = k => v => setF(x => {
    const updated = {...x,[k]:v};
    if(k==="totalAmount"||k==="paidAmount") {
      const total = Number(k==="totalAmount"?v:x.totalAmount)||0;
      const paid = Number(k==="paidAmount"?v:x.paidAmount)||0;
      updated.balanceAmount = Math.max(0,total-paid);
    }
    return updated;
  });
  const FM = k => v => setF(x => ({...x,measurements:{...x.measurements,[k]:v}}));
  const [qa,setQa] = useState({name:"",phone:"",whatsapp:"",email:""});
  const Qa = k => v => setQa(x=>({...x,[k]:v}));

  const selP = products.find(p=>p.id===f.productId);

  const quickAddCustomer = () => {
    if(!qa.name.trim()||!qa.phone.trim()) return toast("Name and phone required","error");
    if(customers.find(c=>c.phone===qa.phone)) return toast("Customer with this phone already exists","error");
    const nc = {id:uid("C"),name:qa.name,phone:qa.phone,whatsapp:qa.whatsapp||qa.phone,email:qa.email,address:"",birthday:"",anniversary:"",styles:"",colors:"",notes:"",isVip:false,status:"Active",orders:0,spent:0};
    setCustomers(p=>[nc,...p]);
    setF(x=>({...x,customerId:nc.id}));
    setQa({name:"",phone:"",whatsapp:"",email:""});
    setShowQuickAdd(false);
    toast(`Customer "${qa.name}" added and selected`);
  };

  const open = o => {
    if(o) setF({...o,qty:String(o.qty),totalAmount:String(o.totalAmount),paidAmount:String(o.paidAmount),measurements:o.measurements||{}});
    else setF({...blank});
    setModal(o?{edit:o}:"add"); setShowQuickAdd(false);
  };

  const save = () => {
    // BUG FIX C: Mandatory fields validation
    if(!f.customerId||!f.dressType) return toast("Customer and dress type required","error");
    if(!f.delivery) return toast("Delivery Date is required","error");
    if(f.paidAmount===""||f.paidAmount===null||f.paidAmount===undefined) return toast("Paid Amount is required (enter 0 if nothing paid yet)","error");
    if(!f.status) return toast("Order Status is required","error");
    if(!f.tailoring) return toast("Tailoring Status is required","error");
    if(f.status==="Delivered"&&!f.deliveryMethod) return toast("Please select a Delivery Method","error");
    if(f.status==="Delivered"&&f.deliveryMethod==="Courier"&&!(f.trackingId||"").trim()) return toast("Tracking ID is required for Courier delivery","error");
    if(f.status==="Cancelled"&&!f.cancelReason) return toast("Please select a Cancellation Reason","error");
    const cust = customers.find(c=>c.id===f.customerId);
    const prod = products.find(p=>p.id===f.productId);
    const totalAmount = Number(f.totalAmount)||0;
    const paidAmount = Math.min(Number(f.paidAmount)||0, totalAmount);
    const balanceAmount = totalAmount - paidAmount;
    const payStatus = balanceAmount===0?"Paid":paidAmount===0?"Unpaid":"Partial";
    const rec = {
      customerId:f.customerId,customer:cust?.name||"",dressType:f.dressType,
      productId:f.productId||"",product:prod?.name||f.dressType,
      qty:Number(f.qty)||1,totalAmount,paidAmount,balanceAmount,payment:payStatus,
      method:f.method,refNo:f.refNo||"",status:f.status,tailoring:f.tailoring,
      delivery:f.delivery,notes:f.notes,urgency:f.urgency||"Normal",
      measurements:f.measurements||{},
      priority:f.priority||"Normal",fabricType:f.fabricType||""
    };
    let savedOrder;
    if(modal==="add") {
      // FIX F: Immediately write to DB so other devices see the new order
      savedOrder={...rec,id:orderUid(),createdAt:new Date().toISOString()};
      setOrders(p=>{const next=[savedOrder,...p];if(storage)storage.set("k_orders",next);return next;});
      // Immediately update customer order count + spent
      setCustomers(prev=>prev.map(c=>{
        if(c.id!==savedOrder.customerId) return c;
        return {...c,orders:(c.orders||0)+1,spent:(c.spent||0)+(savedOrder.totalAmount||0)};
      }));
      toast("Order created");
    } else {
      savedOrder={...modal.edit,...rec};
      setOrders(p=>{const next=p.map(o=>o.id===modal.edit.id?savedOrder:o);if(storage)storage.set("k_orders",next);return next;});
      toast("Order updated");
    }
    setModal(null);
    setTimeout(()=>{
      if(cust&&(cust.whatsapp||cust.phone)) {
        if(window.confirm("Send WhatsApp notification to customer?")) setWaDlg({order:savedOrder,customer:cust});
      }
    },300);
  };

  const remove = o => {
    setOrders(p=>p.filter(x=>x.id!==o.id));
    // Update customer stats on delete
    setCustomers(prev=>prev.map(c=>{
      if(c.id!==o.customerId) return c;
      return {...c,orders:Math.max(0,(c.orders||1)-1),spent:Math.max(0,(c.spent||0)-(o.totalAmount||0))};
    }));
    setDel(null); toast("Order deleted");
  };
  // FIX A: Status updates now immediately write to DB so all devices see the change
  // NEW: State for delivery/cancellation mini-dialog when changing status inline
  const [statusDlg,setStatusDlg]=useState(null); // {order, newStatus}
  const [dlgDeliveryMethod,setDlgDeliveryMethod]=useState("In Hand");
  const [dlgTrackingId,setDlgTrackingId]=useState("");
  const [dlgCancelReason,setDlgCancelReason]=useState("");

  // Commit the status change after dialog is confirmed
  const commitStatusChange=()=>{
    const {order,newStatus}=statusDlg;
    if(newStatus==="Delivered"){
      if(!dlgDeliveryMethod) return toast("Select a delivery method","error");
      if(dlgDeliveryMethod==="Courier"&&!dlgTrackingId.trim()) return toast("Tracking ID required for Courier","error");
      const updated={...order,status:"Delivered",deliveryMethod:dlgDeliveryMethod,trackingId:dlgDeliveryMethod==="Courier"?dlgTrackingId.trim():""};
      setOrders(p=>{const next=p.map(x=>x.id===order.id?updated:x);if(storage)storage.set("k_orders",next);return next;});
    } else if(newStatus==="Cancelled"){
      if(!dlgCancelReason.trim()) return toast("Cancellation reason required","error");
      const updated={...order,status:"Cancelled",cancelReason:dlgCancelReason.trim()};
      setOrders(p=>{const next=p.map(x=>x.id===order.id?updated:x);if(storage)storage.set("k_orders",next);return next;});
    }
    setStatusDlg(null);setDlgDeliveryMethod("In Hand");setDlgTrackingId("");setDlgCancelReason("");
    toast("Order updated ✅");
  };

  const patch = (o,k,v) => {
    let updated = {...o,[k]:v};
    if(k==="paidAmount") {
      const paid = Number(v)||0; const bal = Math.max(0,(o.totalAmount||0)-paid);
      updated = {...updated,balanceAmount:bal,payment:bal===0?"Paid":paid===0?"Unpaid":"Partial"};
    }
    setOrders(p=>{
      const next = p.map(x=>x.id===o.id?updated:x);
      // Immediately persist to Supabase — critical for cross-device status sync
      if(storage) storage.set("k_orders", next);
      return next;
    });
  };

  let filtered = orders.filter(o=>{
    const q = search.toLowerCase();
    const match = !q||(o.customer||"").toLowerCase().includes(q)||(o.id||"").toLowerCase().includes(q)||(o.dressType||"").toLowerCase().includes(q);
    const sf = sFilter==="All"||o.status===sFilter;
    const bf = balFilter==="All"||(balFilter==="Has Balance"&&o.balanceAmount>0)||(balFilter==="Fully Paid"&&o.balanceAmount===0);
    return match&&sf&&bf;
  });

  return (
    <div>
      <SH title="Order Management" sub={`${orders.length} total orders`} action={canWrite?"New Order":undefined} onAction={()=>open(null)}/>
      <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap",alignItems:"center"}}>
        {["All","Pending","In Tailoring","Ready","Delivered","Cancelled"].map(s=><button key={s} onClick={()=>setSFilter(s)} style={{padding:"6px 14px",borderRadius:20,fontSize:12,fontWeight:600,border:`1.5px solid ${sFilter===s?C.wine:C.border}`,background:sFilter===s?C.wine:C.white,color:sFilter===s?C.white:C.inkL,cursor:"pointer"}}>{s}</button>)}
        <select value={balFilter} onChange={e=>setBalFilter(e.target.value)} style={{fontSize:12,fontWeight:600,border:`1.5px solid ${C.border}`,borderRadius:20,padding:"6px 14px",background:C.white,cursor:"pointer",color:C.inkL,outline:"none"}}>
          {["All","Has Balance","Fully Paid"].map(b=><option key={b}>{b}</option>)}
        </select>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…" style={{marginLeft:"auto",border:`1.5px solid ${C.border}`,borderRadius:8,padding:"6px 12px",fontSize:13,color:C.ink,outline:"none",background:C.cream,fontFamily:"inherit",minWidth:180}}/>
      </div>
      {/* Mobile: cards. Desktop: table */}
      {window.innerWidth<768?(
        <div style={{position:"relative"}}>
          {filtered.map(o=>(
            <MobileOrderCard key={o.id} o={o} canWrite={canWrite} canPatch={canPatch}
              patch={patch}
              onView={o=>setViewDlg(o)}
              onEdit={o=>open(o)}
              onDel={o=>setDel(o)}
              onBill={o=>setBillDlg({order:o,customer:customers.find(c=>c.id===o.customerId)})}
              onWa={o=>setWaDlg({order:o,customer:customers.find(c=>c.id===o.customerId)})}
            />
          ))}
          {filtered.length===0&&<div style={{textAlign:"center",padding:"40px 20px",color:C.muted,fontSize:13}}>No orders found.</div>}
          {canWrite&&<button className="kd-fab" onClick={()=>open(null)}>+</button>}
        </div>
      ):(
      <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden"}}>
        <DataTable cols={["Order ID","Customer","Type","Total","Paid","Balance","Status","Delivery","Tailoring","Actions"]} rows={filtered}
          renderRow={o=>(<>
            <TD bold><span style={{color:C.wine,cursor:"pointer",textDecoration:"underline dotted"}} onClick={()=>setViewDlg(o)}>{o.id}</span></TD>
            <TD bold>{o.customer}</TD><TD>{o.dressType}</TD>
            <TD bold>{fmtMoney(o.totalAmount)}</TD>
            <TD>{fmtMoney(o.paidAmount)}</TD>
            <td style={{padding:"11px 14px"}}><span style={{fontWeight:700,color:o.balanceAmount>0?C.red:C.green,fontSize:13}}>{fmtMoney(o.balanceAmount)}</span></td>
            <td style={{padding:"11px 14px"}}>{canPatch?<select value={o.status} onChange={e=>{
              const newStatus=e.target.value;
              if(newStatus==="Delivered"||newStatus==="Cancelled"){
                // Open proper dialog instead of window.prompt
                setDlgDeliveryMethod("In Hand");setDlgTrackingId("");setDlgCancelReason("");
                setStatusDlg({order:o,newStatus});
              } else {
                patch(o,"status",newStatus);
              }
            }} style={{border:`1px solid ${C.border}`,borderRadius:6,padding:"4px 8px",fontSize:12,background:C.cream,cursor:"pointer",fontFamily:"inherit",color:C.ink}}>{["Pending","In Tailoring","Ready","Delivered","Cancelled"].map(s=><option key={s}>{s}</option>)}</select>:<Badge label={o.status}/>}</td>
            <TD>{o.delivery||"—"}</TD>
            <td style={{padding:"11px 14px"}}>{canPatch?<select value={o.tailoring} onChange={e=>patch(o,"tailoring",e.target.value)} style={{border:`1px solid ${C.border}`,borderRadius:6,padding:"4px 8px",fontSize:12,background:C.cream,cursor:"pointer",fontFamily:"inherit",color:C.ink}}>{["Not Started","In Progress","Completed"].map(s=><option key={s}>{s}</option>)}</select>:<Badge label={o.tailoring}/>}</td>
            <TD><div style={{display:"flex",gap:4}}>
              {/* BUG FIX B: canWrite=false for Tailor, so Edit/Delete hidden. canPatch allows status dropdown */}
              {canWrite&&<><Btn small variant="secondary" onClick={()=>open(o)}>Edit</Btn><Btn small danger onClick={()=>setDel(o)}>Del</Btn></>}
              <Btn small variant="ghost" onClick={()=>setBillDlg({order:o,customer:customers.find(c=>c.id===o.customerId)})}>📋</Btn>
              <Btn small variant="wa" onClick={()=>setWaDlg({order:o,customer:customers.find(c=>c.id===o.customerId)})}>WA</Btn>
            </div></TD>
          </>)}
        />
      </div>
      )}

      {modal&&(
        <Modal title={modal==="add"?"Create New Order":"Edit Order"} onClose={()=>setModal(null)} onSave={save} wide>
          <div style={{display:"flex",flexWrap:"wrap",gap:14}}>
            {/* Customer with inline quick-add */}
            <div style={{flex:"1 1 100%"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                <label style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em"}}>Customer <span style={{color:C.red}}>*</span></label>
                <button onClick={()=>setShowQuickAdd(x=>!x)} style={{fontSize:12,fontWeight:600,color:C.wine,background:"none",border:"none",cursor:"pointer"}}>{showQuickAdd?"✕ Cancel":"+ New Customer?"}</button>
              </div>
              <select value={f.customerId} onChange={e=>F("customerId")(e.target.value)} style={{width:"100%",border:`1.5px solid ${C.border}`,borderRadius:8,padding:"9px 12px",fontSize:13,color:C.ink,background:C.cream,outline:"none",fontFamily:"inherit",cursor:"pointer"}}>
                <option value="">— Select Customer —</option>
                {customers.map(c=><option key={c.id} value={c.id}>{c.name} ({c.phone}){c.isVip?" ⭐":""}</option>)}
              </select>
              {showQuickAdd&&<div style={{background:"#F8FFF8",border:`1.5px solid ${C.green}`,borderRadius:10,padding:"14px",marginTop:10,display:"flex",flexDirection:"column",gap:10}}>
                <div style={{fontSize:12,fontWeight:700,color:C.green}}>+ Quick Add New Customer</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:10}}>
                  {[["Name *","name"],["Phone *","phone"],["WhatsApp","whatsapp"],["Email","email"]].map(([l,k])=>(
                    <div key={k} style={{flex:"1 1 calc(50% - 5px)"}}>
                      <label style={{fontSize:11,fontWeight:600,color:C.muted,display:"block",marginBottom:4}}>{l}</label>
                      <input value={qa[k]} onChange={e=>Qa(k)(e.target.value)} placeholder={l.replace(" *","")} style={{width:"100%",boxSizing:"border-box",border:`1.5px solid ${C.border}`,borderRadius:7,padding:"8px 10px",fontSize:13,color:C.ink,outline:"none",background:C.white,fontFamily:"inherit"}}/>
                    </div>
                  ))}
                </div>
                <Btn variant="green" onClick={quickAddCustomer}><span>+</span> Add & Select Customer</Btn>
              </div>}
            </div>
            <Inp label="Dress Type *" value={f.dressType} onChange={F("dressType")} required options={[{value:"",label:"— Select Type —"},...DRESS_TYPES.map(d=>({value:d,label:d}))]} half/>
            <Inp label="Product (Optional)" value={f.productId} onChange={F("productId")} options={[{value:"",label:"— None / Custom —"},...products.map(p=>({value:p.id,label:`${p.name} — ${fmtMoney(p.sellingPrice)}`}))]} half/>
            <Inp label="Quantity" type="number" value={f.qty} onChange={F("qty")} half/>
            {/* BUG FIX C: Delivery Date is mandatory */}
            <Inp label="Delivery Date *" type="date" value={f.delivery} onChange={F("delivery")} half required/>
            <Inp label="Total Order Amount (₹)" type="number" value={f.totalAmount} onChange={F("totalAmount")} required half note={selP?`Product price: ${fmtMoney(selP.sellingPrice)} × ${f.qty||1} = ${fmtMoney((selP.sellingPrice||0)*Math.max(1,Number(f.qty)||1))}`:""}/>
            {/* BUG FIX C: Paid Amount is mandatory */}
            <Inp label="Paid Amount (₹) *" type="number" value={f.paidAmount} onChange={F("paidAmount")} half required/>
            <div style={{flex:"1 1 100%",background:"#F8FFF8",border:`1px solid #A8D8BC`,borderRadius:10,padding:"12px 16px",display:"flex",gap:24,fontSize:13}}>
              <span>Total: <strong style={{color:C.ink}}>{fmtMoney(Number(f.totalAmount)||0)}</strong></span>
              <span>Paid: <strong style={{color:C.green}}>{fmtMoney(Number(f.paidAmount)||0)}</strong></span>
              <span>Balance: <strong style={{color:(Number(f.totalAmount)||0)-(Number(f.paidAmount)||0)>0?C.red:C.green}}>{fmtMoney(Math.max(0,(Number(f.totalAmount)||0)-(Number(f.paidAmount)||0)))}</strong></span>
            </div>
            <Inp label="Payment Method" value={f.method} onChange={F("method")} options={["Cash","UPI","Card","Bank Transfer","Cheque","Other"]} half/>{["UPI","Bank Transfer","Cheque","Other"].includes(f.method)&&<Inp label="Ref No." value={f.refNo||""} onChange={F("refNo")} placeholder={f.method==="UPI"?"UPI Ref":f.method==="Bank Transfer"?"UTR/NEFT":"Ref No."} half/>}
            {/* BUG FIX C: Order Status and Tailoring Status are mandatory */}
            <Inp label="Order Status *" value={f.status} onChange={F("status")} options={["Pending","In Tailoring","Ready","Delivered","Cancelled"]} half required/>
            <Inp label="Tailoring Status *" value={f.tailoring} onChange={F("tailoring")} options={["Not Started","In Progress","Completed"]} half required/>
            {/* Delivery method — shown only when status is Delivered */}
            {f.status==="Delivered"&&<>
              <Inp label="Delivery Method *" value={f.deliveryMethod||""} onChange={F("deliveryMethod")} options={[{value:"",label:"— Select —"},{value:"In Hand",label:"🤝 In Hand (Picked up)"},{value:"Courier",label:"🚚 Courier / Shipping"}]} half required/>
              {f.deliveryMethod==="Courier"&&<Inp label="Tracking ID *" value={f.trackingId||""} onChange={F("trackingId")} placeholder="e.g. DTDC123456, Blue Dart..." half required/>}
            </>}
            {/* Cancellation reason — shown only when status is Cancelled */}
            {f.status==="Cancelled"&&<Inp label="Cancellation Reason *" value={f.cancelReason||""} onChange={F("cancelReason")} options={[{value:"",label:"— Select Reason —"},{value:"Customer Request",label:"Customer Request"},{value:"Payment Issue",label:"Payment Issue"},{value:"Material Unavailable",label:"Material Unavailable"},{value:"Duplicate Order",label:"Duplicate Order"},{value:"Other",label:"Other"}]} half required/>}
            <Inp label="Urgency" value={f.urgency||"Normal"} onChange={F("urgency")} options={["Normal","Urgent","Express"]} half note="Express = same-day; Urgent = within 2 days"/>
            {/* FEATURE 6: Intelligent fields — Order Priority and Fabric Type */}
            <Inp label="Order Priority" value={f.priority||"Normal"} onChange={F("priority")} options={["Normal","High","VIP Rush"]} half note="VIP Rush = priority queue"/>
            <Inp label="Fabric Type" value={f.fabricType||""} onChange={F("fabricType")} placeholder="e.g. Silk, Cotton, Chiffon…" half/>
            {/* BUG FIX D: Measurements section is ALWAYS visible (not hidden behind toggle) */}
            <div style={{flex:"1 1 100%"}}>
              <div style={{fontSize:12,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:10}}>📐 Measurements for this Order (optional)</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:10,padding:"14px",background:C.creamy,borderRadius:10}}>
                {MEASURE_FIELDS.map(([label,key])=>(
                  <div key={key} style={{flex:"1 1 calc(25% - 8px)",minWidth:100}}>
                    <label style={{fontSize:11,fontWeight:600,color:C.muted,display:"block",marginBottom:4}}>{label} (in)</label>
                    <input type="number" step="0.5" value={f.measurements[key]||""} onChange={e=>FM(key)(e.target.value)} placeholder="0.0" style={{width:"100%",boxSizing:"border-box",border:`1.5px solid ${C.border}`,borderRadius:7,padding:"8px 10px",fontSize:13,color:C.ink,outline:"none",background:C.white,fontFamily:"inherit"}}/>
                  </div>
                ))}
              </div>
            </div>
            <Inp label="Notes" type="textarea" value={f.notes} onChange={F("notes")} placeholder="Special instructions…"/>
          </div>
        </Modal>
      )}

      {viewDlg&&(
        <Modal title={`${viewDlg.id} — Details`} onClose={()=>setViewDlg(null)} onSave={()=>setViewDlg(null)} saveLabel="Close">
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[["Customer",viewDlg.customer],["Dress Type",viewDlg.dressType],["Product",viewDlg.product],["Qty",viewDlg.qty],["Total",fmtMoney(viewDlg.totalAmount)],["Paid",fmtMoney(viewDlg.paidAmount)],["Balance",fmtMoney(viewDlg.balanceAmount)],["Payment",viewDlg.payment],["Status",viewDlg.status],["Tailoring",viewDlg.tailoring],["Delivery",viewDlg.delivery||"—"]].map(([k,v])=>(
              <div key={k} style={{background:C.creamy,borderRadius:10,padding:"11px 14px"}}><div style={{fontSize:10,color:C.muted,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em"}}>{k}</div><div style={{fontSize:14,fontWeight:600,color:k==="Balance"&&viewDlg.balanceAmount>0?C.red:C.ink,marginTop:4}}>{v}</div></div>
            ))}
          </div>
          {viewDlg.measurements&&Object.keys(viewDlg.measurements).filter(k=>viewDlg.measurements[k]).length>0&&(
            <div style={{marginTop:14}}>
              <div style={{fontSize:12,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:10}}>Measurements</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
                {MEASURE_FIELDS.map(([label,key])=>viewDlg.measurements[key]?<div key={key} style={{background:C.creamy,borderRadius:8,padding:"8px 10px",textAlign:"center"}}><div style={{fontSize:16,fontWeight:700,color:C.wine}}>{viewDlg.measurements[key]}"</div><div style={{fontSize:10,color:C.muted}}>{label}</div></div>:null)}
              </div>
            </div>
          )}
          {viewDlg.notes&&<div style={{marginTop:12,fontSize:13,color:C.muted,background:"#FDF8F2",borderRadius:8,padding:"10px 14px",borderLeft:`3px solid ${C.gold}`}}>📝 {viewDlg.notes}</div>}
        </Modal>
      )}

      {billDlg&&<BillModal order={billDlg.order} customer={billDlg.customer} onClose={()=>setBillDlg(null)}/>}
      {waDlg&&<WaNotifyDialog order={waDlg.order} customer={waDlg.customer} integrations={integrations} onClose={()=>setWaDlg(null)}/>}
      {del&&<Confirm msg={`Delete order "${del.id}"?`} onConfirm={()=>remove(del)} onClose={()=>setDel(null)}/>}

      {/* ── Status Change Dialog: Delivered / Cancelled ── */}
      {statusDlg&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
          <div style={{background:C.white,borderRadius:18,padding:28,width:"100%",maxWidth:420,boxShadow:"0 20px 60px rgba(0,0,0,0.25)"}}>
            <div style={{fontSize:17,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif",marginBottom:6}}>
              {statusDlg.newStatus==="Delivered"?"🎁 Mark as Delivered":"❌ Cancel Order"}
            </div>
            <div style={{fontSize:13,color:C.muted,marginBottom:20}}>
              Order {statusDlg.order.id} · {statusDlg.order.customer}
            </div>

            {statusDlg.newStatus==="Delivered"&&<>
              <div style={{marginBottom:14}}>
                <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Delivery Method *</div>
                <div style={{display:"flex",gap:10}}>
                  {["In Hand","Courier"].map(m=>(
                    <label key={m} style={{flex:1,display:"flex",gap:8,alignItems:"center",padding:"11px 14px",borderRadius:10,border:`2px solid ${dlgDeliveryMethod===m?C.green:C.border}`,background:dlgDeliveryMethod===m?"#E8FFF0":C.white,cursor:"pointer",fontSize:13,fontWeight:600,color:dlgDeliveryMethod===m?C.green:C.inkL}}>
                      <input type="radio" name="dlgMethod" checked={dlgDeliveryMethod===m} onChange={()=>setDlgDeliveryMethod(m)} style={{accentColor:C.green}}/>{m==="In Hand"?"🤝 In Hand":"🚚 Courier"}
                    </label>
                  ))}
                </div>
              </div>
              {dlgDeliveryMethod==="Courier"&&<div style={{marginBottom:14}}>
                <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:6}}>Tracking ID *</div>
                <input value={dlgTrackingId} onChange={e=>setDlgTrackingId(e.target.value)} placeholder="e.g. DTDC123456, BlueDart..." style={{width:"100%",boxSizing:"border-box",border:`1.5px solid ${C.border}`,borderRadius:8,padding:"9px 12px",fontSize:13,fontFamily:"inherit",outline:"none",background:C.cream}}/>
              </div>}
            </>}

            {statusDlg.newStatus==="Cancelled"&&<div style={{marginBottom:14}}>
              <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Cancellation Reason *</div>
              <div style={{display:"flex",flexDirection:"column",gap:7}}>
                {["Customer Request","Payment Issue","Material Unavailable","Duplicate Order","Other"].map(r=>(
                  <label key={r} style={{display:"flex",gap:8,alignItems:"center",padding:"9px 12px",borderRadius:8,border:`1.5px solid ${dlgCancelReason===r?C.red:C.border}`,background:dlgCancelReason===r?"#FFF0F0":C.white,cursor:"pointer",fontSize:13,color:dlgCancelReason===r?C.red:C.inkL,fontWeight:dlgCancelReason===r?700:400}}>
                    <input type="radio" name="dlgReason" checked={dlgCancelReason===r} onChange={()=>setDlgCancelReason(r)} style={{accentColor:C.red}}/>{r}
                  </label>
                ))}
              </div>
            </div>}

            <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:20}}>
              <button onClick={()=>setStatusDlg(null)} style={{padding:"9px 18px",borderRadius:8,border:`1.5px solid ${C.border}`,background:C.white,color:C.inkL,fontSize:13,fontWeight:600,cursor:"pointer"}}>Cancel</button>
              <button onClick={commitStatusChange} style={{padding:"9px 20px",borderRadius:8,border:"none",background:statusDlg.newStatus==="Delivered"?C.green:C.red,color:C.white,fontSize:13,fontWeight:700,cursor:"pointer"}}>
                {statusDlg.newStatus==="Delivered"?"✅ Confirm Delivered":"❌ Confirm Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── CUSTOMERS ────────────────────────────────────────────────────────────────
function Customers({customers,setCustomers,integrations,toast,canWrite}) {
  const [quickSend,setQuickSend]=useState(null);
  const [search,setSearch]=useState("");
  const [tagF,setTagF]=useState("All");
  const [modal,setModal]=useState(null);
  const [del,setDel]=useState(null);

  const blank={
    name:"",phone:"",whatsapp:"",email:"",address:"",birthday:"",anniversary:"",
    styles:"",colors:"",size:"",referredBy:"",notes:"",isVip:false,status:"Active",
    marketingSource:"",followUpDate:"",customerNotes:"",
    whatsapp_consent:false,   // stored for record keeping
    whatsapp_group_member:false,
    date_added_to_group:""
  };
  const [f,setF]=useState(blank);
  const F=k=>v=>setF(x=>({...x,[k]:v}));
  const open=c=>{setF(c?{...c}:blank);setModal(c?{edit:c}:"add");};
  const save=()=>{
    if(!f.name.trim()||!f.phone.trim()) return toast("Name and phone required","error");
    if(modal==="add") setCustomers(p=>[{...f,id:uid("C"),orders:0,spent:0},...p]);
    else setCustomers(p=>p.map(c=>c.id===modal.edit.id?{...c,...f}:c));
    toast(modal==="add"?"Customer added":"Customer updated");
    setModal(null);
  };
  const remove=c=>{setCustomers(p=>p.filter(x=>x.id!==c.id));setDel(null);toast("Customer deleted");};

  const filtered=customers.filter(c=>{
    const q=search.toLowerCase();
    const ok=!q||c.name.toLowerCase().includes(q)||c.phone.includes(q)||(c.email||"").toLowerCase().includes(q);
    const tag=c.isVip?"VIP":c.orders===0?"New":"Regular";
    const tagOk=tagF==="All"||tagF===tag||
      (tagF==="WA Consent"&&c.whatsapp_consent);
    return ok&&tagOk;
  });

  return(
    <div>
      <SH title="Customers" sub={`${customers.length} total customers`} action={canWrite?"+ Add Customer":undefined} onAction={()=>open(null)}/>

      {/* ── Search + Filter bar ── */}
      <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",marginBottom:2}}>
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Search name, phone or email…" style={{flex:1,minWidth:200,border:`1.5px solid ${C.border}`,borderRadius:8,padding:"8px 12px",fontSize:13,color:C.ink,outline:"none",background:C.cream,fontFamily:"inherit"}}/>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {[["All","All"],["VIP","⭐ VIP"],["Regular","Regular"],["New","New"],["WA Consent","📱 WA Consent"]].map(([v,l])=>(
              <button key={v} onClick={()=>setTagF(v)} style={{padding:"7px 14px",borderRadius:20,fontSize:12,fontWeight:600,border:`1.5px solid ${tagF===v?C.wine:C.border}`,background:tagF===v?C.wine:C.white,color:tagF===v?C.white:C.inkL,cursor:"pointer",whiteSpace:"nowrap"}}>{l}</button>
            ))}
          </div>
        </div>

        {/* ── Customer Table / Cards ── */}
        {window.innerWidth<768?null:<DataTable
          cols={["Name","Phone","Email","Tag","Orders","Spent","📱 WA","Status","Actions"]}
          rows={filtered}
          renderRow={c=>{
            const tag=c.isVip?"VIP":c.orders===0?"New":"Regular";
            // WA icon: green dot = gave consent, grey = no consent
            const waIcon=c.whatsapp_consent
              ?<span title="Consented to WhatsApp announcements" style={{color:"#25D366",fontSize:15}}>●</span>
              :<span title="No WhatsApp consent" style={{color:C.border,fontSize:15}}>●</span>;
            return(<>
              <TD bold>{c.name}</TD>
              <TD>{c.phone}</TD>
              <TD>{c.email||"—"}</TD>
              <td style={{padding:"11px 14px"}}><Badge label={tag}/></td>
              <TD>{c.orders}</TD>
              <TD bold>{fmtMoney(c.spent)}</TD>
              <td style={{padding:"11px 14px",textAlign:"center"}}>{waIcon}</td>
              <td style={{padding:"11px 14px"}}><Badge label={c.status}/></td>
              <td style={{padding:"11px 14px"}}>
                <div style={{display:"flex",gap:5,alignItems:"center"}}>
                  <button title="Send Message" onClick={()=>setQuickSend(c)} style={{padding:"4px 10px",borderRadius:6,fontSize:12,border:`1px solid ${C.border}`,background:C.cream,cursor:"pointer",color:C.inkL,fontWeight:600}}>💬</button>
                  {canWrite&&<>
                    <Btn small variant="ghost" title={c.isVip?"Remove VIP":"Mark as VIP"} onClick={()=>{setCustomers(p=>p.map(x=>x.id===c.id?{...x,isVip:!x.isVip}:x));toast(c.isVip?"VIP removed":"Marked VIP ⭐");}}>{c.isVip?"★":"☆"}</Btn>
                    <Btn small variant="secondary" onClick={()=>open(c)}>Edit</Btn>
                    <Btn small danger onClick={()=>setDel(c)}>Del</Btn>
                  </>}
                </div>
              </td>
            </>);
          }}
        />}
      </div>
      {window.innerWidth<768&&<div style={{marginTop:8}}>
        {filtered.map(c=>(
          <MobileCustomerCard key={c.id} c={c} canWrite={canWrite} integrations={{me:{phone:""}}}
            onEdit={c=>{open(c);}}
            onDel={c=>setDel(c)}
            onVip={c=>{setCustomers(p=>p.map(x=>x.id===c.id?{...x,isVip:!x.isVip}:x));toast(c.isVip?"VIP removed":"Marked VIP ⭐");}}
          />
        ))}
        {filtered.length===0&&<div style={{textAlign:"center",padding:"40px 20px",color:C.muted,fontSize:13}}>No customers found.</div>}
        {canWrite&&<button className="kd-fab" onClick={()=>open(null)}>+</button>}
      </div>}

      {/* ── Add / Edit Customer Modal ── */}
      {modal&&(
        <Modal title={modal==="add"?"Add New Customer":"Edit Customer"} onClose={()=>setModal(null)} onSave={save} wide>
          <div style={{display:"flex",flexDirection:"column",gap:18}}>

            {/* Section: Basic Info */}
            <div>
              <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:10}}>Basic Information</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:12}}>
                <Inp label="Full Name *" value={f.name} onChange={F("name")} required half/>
                <Inp label="Phone *" value={f.phone} onChange={F("phone")} required half/>
                <Inp label="WhatsApp Number" value={f.whatsapp} onChange={F("whatsapp")} half placeholder="If different from phone"/>
                <Inp label="Email" type="email" value={f.email} onChange={F("email")} half/>
                <Inp label="Address" value={f.address} onChange={F("address")}/>
              </div>
            </div>

            {/* Section: Personal Details */}
            <div>
              <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:10}}>Personal Details</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:12}}>
                <Inp label="Birthday" type="date" value={f.birthday} onChange={F("birthday")} half/>
                <Inp label="Anniversary" type="date" value={f.anniversary} onChange={F("anniversary")} half/>
                <Inp label="Preferred Styles" value={f.styles} onChange={F("styles")} placeholder="e.g. Sarees, Blouses" half/>
                <Inp label="Preferred Colors" value={f.colors} onChange={F("colors")} placeholder="e.g. Red, Gold" half/>
                <Inp label="Size" value={f.size} onChange={F("size")} placeholder="S / M / L / XL / Free size" half/>
                <Inp label="Referred By" value={f.referredBy||""} onChange={F("referredBy")} placeholder="Who referred this customer?" half/>
              </div>
            </div>

            {/* Section: Status & Source */}
            <div>
              <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:10}}>Status & Source</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center"}}>
                <Inp label="Status" value={f.status} onChange={F("status")} options={["Active","Inactive"]} half/>
                <Inp label="How did they find us?" value={f.marketingSource||""} onChange={F("marketingSource")} options={["","Instagram","WhatsApp Referral","Walk-in","Google","Facebook","Existing Customer","Event / Exhibition","Other"]} half/>
                <Inp label="Follow-up Date" type="date" value={f.followUpDate||""} onChange={F("followUpDate")} half note="Reminder to follow up"/>
                <div style={{display:"flex",alignItems:"center",gap:10,flex:"1 1 calc(50% - 6px)",paddingTop:18}}>
                  <input type="checkbox" id="vipChk" checked={!!f.isVip} onChange={e=>F("isVip")(e.target.checked)} style={{width:16,height:16,accentColor:C.gold,cursor:"pointer"}}/>
                  <label htmlFor="vipChk" style={{fontSize:13,fontWeight:600,color:C.inkL,cursor:"pointer"}}>⭐ Mark as VIP customer</label>
                </div>
              </div>
            </div>

            {/* Section: WhatsApp Consent */}
            <div style={{background:"#F0FFF4",border:"1px solid #BBF7D0",borderRadius:10,padding:"14px 16px"}}>
              <div style={{fontSize:11,fontWeight:700,color:"#166534",textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:10}}>📱 WhatsApp Consent</div>
              <label style={{display:"flex",alignItems:"flex-start",gap:10,cursor:"pointer"}}>
                <input type="checkbox" checked={!!f.whatsapp_consent} onChange={e=>F("whatsapp_consent")(e.target.checked)} style={{width:15,height:15,marginTop:2,accentColor:"#25D366",cursor:"pointer"}}/>
                <div>
                  <div style={{fontSize:13,fontWeight:600,color:"#166534"}}>Customer consents to receive WhatsApp announcements</div>
                  <div style={{fontSize:11,color:f.whatsapp_consent?"#15803D":"#6B7280",marginTop:3}}>
                    {f.whatsapp_consent?"✅ Consent recorded — shown as 🟢 in customer list":"No consent given — shown as ⚫ in customer list"}
                  </div>
                </div>
              </label>
            </div>

            {/* Section: Notes */}
            <div>
              <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:10}}>Notes</div>
              <Inp label="Internal Notes" type="textarea" value={f.customerNotes||""} onChange={F("customerNotes")} placeholder="Preferences, special requests, past issues…"/>
            </div>

          </div>
        </Modal>
      )}

      {del&&<Confirm msg={`Delete "${del.name}"? This cannot be undone.`} onConfirm={()=>remove(del)} onClose={()=>setDel(null)}/>}
      {quickSend&&<QuickSendDialog customer={quickSend} integrations={integrations} onClose={()=>setQuickSend(null)} toast={toast}/>}
    </div>
  );
}

// ── INVENTORY (renamed fields) ────────────────────────────────────────────────
function Inventory({products,setProducts,toast,canWrite,storage}) {
  const [modal,setModal]=useState(null);const [del,setDel]=useState(null);const [catF,setCatF]=useState("All");const [search,setSearch]=useState("");
  const blank={productCode:"",name:"",category:"Saree",supplier:"",manufacturingCost:"",sellingPrice:"",fabric:"",color:"",size:"",stock:"0",lowAt:"5",tags:"",description:"",season:"",reorderQty:""};
  const [f,setF]=useState(blank);const F=k=>v=>setF(x=>({...x,[k]:v}));
  const open=p=>{setF(p?{...p,manufacturingCost:String(p.manufacturingCost),sellingPrice:String(p.sellingPrice),stock:String(p.stock),lowAt:String(p.lowAt),season:p.season||"",reorderQty:String(p.reorderQty||"")}:blank);setModal(p?{edit:p}:"add");};
  const save=()=>{
    // All fields mandatory
    if(!f.name.trim()) return toast("Product Name is required","error");
    if(!f.productCode.trim()) return toast("Product Code is required","error");
    if(!f.supplier.trim()) return toast("Supplier is required","error");
    if(!f.fabric.trim()) return toast("Fabric is required","error");
    if(!f.color.trim()) return toast("Color is required","error");
    if(!f.size.trim()) return toast("Size is required","error");
    if(f.manufacturingCost===""||f.manufacturingCost===null) return toast("Manufacturing Cost is required","error");
    if(!f.sellingPrice||Number(f.sellingPrice)<=0) return toast("Selling Price is required","error");
    if(!f.description.trim()) return toast("Description is required","error");
    const rec={...f,manufacturingCost:Number(f.manufacturingCost),sellingPrice:Number(f.sellingPrice),stock:Number(f.stock),lowAt:Number(f.lowAt),reorderQty:Number(f.reorderQty||0)};
    if(modal==="add")setProducts(p=>[{...rec,id:uid("P")},...p]);
    else setProducts(p=>p.map(x=>x.id===modal.edit.id?{...x,...rec}:x));
    toast("Product saved");setModal(null);
  };
  const remove=p=>{setProducts(x=>x.filter(q=>q.id!==p.id));setDel(null);toast("Deleted");};
  const adj=(p,d)=>setProducts(x=>x.map(q=>q.id===p.id?{...q,stock:Math.max(0,q.stock+d)}:q));
  const allCats=["All",...PRODUCT_CATEGORIES];
  const filtered=products.filter(p=>(catF==="All"||p.category===catF)&&(!search||(p.name||"").toLowerCase().includes(search.toLowerCase())||(p.productCode||"").toLowerCase().includes(search.toLowerCase())));
  const margin = p => p.sellingPrice&&p.manufacturingCost?Math.round(((p.sellingPrice-p.manufacturingCost)/p.sellingPrice)*100):0;
  return(
    <div>
      <SH title="Inventory" sub="Products and stock management" action={canWrite?"Add Product":undefined} onAction={()=>open(null)}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:18}}>
        {[["✅ In Stock",products.filter(p=>p.stock>p.lowAt).length,C.green,C.greenL,"#A8D8BC"],["⚠ Low Stock",products.filter(p=>p.stock>0&&p.stock<=p.lowAt).length,C.amber,C.amberL,"#E8C070"],["❌ Out of Stock",products.filter(p=>p.stock===0).length,C.red,C.redL,"#F5A0A0"]].map(([l,v,c,bg,b])=>(
          <div key={l} style={{background:bg,border:`1px solid ${b}`,borderRadius:12,padding:"16px 20px"}}><div style={{fontSize:26,fontWeight:700,color:c,fontFamily:"Georgia,serif"}}>{v}</div><div style={{fontSize:13,color:c,fontWeight:600,marginTop:2}}>{l}</div></div>
        ))}
      </div>
      <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
        {allCats.map(c=><button key={c} onClick={()=>setCatF(c)} style={{padding:"6px 13px",borderRadius:20,fontSize:12,fontWeight:600,border:`1.5px solid ${catF===c?C.wine:C.border}`,background:catF===c?C.wine:C.white,color:catF===c?C.white:C.inkL,cursor:"pointer"}}>{c}</button>)}
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…" style={{marginLeft:"auto",border:`1.5px solid ${C.border}`,borderRadius:8,padding:"6px 12px",fontSize:13,color:C.ink,outline:"none",background:C.cream,fontFamily:"inherit",minWidth:180}}/>
      </div>
      <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden"}}>
        {window.innerWidth>=768&&<DataTable cols={["Product Code","Name","Category","Mfg Cost","Selling Price","Margin","Stock","Status","Actions"]} rows={filtered}
          renderRow={p=>(<>
            <TD bold>{p.productCode}</TD><TD bold>{p.name}</TD><TD>{p.category}</TD>
            <TD>{fmtMoney(p.manufacturingCost)}</TD><TD bold>{fmtMoney(p.sellingPrice)}</TD>
            <TD>{margin(p)}%</TD>
            <td style={{padding:"11px 14px"}}><div style={{display:"flex",alignItems:"center",gap:6}}>
              {canWrite&&<button onClick={()=>adj(p,-1)} style={{width:24,height:24,borderRadius:6,border:`1px solid ${C.border}`,background:C.cream,cursor:"pointer",fontWeight:700,fontSize:14,display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>}
              <span style={{fontWeight:700,color:p.stock===0?C.red:p.stock<=p.lowAt?C.amber:C.green,minWidth:26,textAlign:"center"}}>{p.stock}</span>
              {canWrite&&<button onClick={()=>adj(p,1)} style={{width:24,height:24,borderRadius:6,border:`1px solid ${C.border}`,background:C.cream,cursor:"pointer",fontWeight:700,fontSize:14,display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>}
            </div></td>
            <td style={{padding:"11px 14px"}}><Badge label={stockStatus(p)}/></td>
            <TD><div style={{display:"flex",gap:5}}>{canWrite&&<><Btn small variant="secondary" onClick={()=>open(p)}>Edit</Btn><Btn small danger onClick={()=>setDel(p)}>Del</Btn></>}</div></TD>
          </>)}
        />}
      </div>
      {window.innerWidth<768&&<div style={{marginTop:8}}>
        {filtered.map(p=>(
          <MobileProductCard key={p.id} p={p} canWrite={canWrite}
            onEdit={p=>open(p)} onDel={p=>setDel(p)}
            onAdj={(p,d)=>{setProducts(prev=>{const next=prev.map(x=>x.id===p.id?{...x,stock:Math.max(0,(x.stock||0)+d)}:x);storage&&storage.set("k_products",next);return next;});}}
          />
        ))}
        {filtered.length===0&&<div style={{textAlign:"center",padding:"40px 20px",color:C.muted,fontSize:13}}>No products found.</div>}
        {canWrite&&<button className="kd-fab" onClick={()=>open(null)}>+</button>}
      </div>}
      {modal&&(<Modal title={modal==="add"?"Add Product":"Edit Product"} onClose={()=>setModal(null)} onSave={save} wide>
        <div style={{background:C.amberL,border:`1px solid #E8C070`,borderRadius:8,padding:"9px 14px",marginBottom:4,fontSize:12,color:C.amber}}>
          ✦ All fields marked with <span style={{color:C.red,fontWeight:700}}>*</span> are required
        </div>
        <div style={{display:"flex",flexWrap:"wrap",gap:14}}>
          <Inp label="Product Name *" value={f.name} onChange={F("name")} required half/>
          <Inp label="Product Code *" value={f.productCode} onChange={F("productCode")} required half/>
          <Inp label="Category *" value={f.category} onChange={F("category")} options={PRODUCT_CATEGORIES} half/>
          <Inp label="Supplier *" value={f.supplier} onChange={F("supplier")} required half/>
          <Inp label="Fabric *" value={f.fabric} onChange={F("fabric")} required half/>
          <Inp label="Color *" value={f.color} onChange={F("color")} required half/>
          <Inp label="Size *" value={f.size} onChange={F("size")} required half/>
          <Inp label="Manufacturing Cost (₹) *" type="number" value={f.manufacturingCost} onChange={F("manufacturingCost")} required half/>
          <Inp label="Selling Price (₹) *" type="number" value={f.sellingPrice} onChange={F("sellingPrice")} required half/>
          <Inp label="Stock Qty" type="number" value={f.stock} onChange={F("stock")} half/>
          <Inp label="Low Stock Threshold" type="number" value={f.lowAt} onChange={F("lowAt")} half/>
          <Inp label="Tags / Keywords" value={f.tags||""} onChange={F("tags")} placeholder="handloom, bridal, silk" half/>
          <Inp label="Season / Occasion" value={f.season||""} onChange={F("season")} options={["","All Season","Wedding","Festive","Casual","Summer","Winter","Bridal"]} half/>
          <Inp label="Description *" value={f.description||""} onChange={F("description")} placeholder="Short description of item" required half/>
          <Inp label="Reorder Qty" type="number" value={f.reorderQty||""} onChange={F("reorderQty")} placeholder="Qty to reorder when low" half note="Suggested reorder quantity"/>
          {f.manufacturingCost&&f.sellingPrice&&<div style={{flex:"1 1 100%",background:C.greenL,border:`1px solid #A8D8BC`,borderRadius:8,padding:"10px 14px",fontSize:13}}>
            Profit margin: <strong style={{color:C.green}}>{margin({manufacturingCost:Number(f.manufacturingCost),sellingPrice:Number(f.sellingPrice)})}%</strong> — Profit per unit: <strong style={{color:C.green}}>{fmtMoney(Number(f.sellingPrice)-Number(f.manufacturingCost))}</strong>
          </div>}
        </div>
      </Modal>)}
      {del&&<Confirm msg={`Delete "${del.name}"?`} onConfirm={()=>remove(del)} onClose={()=>setDel(null)}/>}
    </div>
  );
}

// ── STAFF / TEAM ─────────────────────────────────────────────────────────────
function Staff({staff:staffRaw,setStaff,users:usersRaw,setUsers,roles:rolesRaw,setRoles,toast,canWrite,currentUser}) {
  const staff=staffRaw||[];const users=usersRaw||[];const roles=rolesRaw||[];
  const [modal,setModal]=useState(null);
  const [del,setDel]=useState(null);
  const [f,setF]=useState({});
  const F=k=>v=>setF(x=>({...x,[k]:v}));
  const open=s=>{setF(s?{...s}:{name:"",role:"Admin",phone:"",email:"",joined:todayStr,status:"Active"});setModal(s?{edit:s}:"add");};
  const save=()=>{if(!f.name.trim())return toast("Name required","error");if(modal==="add")setStaff(p=>[{...f,id:uid("S")},...p]);else setStaff(p=>p.map(s=>s.id===modal.edit.id?{...s,...f}:s));toast(modal==="add"?"Staff added":"Staff updated");setModal(null);};
  const remove=s=>{setStaff(p=>p.filter(x=>x.id!==s.id));setDel(null);toast("Staff removed");};
  const isAdm=roles.find(r=>r.id===currentUser?.roleId)?.name==="Admin";
  const MODS=["dashboard","customers","orders","inventory","staff","marketing","reports","users"];
  const PERMS=["none","read","write"];
  const blankU={name:"",username:"",email:"",password:"",roleId:"R002",status:"Active"};
  const [uf,setUf]=useState(blankU);
  const UF=k=>v=>setUf(x=>({...x,[k]:v}));
  const [uMod,setUMod]=useState(null);
  const [uDel,setUDel]=useState(null);
  const [roleMod,setRoleMod]=useState(null);
  const [rf,setRf]=useState({name:"",permissions:{dashboard:"read",customers:"read",orders:"read",inventory:"none",staff:"none",marketing:"none",reports:"read",users:"none"}});
  const RP=k=>v=>setRf(x=>({...x,permissions:{...x.permissions,[k]:v}}));
  const [pwMod,setPwMod]=useState(false);
  const [chgFor,setChgFor]=useState(null);
  const [newPw,setNewPw]=useState({old:"",pw:"",pw2:""});
  const [sTab,setSTab]=useState("staff");
  const openU=u=>{setUf(u?{...u}:blankU);setUMod(u?{edit:u}:"add");};
  const saveU=()=>{
    if(!uf.name.trim()||!uf.username.trim())return toast("Name & username required","error");
    if(uMod==="add"&&!uf.password.trim())return toast("Password required for new user","error");
    const role=roles.find(r=>r.id===uf.roleId);
    const rec={...uf,roleName:role?.name||"Staff"};
    if(uMod==="add"){
      setUsers(p=>[{...rec,id:uid("U"),pwChanged:todayStr},...p]);
    }else{
      const existing=uMod.edit;
      const merged={...existing,...rec};
      if(!uf.password.trim())merged.password=existing.password; // keep old pw if blank
      setUsers(p=>p.map(u=>u.id===existing.id?merged:u));
    }
    toast(uMod==="add"?"User created — they can now log in":"User updated");setUMod(null);
  };
  const removeU=u=>{setUsers(p=>p.filter(x=>x.id!==u.id));setUDel(null);toast("User removed");};
  const openRole=r=>{setRf(r?{...r,permissions:{...r.permissions}}:{name:"",permissions:{dashboard:"read",customers:"read",orders:"read",inventory:"none",staff:"none",marketing:"none",reports:"read",users:"none"}});setRoleMod(r?{edit:r}:"add");};
  const saveRole=()=>{if(!rf.name.trim())return toast("Role name required","error");if(roleMod==="add")setRoles(p=>[{...rf,id:uid("R")},...p]);else setRoles(p=>p.map(r=>r.id===roleMod.edit.id?{...r,...rf}:r));toast("Role saved");setRoleMod(null);};
  const openPw=u=>{setChgFor(u);setNewPw({old:"",pw:"",pw2:""});setPwMod(true);};
  const isSelf=chgFor&&currentUser&&chgFor.id===currentUser.id;
  const savePw=()=>{
    if(!newPw.pw.trim())return toast("New password required","error");
    if(newPw.pw!==newPw.pw2)return toast("Passwords do not match","error");
    if(isSelf&&newPw.old!==chgFor.password)return toast("Current password incorrect","error");
    setUsers(p=>p.map(u=>u.id===chgFor.id?{...u,password:newPw.pw,pwChanged:todayStr}:u));
    toast("Password updated ✓");setPwMod(false);
  };
  return(
    <div>
      <SH title="Team & Users" sub={`${staff.length} staff · ${users.length} system users`} action={sTab==="staff"&&canWrite?"Add Staff":sTab==="users"&&isAdm?"Add User":undefined} onAction={()=>sTab==="staff"?open(null):openU(null)}/>
      <div style={{display:"flex",gap:8,marginBottom:18}}>{[["staff","👥 Staff Members"],["users","🔑 System Users"],["roles","🛡 Roles & Permissions"]].map(([id,label])=><button key={id} onClick={()=>setSTab(id)} style={{padding:"9px 20px",borderRadius:10,fontSize:13,fontWeight:600,border:`2px solid ${sTab===id?C.wine:C.border}`,background:sTab===id?C.wine:C.white,color:sTab===id?C.white:C.inkL,cursor:"pointer",fontFamily:"inherit"}}>{label}</button>)}</div>
      {sTab==="staff"&&<div>
        <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",marginBottom:18}}>
          <DataTable cols={["Name","Role","Phone","Email","Joined","Status","Has Login","Actions"]} rows={staff} renderRow={s=>{const lu=users.find(u=>u.email===s.email);return(<><TD bold>{s.name}</TD><td style={{padding:"11px 14px"}}><Badge label={s.role}/></td><TD>{s.phone||"—"}</TD><TD>{s.email}</TD><TD>{s.joined}</TD><td style={{padding:"11px 14px"}}><Badge label={s.status}/></td><td style={{padding:"11px 14px"}}>{lu?<span style={{fontSize:11,background:C.greenL,color:C.green,padding:"3px 8px",borderRadius:10,fontWeight:700}}>✓ Linked</span>:<span style={{fontSize:11,color:C.muted}}>No login</span>}</td><TD><div style={{display:"flex",gap:5}}>{canWrite&&<><Btn small variant="secondary" onClick={()=>open(s)}>Edit</Btn><Btn small variant="danger" onClick={()=>setDel(s)}>Del</Btn></>}</div></TD></>);}}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:12}}>
          {roles.map(r=>(
            <div key={r.id} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:12,padding:18}}>
              <div style={{fontSize:14,fontWeight:700,color:C.inkL,fontFamily:"Georgia,serif"}}>{r.name}</div>
              <div style={{fontSize:22,fontWeight:700,color:C.wine,margin:"8px 0",fontFamily:"Georgia,serif"}}>{staff.filter(s=>s.role===r.name).length} <span style={{fontSize:13,fontWeight:400,color:C.muted}}>members</span></div>
              <div style={{display:"flex",flexWrap:"wrap",gap:4,marginTop:8}}>{Object.entries(r.permissions).filter(([,v])=>v!=="none").map(([k,v])=><span key={k} style={{fontSize:10,padding:"2px 8px",borderRadius:10,background:v==="write"?C.greenL:C.blueL,color:v==="write"?C.green:C.blue,fontWeight:600}}>{k}: {v}</span>)}</div>
            </div>
          ))}
        </div>
      </div>}
      {sTab==="users"&&isAdm&&<div>
        <div style={{background:C.blueL,border:`1px solid #A0B8E0`,borderRadius:10,padding:"10px 16px",marginBottom:14,fontSize:13,color:C.blue}}>
          💡 <b>System Users</b> have login access to the CRM. Each user logs in with their <b>Username</b> and password. Create an account for each staff member who needs access.
        </div>
        <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",marginBottom:14}}>
          <DataTable cols={["Name","Username","Role","Status","Last Reset","Actions"]} rows={users} renderRow={u=>(<><TD bold>{u.name}</TD><TD>{u.username||u.email}</TD><td style={{padding:"11px 14px"}}><Badge label={u.roleName||"—"}/></td><td style={{padding:"11px 14px"}}><Badge label={u.status||"Active"}/></td><TD>{u.pwChanged||"—"}</TD><TD><div style={{display:"flex",gap:5,flexWrap:"wrap"}}><Btn small variant="secondary" onClick={()=>openU(u)}>✏ Edit</Btn><Btn small variant="purple" onClick={()=>openPw(u)}>🔑 Password</Btn><Btn small variant="danger" onClick={()=>setUDel(u)}>Del</Btn></div></TD></>)}/>
        </div>
        {uMod&&<Modal title={uMod==="add"?"New User Account":"Edit User Account"} subtitle="Grant CRM login access" onClose={()=>setUMod(null)} onSave={saveU} wide>
          <div style={{display:"flex",flexWrap:"wrap",gap:14}}>
            <Inp label="Full Name" value={uf.name} onChange={UF("name")} required half/>
            <Inp label="Username (Login ID)" value={uf.username} onChange={UF("username")} required half/>
            <Inp label="Password" type="password" value={uf.password} onChange={UF("password")} required={uMod==="add"} note={uMod==="add"?"Required for new user":"Leave blank to keep current password"} half/>
            <Inp label="Role" value={uf.roleId} onChange={UF("roleId")} options={roles.map(r=>({value:r.id,label:r.name}))} half/>
            <Inp label="Status" value={uf.status||"Active"} onChange={UF("status")} options={["Active","Inactive"]} half/>
          </div>
        </Modal>}
        {uDel&&<Confirm msg={`Remove user "${uDel.name}"? They will lose login access.`} onConfirm={()=>removeU(uDel)} onClose={()=>setUDel(null)}/>}
      </div>}
      {sTab==="users"&&!isAdm&&<div style={{padding:40,textAlign:"center",color:C.muted,fontSize:14}}>🔒 Admin access required to manage system users</div>}
      {sTab==="roles"&&isAdm&&<div>
        <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}><Btn onClick={()=>openRole(null)}>+ New Role</Btn></div>
        {roles.map(r=>(
          <div key={r.id} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,padding:20,marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={{fontSize:15,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif"}}>{r.name}</div>
              <div style={{display:"flex",gap:8}}><Btn small variant="secondary" onClick={()=>openRole(r)}>Edit</Btn>{!["R001","R002","R003"].includes(r.id)&&<Btn small variant="danger" onClick={()=>setRoles(p=>p.filter(x=>x.id!==r.id))}>Del</Btn>}</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))",gap:8}}>
              {MODS.map(m=>(
                <div key={m} style={{background:C.creamy,borderRadius:8,padding:"8px 10px"}}>
                  <div style={{fontSize:10,color:C.muted,fontWeight:700,textTransform:"uppercase",marginBottom:4}}>{m}</div>
                  <Badge label={(r.permissions[m]||"none").toUpperCase()}/>
                </div>
              ))}
            </div>
          </div>
        ))}
        {roleMod&&<Modal title={roleMod==="add"?"New Role":"Edit Role"} onClose={()=>setRoleMod(null)} onSave={saveRole} wide>
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            <Inp label="Role Name" value={rf.name} onChange={v=>setRf(x=>({...x,name:v}))} required/>
            <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",marginTop:4}}>Permissions per Module</div>
            {MODS.map(m=>(
              <div key={m} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 14px",background:C.creamy,borderRadius:10}}>
                <span style={{fontSize:13,fontWeight:600,color:C.inkL,textTransform:"capitalize",minWidth:90}}>{m}</span>
                <div style={{display:"flex",gap:12}}>{PERMS.map(p=><label key={p} style={{display:"flex",alignItems:"center",gap:5,fontSize:12,cursor:"pointer",color:rf.permissions[m]===p?C.wine:C.inkL,fontWeight:rf.permissions[m]===p?700:400}}><input type="radio" name={`pm-${m}`} value={p} checked={rf.permissions[m]===p} onChange={()=>RP(m)(p)} style={{accentColor:C.wine}}/>{p}</label>)}</div>
              </div>
            ))}
          </div>
        </Modal>}
      </div>}
      {sTab==="roles"&&!isAdm&&<div style={{padding:40,textAlign:"center",color:C.muted,fontSize:14}}>🔒 Admin access required to manage roles</div>}
      {pwMod&&<Modal title="Manage Password" subtitle={`User: ${chgFor?.name}`} onClose={()=>setPwMod(false)} onSave={savePw} saveLabel="Update Password">
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{fontSize:13,background:C.creamy,padding:"12px 16px",borderRadius:10,display:"flex",gap:10,alignItems:"center"}}>
            <span style={{fontSize:20}}>🔑</span>
            <div><b style={{color:C.ink}}>{chgFor?.name}</b><br/><span style={{color:C.muted,fontSize:12}}>{chgFor?.email}</span></div>
          </div>
          {!isAdm||isSelf?<Inp label="Current Password" type="password" value={newPw.old} onChange={v=>setNewPw(x=>({...x,old:v}))} note="Required to verify identity"/>:
            <div style={{background:C.amberL,border:`1px solid #E8C070`,borderRadius:8,padding:"10px 14px",fontSize:12,color:C.amber}}>⚡ Admin override — you can reset without the current password.</div>}
          <Inp label="New Password" type="password" value={newPw.pw} onChange={v=>setNewPw(x=>({...x,pw:v}))} required/>
          <Inp label="Confirm New Password" type="password" value={newPw.pw2} onChange={v=>setNewPw(x=>({...x,pw2:v}))} required/>
        </div>
      </Modal>}
      {modal&&(<Modal title={modal==="add"?"Add Staff":"Edit Staff"} onClose={()=>setModal(null)} onSave={save}>
        <div style={{display:"flex",flexWrap:"wrap",gap:14}}>
          <Inp label="Name" value={f.name} onChange={F("name")} required half/>
          <Inp label="Role" value={f.role} onChange={F("role")} options={roles.map(r=>r.name)} half/>
          <Inp label="Phone" value={f.phone} onChange={F("phone")} half/>
          <Inp label="Email" type="email" value={f.email} onChange={F("email")} half/>
          <Inp label="Joined" type="date" value={f.joined} onChange={F("joined")} half/>
          <Inp label="Status" value={f.status} onChange={F("status")} options={["Active","Inactive","On Leave"]} half/>
        </div>
      </Modal>)}
      {del&&<Confirm msg={`Remove "${del.name}" from staff?`} onConfirm={()=>remove(del)} onClose={()=>setDel(null)}/>}
    </div>
  );
}

// ── REPORTS ──────────────────────────────────────────────────────────────────

// ── DATA MIGRATION / IMPORT MODAL ────────────────────────────────────────────
function DataImportModal({onClose, onImport}) {
  const OLD_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw8YIVCtANgET3OQiLhQU23d98GpK1gv4Kj5SS39y7LNGIz5D6I0IxEapvI9EwyvGY/exec";
  const [step, setStep] = useState("idle"); // idle | fetching | mapping | importing | done | error
  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState("");
  const [importedCounts, setImportedCounts] = useState({});
  const [errMsg, setErrMsg] = useState("");

  // ── Detect columns and map to CRM fields ─────────────────────
  const mapSheetData = (raw) => {
    const result = { customers: [], orders: [], products: [], staff: [] };
    const keys = Object.keys(raw);

    keys.forEach(sheetName => {
      const { headers, rows } = raw[sheetName];
      const h = headers.map(x => String(x).toLowerCase().trim());

      // ── Detect sheet type by its column headers ──
      const isOrders    = h.some(x => x.includes("dress") || x.includes("tailor") || x.includes("delivery") || x.includes("order"));
      const isCustomers = h.some(x => x.includes("phone") || x.includes("customer") || x.includes("name")) && !isOrders;
      const isInventory = h.some(x => x.includes("stock") || x.includes("sku") || x.includes("price") || x.includes("product code"));
      const isStaff     = h.some(x => x.includes("role") || x.includes("joining") || x.includes("employee"));

      const col = (aliases) => {
        for (const a of aliases) {
          const idx = h.findIndex(x => x.includes(a));
          if (idx !== -1) return headers[idx];
        }
        return null;
      };

      if (isOrders) {
        const nameC    = col(["customer","name","client"]);
        const dressC   = col(["dress","type","item","category"]);
        const totalC   = col(["total","amount","price","cost"]);
        const paidC    = col(["paid","advance","deposit"]);
        const balC     = col(["balance","due","pending","remaining"]);
        const statusC  = col(["status"]);
        const delC     = col(["delivery","deliver date","date"]);
        const notesC   = col(["notes","remark","comment"]);
        const idC      = col(["id","ref","order no","order id","sr"]);
        const tailorC  = col(["tailoring","tailor status","work status"]);
        const methodC  = col(["method","payment mode","mode"]);

        rows.forEach((r, i) => {
          const total   = parseFloat(String(r[totalC]||"0").replace(/[₹,\s]/g,"")) || 0;
          const paid    = parseFloat(String(r[paidC] ||"0").replace(/[₹,\s]/g,"")) || 0;
          const bal     = balC ? (parseFloat(String(r[balC]||"0").replace(/[₹,\s]/g,""))||0) : Math.max(0, total - paid);
          const payment = bal === 0 ? "Paid" : paid === 0 ? "Unpaid" : "Partial";
          const rawDel  = r[delC] || "";
          let delivery  = "";
          if (rawDel) {
            const d = new Date(rawDel);
            if (!isNaN(d)) delivery = d.toISOString().split("T")[0];
            else delivery = String(rawDel).trim();
          }
          const rawId = r[idC] ? String(r[idC]).trim() : "";
          const n = new Date(); 
          const ordId = rawId || `ORD-${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(1000+i)}`;
          result.orders.push({
            id:             ordId,
            customer:       r[nameC]  ? String(r[nameC]).trim()  : "",
            customerId:     "",
            dressType:      r[dressC] ? String(r[dressC]).trim() : "",
            qty:            1,
            totalAmount:    total,
            paidAmount:     paid,
            balanceAmount:  bal,
            payment,
            method:         r[methodC] ? String(r[methodC]).trim() : "Cash",
            status:         r[statusC] ? String(r[statusC]).trim() : "Pending",
            tailoring:      r[tailorC] ? String(r[tailorC]).trim() : "Not Started",
            delivery,
            notes:          r[notesC]  ? String(r[notesC]).trim()  : "",
            urgency:        "Normal",
            measurements:   {},
            createdAt:      new Date().toISOString(),
          });
        });
      } else if (isInventory) {
        const nameC  = col(["name","item","product"]);
        const codeC  = col(["code","sku","product code"]);
        const catC   = col(["category","type"]);
        const mfgC   = col(["manufacturing","cost","mfg","purchase"]);
        const sellC  = col(["selling","price","sale","mrp"]);
        const stockC = col(["stock","qty","quantity"]);
        const lowC   = col(["low","min","reorder","alert"]);
        const supC   = col(["supplier","vendor","from"]);

        rows.forEach(r => {
          result.products.push({
            id:               uid("P"),
            productCode:      r[codeC]  ? String(r[codeC]).trim()  : uid("SKU"),
            name:             r[nameC]  ? String(r[nameC]).trim()  : "Imported Item",
            category:         r[catC]   ? String(r[catC]).trim()   : "Other",
            supplier:         r[supC]   ? String(r[supC]).trim()   : "",
            manufacturingCost:parseFloat(String(r[mfgC]||"0").replace(/[₹,\s]/g,""))||0,
            sellingPrice:     parseFloat(String(r[sellC]||"0").replace(/[₹,\s]/g,""))||0,
            stock:            parseInt(String(r[stockC]||"0"))||0,
            lowAt:            parseInt(String(r[lowC]||"5"))||5,
            tags:             "",
            description:      "",
          });
        });
      } else if (isStaff) {
        const nameC   = col(["name","employee","staff"]);
        const roleC   = col(["role","designation","position"]);
        const phoneC  = col(["phone","mobile","contact"]);
        const emailC  = col(["email","mail"]);
        const joinC   = col(["join","date","from","start"]);
        const statusC = col(["status","active"]);

        rows.forEach(r => {
          result.staff.push({
            id:     uid("S"),
            name:   r[nameC]  ? String(r[nameC]).trim()  : "",
            role:   r[roleC]  ? String(r[roleC]).trim()  : "Staff",
            phone:  r[phoneC] ? String(r[phoneC]).trim() : "",
            email:  r[emailC] ? String(r[emailC]).trim() : "",
            joined: r[joinC]  ? String(r[joinC]).trim()  : todayStr,
            status: r[statusC]? String(r[statusC]).trim(): "Active",
          });
        });
      } else if (isCustomers) {
        const nameC  = col(["name","customer","client","full name"]);
        const phoneC = col(["phone","mobile","contact","number"]);
        const waC    = col(["whatsapp","wa","wapp"]);
        const emailC = col(["email","mail"]);
        const addrC  = col(["address","addr","location"]);
        const vipC   = col(["vip","premium"]);
        const notesC = col(["notes","remark","comment"]);
        const statusC= col(["status"]);

        rows.forEach(r => {
          const name = r[nameC] ? String(r[nameC]).trim() : "";
          if (!name) return;
          result.customers.push({
            id:       uid("C"),
            name,
            phone:    r[phoneC]? String(r[phoneC]).trim(): "",
            whatsapp: r[waC]   ? String(r[waC]).trim()   : (r[phoneC]?String(r[phoneC]).trim():""),
            email:    r[emailC]? String(r[emailC]).trim(): "",
            address:  r[addrC] ? String(r[addrC]).trim() : "",
            isVip:    r[vipC]  ? String(r[vipC]).toLowerCase().includes("y")||String(r[vipC])==="1" : false,
            notes:    r[notesC]? String(r[notesC]).trim(): "",
            status:   r[statusC]?String(r[statusC]).trim():"Active",
            orders:   0,
            spent:    0,
          });
        });
      }
    });

    // Link customer IDs to orders
    result.orders = result.orders.map(o => {
      const match = result.customers.find(c =>
        c.name && o.customer && c.name.toLowerCase().trim() === o.customer.toLowerCase().trim()
      );
      return match ? {...o, customerId: match.id} : o;
    });

    return result;
  };

  const fetchData = async () => {
    setStep("fetching");
    setErrMsg("");
    try {
      const r = await fetch(OLD_SCRIPT_URL + "?action=dump", { redirect: "follow" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const json = await r.json();
      if (json.status !== "ok") throw new Error(json.error || "Script error");
      const mapped = mapSheetData(json.data);
      setPreview(mapped);
      setStep("mapping");
    } catch(e) {
      setErrMsg(e.message);
      setStep("error");
    }
  };

  const doImport = async () => {
    if (!preview) return;
    setStep("importing");
    onImport(preview, setProgress, (counts) => {
      setImportedCounts(counts);
      setStep("done");
    });
  };

  const mob = window.innerWidth < 768;

  return (
    <div onClick={e=>{if(e.target===e.currentTarget)onClose();}} style={{position:"fixed",inset:0,background:"rgba(26,18,16,0.72)",zIndex:1500,display:"flex",alignItems:mob?"flex-end":"center",justifyContent:"center",padding:mob?0:20}}>
      <div style={{background:C.white,borderRadius:mob?"18px 18px 0 0":16,width:"100%",maxWidth:580,maxHeight:mob?"88vh":"90vh",overflowY:"auto",boxShadow:"0 30px 90px rgba(0,0,0,0.4)"}}>
        {mob&&<div style={{width:40,height:4,background:C.border,borderRadius:2,margin:"10px auto 0"}}/>}
        <div style={{padding:"18px 22px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:`linear-gradient(135deg,${C.cream},${C.creamy})`}}>
          <div>
            <h3 style={{margin:0,fontSize:17,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif"}}>📥 Import from Old Sheet</h3>
            <p style={{margin:"3px 0 0",fontSize:11,color:C.muted}}>Migrate your existing data into Kaarigai CRM</p>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",fontSize:22,color:C.muted,cursor:"pointer"}}>×</button>
        </div>

        <div style={{padding:"20px 22px",display:"flex",flexDirection:"column",gap:16}}>

          {/* Source info */}
          <div style={{background:C.blueL,borderRadius:10,padding:"12px 14px",border:`1px solid #B0CDE8`,fontSize:12,color:C.blue}}>
            <b>Source spreadsheet:</b><br/>
            <span style={{fontSize:11,color:C.inkL,wordBreak:"break-all"}}>
              docs.google.com/spreadsheets/d/1Q5tYaGnv8GGkQEPuK46v8dDxkPTclcGmrFZ2Sh1qXPU
            </span>
          </div>

          {/* IDLE */}
          {step === "idle" && (
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{background:C.cream,borderRadius:10,padding:"14px 16px",border:`1px solid ${C.border}`,fontSize:13,color:C.inkL,lineHeight:1.8}}>
                This will:<br/>
                <span style={{color:C.muted,fontSize:12}}>
                  ✦ Read all sheets from your old Google Spreadsheet<br/>
                  ✦ Auto-detect Orders, Customers, Inventory &amp; Staff<br/>
                  ✦ Map columns intelligently to CRM fields<br/>
                  ✦ Add all records to your new CRM (no duplicates overwrite)<br/>
                  ✦ Save everything to your new Google Sheet DB
                </span>
              </div>
              <Btn onClick={fetchData}>🔄 Fetch &amp; Preview Data</Btn>
            </div>
          )}

          {/* FETCHING */}
          {step === "fetching" && (
            <div style={{textAlign:"center",padding:"32px 20px"}}>
              <div style={{fontSize:32,marginBottom:12}}>⏳</div>
              <div style={{fontSize:14,fontWeight:600,color:C.ink}}>Reading your Google Sheet…</div>
              <div style={{fontSize:12,color:C.muted,marginTop:6}}>Connecting to the old spreadsheet</div>
            </div>
          )}

          {/* MAPPING PREVIEW */}
          {step === "mapping" && preview && (
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{fontSize:13,fontWeight:700,color:C.ink}}>✅ Found the following data:</div>
              {[
                ["👗 Orders",      preview.orders,    C.wine],
                ["🌺 Customers",   preview.customers, "#E91E8C"],
                ["🪡 Inventory",   preview.products,  C.amber],
                ["👘 Staff",       preview.staff,     C.blue],
              ].map(([label, arr, color]) => (
                <div key={label} style={{background:C.cream,borderRadius:10,padding:"12px 16px",border:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:13,fontWeight:600,color:C.inkL}}>{label}</span>
                  <span style={{fontSize:13,fontWeight:700,color: arr.length>0 ? color : C.muted,background: arr.length>0 ? color+"18" : C.creamy,padding:"3px 12px",borderRadius:20,border:`1px solid ${arr.length>0 ? color+"44" : C.border}`}}>
                    {arr.length > 0 ? `${arr.length} records` : "None found"}
                  </span>
                </div>
              ))}
              {preview.orders.length === 0 && preview.customers.length === 0 && preview.products.length === 0 && (
                <div style={{background:C.amberL,borderRadius:10,padding:"12px 14px",border:`1px solid ${C.amber}44`,fontSize:12,color:C.amber}}>
                  ⚠ No data detected. Make sure the old sheet has column headers in the first row.
                </div>
              )}
              <div style={{display:"flex",gap:10}}>
                <Btn variant="secondary" onClick={()=>setStep("idle")}>← Back</Btn>
                {(preview.orders.length > 0 || preview.customers.length > 0) && (
                  <Btn onClick={doImport} style={{flex:1}}>
                    📥 Import All ({preview.orders.length + preview.customers.length + preview.products.length + preview.staff.length} records)
                  </Btn>
                )}
              </div>
            </div>
          )}

          {/* IMPORTING */}
          {step === "importing" && (
            <div style={{textAlign:"center",padding:"32px 20px"}}>
              <div style={{fontSize:32,marginBottom:12}}>🔄</div>
              <div style={{fontSize:14,fontWeight:600,color:C.ink}}>Importing data…</div>
              <div style={{fontSize:12,color:C.muted,marginTop:8,minHeight:20}}>{progress}</div>
            </div>
          )}

          {/* DONE */}
          {step === "done" && (
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{textAlign:"center",padding:"16px 0"}}>
                <div style={{fontSize:40,marginBottom:10}}>🎉</div>
                <div style={{fontSize:16,fontWeight:700,color:C.green}}>Import Complete!</div>
                <div style={{fontSize:12,color:C.muted,marginTop:6}}>All data has been added to your CRM</div>
              </div>
              {[["Orders",importedCounts.orders||0],["Customers",importedCounts.customers||0],["Inventory",importedCounts.products||0],["Staff",importedCounts.staff||0]].map(([l,n])=>(
                <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"8px 14px",background:C.greenL,borderRadius:8,fontSize:13,color:C.green,fontWeight:600}}>
                  <span>{l}</span><span>+{n} added</span>
                </div>
              ))}
              <Btn onClick={onClose}>✓ Done — View My Data</Btn>
            </div>
          )}

          {/* ERROR */}
          {step === "error" && (
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{background:C.redL,borderRadius:10,padding:"14px 16px",border:`1px solid ${C.red}44`,fontSize:13,color:C.red}}>
                <b>❌ Could not connect to the old sheet</b><br/>
                <span style={{fontSize:12,marginTop:6,display:"block"}}>{errMsg}</span>
              </div>
              <div style={{background:C.amberL,borderRadius:10,padding:"14px 16px",border:`1px solid ${C.amber}44`,fontSize:12,color:C.amber,lineHeight:1.8}}>
                <b>To fix this, update the old Apps Script:</b><br/>
                1. Open <a href="https://script.google.com" target="_blank" rel="noreferrer" style={{color:C.blue}}>script.google.com</a><br/>
                2. Open your old project (linked to the old sheet)<br/>
                3. Replace the code with the new Code.gs (from the README)<br/>
                4. Redeploy: Deploy → Manage Deployments → Edit → Deploy<br/>
                5. Come back and try again
              </div>
              <div style={{display:"flex",gap:10}}>
                <Btn variant="secondary" onClick={()=>setStep("idle")}>← Try Again</Btn>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

function Reports({customers,orders,products,isAdmin,canWrite,onImportOpen}) {
  const activeOrders=orders.filter(o=>o.status!=="Cancelled");
  const totalRev=activeOrders.reduce((s,o)=>s+(o.totalAmount||0),0);
  const totalBal=activeOrders.reduce((s,o)=>s+(o.balanceAmount||0),0);
  const topC=[...customers].sort((a,b)=>b.spent-a.spent).slice(0,5);

  // Build monthly chart data from real orders
  const monthMap={};
  activeOrders.forEach(o=>{
    const dateStr=o.delivery||o.createdAt||"";
    const d=new Date(dateStr);
    if(isNaN(d.getTime())) return;
    const key=d.toLocaleString("en-IN",{month:"short",year:"2-digit"});
    if(!monthMap[key]) monthMap[key]={month:key,revenue:0,collected:0,orders:0,ts:d.getTime()};
    monthMap[key].revenue+=(o.totalAmount||0);
    monthMap[key].collected+=(o.paidAmount||0);
    monthMap[key].orders+=1;
  });
  const chartData=Object.values(monthMap).sort((a,b)=>a.ts-b.ts).slice(-12);

  const doExport = (type) => {
    if(type==="orders") {
      exportCSV(orders.map(o=>({ID:o.id,Customer:o.customer,"Dress Type":o.dressType,Product:o.product,Qty:o.qty,"Total Amount":o.totalAmount,"Paid Amount":o.paidAmount,"Balance Amount":o.balanceAmount,"Payment Status":o.payment,Status:o.status,Tailoring:o.tailoring,"Delivery Date":o.delivery,Notes:o.notes})),"kaarigai_orders_export");
    } else if(type==="customers") {
      exportCSV(customers.map(c=>({ID:c.id,Name:c.name,Phone:c.phone,WhatsApp:c.whatsapp,Email:c.email,VIP:c.isVip?"Yes":"No",Status:c.status,"Total Orders":c.orders,"Total Spent":c.spent})),"kaarigai_customers_export");
    } else if(type==="inventory") {
      exportCSV(products.map(p=>({ID:p.id,"Product Code":p.productCode,Name:p.name,Category:p.category,Supplier:p.supplier,"Manufacturing Cost":p.manufacturingCost,"Selling Price":p.sellingPrice,Stock:p.stock,"Low Stock At":p.lowAt,Status:stockStatus(p)})),"kaarigai_inventory_export");
    }
  };

  return(
    <div>
      <SH title="Reports & Analytics" sub="Business performance overview"/>
      {/* Export: visible to anyone with write access to reports (Admin or permitted roles) */}
      {(isAdmin||canWrite)&&<div style={{background:C.creamy,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px 20px",marginBottom:20}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:8}}>
          <div style={{fontSize:13,fontWeight:700,color:C.inkL}}>📊 Data Management</div>
          {isAdmin&&onImportOpen&&<Btn variant="green" small onClick={onImportOpen}>📥 Import from Old Sheet</Btn>}
        </div>
        <div style={{fontSize:11,color:C.muted,marginBottom:10}}>Export</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          {[["Orders","orders"],["Customers","customers"],["Inventory","inventory"]].map(([l,t])=>(
            <Btn key={t} variant="secondary" small onClick={()=>doExport(t)}>⬇ {l} CSV</Btn>
          ))}
        </div>
      </div>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:14,marginBottom:20}}>
        {[
          isAdmin&&["💰 Total Revenue",fmtMoney(totalRev),C.wine],
          isAdmin&&["⏳ Outstanding Balance",fmtMoney(totalBal),C.amber],
          ["📦 Total Orders",orders.length,C.blue],
          ["✅ Delivered",orders.filter(o=>o.status==="Delivered").length,C.green]
        ].filter(Boolean).map(([l,v,c])=>(
          <div key={l} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:12,padding:"18px 20px"}}><div style={{fontSize:22,fontWeight:700,color:c,fontFamily:"Georgia,serif"}}>{v}</div><div style={{fontSize:13,color:C.inkL,fontWeight:600,marginTop:3}}>{l}</div></div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
        <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,padding:22}}><div style={{fontSize:15,fontWeight:700,color:C.ink,marginBottom:16,fontFamily:"Georgia,serif"}}>Monthly Orders</div><ResponsiveContainer width="100%" height={200}><BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" stroke={C.border}/><XAxis dataKey="month" tick={{fontSize:12,fill:C.muted}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:12,fill:C.muted}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{borderRadius:10,border:`1px solid ${C.border}`,fontSize:12}}/><Bar dataKey="orders" fill={C.wine} radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div>
        <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,padding:22}}><div style={{fontSize:15,fontWeight:700,color:C.ink,marginBottom:16,fontFamily:"Georgia,serif"}}>Revenue Trend</div><ResponsiveContainer width="100%" height={200}><AreaChart data={chartData}><defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.gold} stopOpacity={0.3}/><stop offset="95%" stopColor={C.gold} stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke={C.border}/><XAxis dataKey="month" tick={{fontSize:12,fill:C.muted}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:12,fill:C.muted}} axisLine={false} tickLine={false} tickFormatter={v=>`₹${(v/1000).toFixed(0)}k`}/><Tooltip formatter={v=>[`₹${v.toLocaleString()}`,"Revenue"]} contentStyle={{borderRadius:10,border:`1px solid ${C.border}`,fontSize:12}}/><Area type="monotone" dataKey="revenue" stroke={C.gold} strokeWidth={2.5} fill="url(#rg)" dot={{fill:C.gold,r:4}}/></AreaChart></ResponsiveContainer></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
        {[{title:"Top Customers",rows:topC.map(c=>[c.name,fmtMoney(c.spent),C.wine])},{title:"Payment Status",rows:[["Paid",orders.filter(o=>o.payment==="Paid").length,C.green],["Partial",orders.filter(o=>o.payment==="Partial").length,C.amber],["Unpaid",orders.filter(o=>o.payment==="Unpaid").length,C.red]]},{title:"Order Pipeline",rows:[["Pending",orders.filter(o=>o.status==="Pending").length,C.muted],["In Tailoring",orders.filter(o=>o.status==="In Tailoring").length,C.amber],["Ready",orders.filter(o=>o.status==="Ready").length,C.green],["Delivered",orders.filter(o=>o.status==="Delivered").length,C.blue]]}].map(card=>(
          <div key={card.title} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,padding:20}}>
            <div style={{fontSize:14,fontWeight:700,color:C.ink,marginBottom:14,fontFamily:"Georgia,serif"}}>{card.title}</div>
            {card.rows.map(([l,v,c],i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.border}`,fontSize:13}}><span style={{color:C.inkL}}>{l}</span><span style={{fontWeight:700,color:c}}>{v}</span></div>)}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── MARKETING ────────────────────────────────────────────────────────────────
function WaPreview({message}) {
  return (
    <div style={{background:"#ECE5DD",borderRadius:12,padding:16,maxWidth:300,flexShrink:0}}>
      <div style={{fontSize:10,color:"#667781",textAlign:"center",marginBottom:10}}>📱 WhatsApp Preview</div>
      <div style={{display:"flex",gap:8,alignItems:"flex-start"}}>
        <div style={{width:32,height:32,background:C.wa,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:C.white,flexShrink:0}}>K</div>
        <div style={{flex:1}}>
          <div style={{fontSize:11,fontWeight:700,color:"#075E54",marginBottom:4}}>Kaarigai Designs</div>
          <div style={{background:C.white,borderRadius:"0 8px 8px 8px",padding:"8px 10px",fontSize:12,color:"#111",lineHeight:1.6,wordBreak:"break-word",boxShadow:"0 1px 2px rgba(0,0,0,0.13)",maxWidth:220,whiteSpace:"pre-wrap"}}>
            {message||<span style={{color:"#aaa",fontStyle:"italic"}}>Message preview…</span>}
            <div style={{fontSize:10,color:"#667781",textAlign:"right",marginTop:4}}>Now ✓✓</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Quick Send Dialog — one customer, any channel
function QuickSendDialog({customer,integrations,onClose,toast}) {
  const [channel,setChannel]=useState("wa_link");
  const [msg,setMsg]=useState("");
  const [sending,setSending]=useState(false);
  const [done,setDone]=useState(null);
  const myPhone=integrations.me?.phone||"";
  const meOk=!!myPhone;
  const waApi=integrations.whatsapp||{};
  const waApiOk=waApi.enabled&&waApi.phoneNumberId&&waApi.accessToken;
  const smsOk=integrations.sms?.enabled&&integrations.sms?.apiKey;

  const channels=[
    {id:"wa_link",icon:"📱",label:"Send to Customer",sub:"Opens WhatsApp to customer — always works",ok:true},
    {id:"wa_me",icon:"👤",label:"Send to Me First",sub:meOk?"Sends to your number for review":"Add your number in Integrations → Me",ok:meOk},
    {id:"wa_api",icon:"📡",label:"WhatsApp Business API",sub:waApiOk?"Meta Business API — auto-send":"Set up in Integrations",ok:waApiOk},
    {id:"sms",icon:"💬",label:"SMS",sub:smsOk?"Via MSG91":"Set up in Integrations",ok:smsOk},
  ];

  const doSend=async()=>{
    const to=customer.whatsapp||customer.phone||"";
    if(channel==="wa_link"){window.open(waLink(to,msg),"_blank");setDone({ok:true});return;}
    if(channel==="wa_me"){window.open(waLink(myPhone,msg),"_blank");setDone({ok:true});return;}
    setSending(true);
    let r;
    if(channel==="wa_api") r=await sendWhatsAppAPI(to,msg,"",waApi);
    else if(channel==="sms") r=await sendSMS(customer.phone||to,msg,integrations.sms);
    else r={ok:false,error:"Unknown channel"};
    setSending(false);setDone(r);
    if(r.ok) toast(`✅ Sent to ${customer.name}`);
  };

  const ch=channels.find(c=>c.id===channel);
  return(
    <Modal title={`Send to ${customer.name}`} subtitle={customer.whatsapp||customer.phone||""} onClose={onClose} noFooter wide>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8}}>
          {channels.map(c=>(
            <button key={c.id} onClick={()=>{setChannel(c.id);setDone(null);}} style={{padding:"10px 12px",borderRadius:10,border:`2px solid ${channel===c.id?C.wa:C.border}`,background:channel===c.id?C.wa+"18":C.white,cursor:"pointer",textAlign:"left",opacity:c.ok?1:0.6}}>
              <div style={{fontSize:14}}>{c.icon} <span style={{fontWeight:700,fontSize:12,color:C.ink}}>{c.label}</span></div>
              <div style={{fontSize:11,color:c.ok?C.green:C.muted,marginTop:2}}>{c.ok?"● ":""}{c.sub}</div>
            </button>
          ))}
        </div>
        <textarea value={msg} onChange={e=>setMsg(e.target.value)} rows={5} placeholder={`Type message to ${customer.name}…`} style={{width:"100%",boxSizing:"border-box",border:`1.5px solid ${C.border}`,borderRadius:8,padding:"10px 12px",fontSize:13,color:C.ink,background:C.cream,outline:"none",resize:"vertical",fontFamily:"inherit",lineHeight:1.6}}/>
        {done&&<div style={{padding:"10px 14px",borderRadius:8,background:done.ok?C.greenL:C.redL,color:done.ok?C.green:C.red,fontWeight:600,fontSize:13}}>{done.ok?"✅ "+(channel==="wa_link"?"WhatsApp opened — just tap Send":channel==="wa_me"?"Sent to your number for review":"Sent!"):"❌ "+done.error}</div>}
        <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
          <button onClick={onClose} style={{padding:"8px 16px",borderRadius:8,border:`1.5px solid ${C.border}`,background:C.white,color:C.inkL,fontSize:13,fontWeight:600,cursor:"pointer"}}>Close</button>
          <button onClick={doSend} disabled={!msg.trim()||sending} style={{padding:"9px 20px",borderRadius:8,border:"none",background:!msg.trim()||sending?C.muted:C.wa,color:C.white,fontSize:13,fontWeight:700,cursor:!msg.trim()||sending?"not-allowed":"pointer"}}>
            {sending?"Sending…":`${ch.icon} Send`}
          </button>
        </div>
      </div>
    </Modal>
  );
}

function IntegrationsModal({integrations,setIntegrations,onClose}) {
  const [tab,setTab]=useState("me");
  const [local,setLocal]=useState(integrations);
  const F=(ch,k)=>v=>setLocal(x=>({...x,[ch]:{...x[ch],[k]:v}}));
  const save=()=>{setIntegrations(local);onClose();};
  const meOk=local.me?.phone&&local.me?.enabled;
  const waOk=local.whatsapp?.enabled&&local.whatsapp?.phoneNumberId&&local.whatsapp?.accessToken;
  return(
    <Modal title="Integrations" subtitle="Configure messaging channels" onClose={onClose} onSave={save} saveLabel="Save" wide>
      <div style={{display:"flex",gap:6,marginBottom:20,flexWrap:"wrap"}}>
        {[["me","👤 Me (Direct)","#25D366"],["whatsapp","📡 WhatsApp Business API","#25D366"],["sms","💬 SMS",C.blue]].map(([id,label,col])=>(
          <button key={id} onClick={()=>setTab(id)} style={{padding:"7px 14px",borderRadius:8,fontSize:12,fontWeight:600,border:`1.5px solid ${tab===id?col:C.border}`,background:tab===id?col:C.white,color:tab===id?C.white:C.inkL,cursor:"pointer"}}>{label}</button>
        ))}
      </div>

      {tab==="me"&&<div style={{display:"flex",flexDirection:"column",gap:16}}>
        <div style={{background:"#E8FFF0",border:"1px solid #25D366",borderRadius:12,padding:"14px 16px"}}>
          <div style={{fontWeight:700,color:"#075E54",fontSize:14,marginBottom:6}}>👤 Your Personal WhatsApp (Direct Send)</div>
          <div style={{fontSize:13,color:"#075E54",lineHeight:1.6}}>
            ✅ No bots, no third parties — goes directly to your WhatsApp<br/>
            ✅ Order messages open pre-filled on your phone — just tap Send<br/>
            ✅ Optionally send to yourself first to review before forwarding<br/>
            ✅ Zero setup — just add your number below
          </div>
        </div>
        <div style={{background:C.amberL,border:`1px solid #E8C070`,borderRadius:10,padding:"12px 16px"}}>
          <div style={{fontWeight:700,color:C.amber,fontSize:13,marginBottom:6}}>💡 How it works:</div>
          <div style={{fontSize:12,color:"#5A4000",lineHeight:1.8}}>
            When you click "Send WhatsApp" on an order, a pre-filled message opens in WhatsApp on your phone.<br/>
            You can review and send it to the customer, or forward it to your team.
          </div>
        </div>
        <label style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}><input type="checkbox" checked={local.me?.enabled||false} onChange={e=>F("me","enabled")(e.target.checked)} style={{width:16,height:16,accentColor:"#25D366"}}/><span style={{fontSize:13,fontWeight:600,color:C.inkL}}>Enable "Send to Me" option</span></label>
        <Inp label="Your WhatsApp Number (with country code)" value={local.me?.phone||""} onChange={F("me","phone")} placeholder="919876543210" mono half/>
        <div style={{background:meOk?C.greenL:C.creamy,border:`1px solid ${meOk?"#90D090":C.border}`,borderRadius:8,padding:"10px 14px",fontSize:12,color:meOk?C.green:C.muted}}>
          {meOk?"✅ Ready — orders will show a 'Send to Me' option for review before forwarding":"⚠ Add your number above to enable the review option"}
        </div>
      </div>}

      {tab==="whatsapp"&&<div style={{display:"flex",flexDirection:"column",gap:14}}>
        <div style={{background:C.creamy,border:`1px solid ${C.border}`,borderRadius:10,padding:"12px 16px",fontSize:13,color:C.inkL}}>
          <strong>WhatsApp Business Cloud API</strong> — for businesses with a Meta Business account.<br/>
          <span style={{fontSize:12,color:C.muted}}>Get credentials at business.facebook.com → WhatsApp → API Setup</span>
        </div>
        <label style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}><input type="checkbox" checked={local.whatsapp?.enabled||false} onChange={e=>F("whatsapp","enabled")(e.target.checked)} style={{width:16,height:16,accentColor:C.wa}}/><span style={{fontSize:13,fontWeight:600,color:C.inkL}}>Enable WhatsApp Business API</span></label>
        <Inp label="Phone Number ID" value={local.whatsapp?.phoneNumberId||""} onChange={F("whatsapp","phoneNumberId")} placeholder="123456789012345" mono/>
        <Inp label="Permanent Access Token" value={local.whatsapp?.accessToken||""} onChange={F("whatsapp","accessToken")} placeholder="EAAxxxxxxx..." mono/>
        <Inp label="Business Account ID" value={local.whatsapp?.businessAccountId||""} onChange={F("whatsapp","businessAccountId")} placeholder="987654321" mono/>
        <div style={{background:waOk?C.greenL:C.amberL,border:`1px solid ${waOk?"#90D090":"#E8C070"}`,borderRadius:8,padding:"9px 14px",fontSize:12,color:waOk?C.green:C.amber}}>{waOk?"✅ WhatsApp Business API connected":"⚠ Fill credentials above to enable"}</div>
      </div>}

      {tab==="sms"&&<div style={{display:"flex",flexDirection:"column",gap:14}}>
        <div style={{background:C.blueL,border:`1px solid #A0B8E0`,borderRadius:10,padding:"12px 16px",fontSize:13,color:C.blue}}>SMS via MSG91. Register at msg91.com for an API key.</div>
        <label style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}><input type="checkbox" checked={local.sms?.enabled||false} onChange={e=>F("sms","enabled")(e.target.checked)} style={{width:16,height:16,accentColor:C.blue}}/><span style={{fontSize:13,fontWeight:600,color:C.inkL}}>Enable SMS</span></label>
        <Inp label="API Key" value={local.sms?.apiKey||""} onChange={F("sms","apiKey")} placeholder="MSG91 API key" mono half/>
        <Inp label="Sender ID" value={local.sms?.senderId||""} onChange={F("sms","senderId")} placeholder="KAARGD" half/>
      </div>}
    </Modal>
  );
}

function CampaignModal({campaign,customers,onSave,onClose}) {
  const blank={name:"",type:"Festival",channels:["whatsapp"],audience:"all",individualIds:[],message:"",imageUrl:"",startDate:"",startTime:"09:00",endDate:"",endTime:"23:59",status:"Draft"};
  const [f,setF]=useState(campaign||blank);
  const Fk=k=>v=>setF(x=>({...x,[k]:v}));
  // BUG FIX: Track selected template name so dropdown shows it instead of resetting to "Template"
  const [selectedTemplate,setSelectedTemplate]=useState("");
  const toggleCh=ch=>setF(x=>({...x,channels:x.channels.includes(ch)?x.channels.filter(c=>c!==ch):[...x.channels,ch]}));
  const toggleId=id=>setF(x=>({...x,individualIds:x.individualIds.includes(id)?x.individualIds.filter(i=>i!==id):[...x.individualIds,id]}));
  const [useIndividual,setUseIndividual]=useState((campaign?.individualIds||[]).length>0);
  const save=()=>{if(!f.name.trim())return;const ids=useIndividual?f.individualIds:[];onSave({...f,id:campaign?.id||uid("CP"),individualIds:ids,reach:campaign?.reach||0,delivered:campaign?.delivered||0,read:campaign?.read||0,failed:campaign?.failed||0});};
  const audienceCount=useIndividual?f.individualIds.length:customers.filter(c=>{if(f.audience==="vip")return c.isVip;if(f.audience==="active")return c.status==="Active";if(f.audience==="birthday")return!!c.birthday;return true;}).length;
  return(
    <Modal title={campaign?"Edit Campaign":"New Campaign"} onClose={onClose} onSave={save} extraWide>
      <div style={{display:"flex",flexWrap:"wrap",gap:14}}>
        <Inp label="Campaign Name" value={f.name} onChange={Fk("name")} required half/><Inp label="Type" value={f.type} onChange={Fk("type")} options={["Festival","Collection","Offer","Birthday","Anniversary","VIP Exclusive","General"]} half/>
        <div style={{flex:"1 1 100%"}}>
          <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Channels</div>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            {[["whatsapp","📱 WhatsApp",C.wa],["sms","💬 SMS",C.blue]].map(([id,label,color])=>(
              <label key={id} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 18px",borderRadius:10,border:`2px solid ${f.channels.includes(id)?color:C.border}`,background:f.channels.includes(id)?color+"15":C.white,cursor:"pointer",fontSize:13,fontWeight:600,color:f.channels.includes(id)?color:C.inkL}}>
                <input type="checkbox" checked={f.channels.includes(id)} onChange={()=>toggleCh(id)} style={{accentColor:color,cursor:"pointer"}}/>{label}
              </label>
            ))}
          </div>
        </div>
        <Inp label="Start Date" type="date" value={f.startDate} onChange={Fk("startDate")} half/><Inp label="Send Time (when to start)" type="time" value={f.startTime} onChange={Fk("startTime")} half/>
        <Inp label="End Date (optional)" type="date" value={f.endDate} onChange={Fk("endDate")} half/><Inp label="Stop Sending At" type="time" value={f.endTime} onChange={Fk("endTime")} half/>
        <Inp label="Status" value={f.status} onChange={Fk("status")} options={["Draft","Scheduled","Active"]} half/>
        <div style={{flex:"1 1 100%"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em"}}>Recipients</div>
            <label style={{fontSize:12,cursor:"pointer",display:"flex",gap:6,alignItems:"center"}}><input type="checkbox" checked={useIndividual} onChange={e=>setUseIndividual(e.target.checked)} style={{cursor:"pointer"}}/> Pick individual customers</label>
          </div>
          {!useIndividual&&<div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8}}>
            {[["all","🌐 All Customers"],["active","✅ Active Only"],["vip","⭐ VIP Only"],["birthday","🎂 Birthday Month"]].map(([id,label])=>(
              <label key={id} style={{display:"flex",gap:10,alignItems:"center",padding:"10px 14px",borderRadius:10,border:`2px solid ${f.audience===id?C.wine:C.border}`,background:f.audience===id?"#FDF3F5":C.white,cursor:"pointer"}}>
                <input type="radio" name="audience" value={id} checked={f.audience===id} onChange={()=>Fk("audience")(id)} style={{accentColor:C.wine,cursor:"pointer"}}/><span style={{fontSize:13,fontWeight:600,color:f.audience===id?C.wine:C.ink}}>{label}</span>
              </label>
            ))}
          </div>}
          {useIndividual&&<div style={{border:`1.5px solid ${C.border}`,borderRadius:10,maxHeight:200,overflowY:"auto",padding:12}}>
            <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
              {customers.map(c=><label key={c.id} style={{display:"flex",gap:6,alignItems:"center",padding:"6px 12px",borderRadius:8,border:`1.5px solid ${f.individualIds.includes(c.id)?C.wine:C.border}`,background:f.individualIds.includes(c.id)?"#FDF3F5":C.white,cursor:"pointer",fontSize:12,fontWeight:600,color:f.individualIds.includes(c.id)?C.wine:C.inkL}}>
                <input type="checkbox" checked={f.individualIds.includes(c.id)} onChange={()=>toggleId(c.id)} style={{accentColor:C.wine,cursor:"pointer"}}/>{c.name}{c.isVip?" ⭐":""}
              </label>)}
            </div>
          </div>}
          <div style={{marginTop:8,fontSize:12,color:C.green,fontWeight:600}}>📊 {audienceCount} recipient{audienceCount!==1?"s":""} selected</div>
        </div>
        <div style={{flex:"1 1 100%",display:"flex",gap:14,flexWrap:"wrap"}}>
          <div style={{flex:1,minWidth:280}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
              <label style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em"}}>Message <span style={{color:C.red}}>*</span></label>
              <select value={selectedTemplate} onChange={e=>{
                // BUG FIX: Always update selectedTemplate, even when resetting to blank
                const val=e.target.value;
                setSelectedTemplate(val);
                if(val){const t=MSG_TEMPLATES.find(x=>x.label===val);if(t)Fk("message")(t.text);}
              }} style={{fontSize:11,border:`1px solid ${C.border}`,borderRadius:6,padding:"3px 8px",background:C.cream,cursor:"pointer",color:selectedTemplate?C.wine:C.inkL,fontWeight:selectedTemplate?700:400}}>
                <option value="">📋 Use Template</option>
                {MSG_TEMPLATES.map(t=><option key={t.label} value={t.label}>{t.label}</option>)}
              </select>
            </div>
            <textarea value={f.message} onChange={e=>Fk("message")(e.target.value)} rows={7} placeholder="Type your message…" style={{width:"100%",boxSizing:"border-box",border:`1.5px solid ${C.border}`,borderRadius:8,padding:"10px 12px",fontSize:13,color:C.ink,background:C.cream,outline:"none",resize:"vertical",fontFamily:"inherit",lineHeight:1.6}}/>
            <div style={{fontSize:11,color:C.muted,textAlign:"right"}}>{(f.message||"").length} chars</div>
          </div>
          <WaPreview message={f.message}/>
        </div>
      </div>
    </Modal>
  );
}

function SendDialog({campaign,customers,integrations,onClose,onComplete}) {
  const [sending,setSending]=useState(false);
  const [results,setResults]=useState([]);
  const [done,setDone]=useState(false);
  const [method,setMethod]=useState("wa_link"); // wa_link | wa_me | wa_api | sms
  const myPhone=integrations.me?.phone||"";
  const meOk=!!myPhone&&(integrations.me?.enabled!==false);
  const waApi=integrations.whatsapp||{};
  const waApiOk=waApi.enabled&&waApi.phoneNumberId&&waApi.accessToken;
  const smsOk=integrations.sms?.enabled&&integrations.sms?.apiKey;

  const audience = campaign.individualIds?.length>0
    ? customers.filter(c=>campaign.individualIds.includes(c.id))
    : customers.filter(c=>{
        if(campaign.audience==="vip") return c.isVip;
        if(campaign.audience==="active") return c.status==="Active";
        if(campaign.audience==="birthday") return!!c.birthday;
        return true;
      });

  const methods=[
    {id:"wa_link",icon:"📱",label:"Send to Customers",sub:"Opens WhatsApp for each — you tap Send",ok:true,note:"Best for small lists"},
    {id:"wa_me",icon:"👤",label:"Send to Me First",sub:meOk?"Opens your WhatsApp for review":"Add your number in Integrations → Me",ok:meOk,note:"Review before forwarding"},
    {id:"wa_api",icon:"📡",label:"WhatsApp Business API",sub:waApiOk?"Meta Business API — auto-send":"Set up in Integrations",ok:waApiOk,note:"For businesses"},
    {id:"sms",icon:"💬",label:"SMS (MSG91)",sub:smsOk?"Via SMS gateway":"Set up in Integrations",ok:smsOk,note:""},
  ];

  const send=async()=>{
    setSending(true);
    const res=[];
    for(const cust of audience){
      const to=cust.whatsapp||cust.phone||"";
      let r;
      if(method==="wa_link"){
        window.open(waLink(to,campaign.message),"_blank");
        r={ok:true};
        await new Promise(x=>setTimeout(x,800));
      } else if(method==="wa_me"){
        window.open(waLink(myPhone,campaign.message),"_blank");
        r={ok:true};
        await new Promise(x=>setTimeout(x,800));
      } else if(method==="wa_api"){
        r=await sendWhatsAppAPI(to,campaign.message,campaign.imageUrl||"",waApi);
      } else if(method==="sms"){
        const plain=(campaign.message||"").replace(/[🌸📋👤📞👗📅🚚✅📐💰⏳🎊✨🎂📦👑🌟⭐📸]/gu,"").trim();
        r=await sendSMS(to,plain,integrations.sms);
      }
      res.push({custId:cust.id,name:cust.name,contact:to,...r});
      setResults([...res]);
    }
    setSending(false);setDone(true);
    const sent=res.filter(r=>r.ok).length;
    const failed=res.filter(r=>!r.ok).length;
    onComplete({reach:audience.length,delivered:sent,failed,read:0,deliveryDetails:res});
  };

  const totalSent=results.filter(r=>r.ok).length;
  const totalFailed=results.filter(r=>!r.ok).length;
  const progress=audience.length>0?Math.round((results.length/audience.length)*100):0;

  return(
    <Modal title={`📤 ${campaign.name}`} subtitle={`${audience.length} recipients`} onClose={onClose} noFooter wide>
      {!sending&&!done&&(<div style={{display:"flex",flexDirection:"column",gap:16}}>
        {/* Method selector */}
        <div style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em"}}>Choose send method</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8}}>
          {methods.map(m=>(
            <label key={m.id} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"11px 14px",borderRadius:10,border:`2px solid ${method===m.id?C.wa:C.border}`,background:method===m.id?C.wa+"15":C.white,cursor:"pointer",opacity:m.ok?1:0.55}}>
              <input type="radio" name="method" value={m.id} checked={method===m.id} onChange={()=>setMethod(m.id)} disabled={!m.ok} style={{accentColor:C.wa,marginTop:2}}/>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:C.ink}}>{m.icon} {m.label}</div>
                <div style={{fontSize:11,color:m.ok?C.green:C.muted,marginTop:1}}>{m.ok?"● ":""}{m.sub}</div>
                {m.note&&<div style={{fontSize:10,color:C.muted,marginTop:1}}>{m.note}</div>}
              </div>
            </label>
          ))}
        </div>
        {method==="wa_link"&&audience.length>10&&<div style={{background:C.amberL,border:`1px solid #E8C070`,borderRadius:8,padding:"8px 14px",fontSize:12,color:C.amber}}>⚠ This will open {audience.length} WhatsApp tabs. Use WhatsApp Business API for large lists.</div>}
        {/* Recipients */}
        <div style={{background:C.creamy,borderRadius:10,padding:"12px 16px"}}>
          <div style={{fontSize:12,fontWeight:600,color:C.ink,marginBottom:8}}>Recipients ({audience.length})</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,maxHeight:100,overflowY:"auto"}}>
            {audience.map(c=><span key={c.id} style={{fontSize:11,background:C.white,borderRadius:6,padding:"3px 10px",color:C.inkL}}>{c.name} · {c.whatsapp||c.phone||"—"}</span>)}
          </div>
        </div>
        {/* Message preview */}
        <div style={{background:"#1C1007",borderRadius:8,padding:"10px 14px",fontFamily:"monospace",fontSize:12,color:"#FFF8E8",lineHeight:1.6,whiteSpace:"pre-wrap",maxHeight:90,overflowY:"auto"}}>{campaign.message}</div>
        <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
          <button onClick={onClose} style={{padding:"9px 18px",borderRadius:8,border:`1.5px solid ${C.border}`,background:C.white,color:C.inkL,fontSize:13,fontWeight:600,cursor:"pointer"}}>Cancel</button>
          <button onClick={send} style={{padding:"9px 22px",borderRadius:8,border:"none",background:C.wa,color:C.white,fontSize:13,fontWeight:700,cursor:"pointer"}}>📤 Send to {audience.length}</button>
        </div>
      </div>)}

      {(sending||done)&&<div style={{display:"flex",flexDirection:"column",gap:14}}>
        {sending&&<div>
          <div style={{textAlign:"center",padding:"6px 0 10px",fontSize:13,fontWeight:600,color:C.ink}}>📤 Sending… {results.length}/{audience.length}</div>
          <div style={{height:8,background:C.border,borderRadius:4,overflow:"hidden"}}><div style={{height:"100%",background:C.wa,borderRadius:4,width:`${progress}%`,transition:"width 0.3s"}}/></div>
        </div>}
        {done&&<div style={{display:"flex",gap:10,justifyContent:"center",marginBottom:4}}>
          <div style={{background:C.greenL,borderRadius:10,padding:"12px 20px",textAlign:"center"}}><div style={{fontSize:22,fontWeight:700,color:C.green}}>{totalSent}</div><div style={{fontSize:11,color:C.green,fontWeight:600}}>DELIVERED</div></div>
          {totalFailed>0&&<div style={{background:C.redL,borderRadius:10,padding:"12px 20px",textAlign:"center"}}><div style={{fontSize:22,fontWeight:700,color:C.red}}>{totalFailed}</div><div style={{fontSize:11,color:C.red,fontWeight:600}}>FAILED</div></div>}
        </div>}
        <div style={{border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden",maxHeight:280,overflowY:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
            <thead style={{position:"sticky",top:0,background:C.creamy,zIndex:1}}>
              <tr><th style={{padding:"8px 12px",textAlign:"left",fontWeight:700,color:C.muted,fontSize:11}}>CUSTOMER</th><th style={{padding:"8px 12px",textAlign:"left",fontWeight:700,color:C.muted,fontSize:11}}>NUMBER</th><th style={{padding:"8px 12px",textAlign:"center",fontWeight:700,color:C.muted,fontSize:11}}>STATUS</th></tr>
            </thead>
            <tbody>
              {results.map((r,i)=>(
                <tr key={i} style={{borderTop:`1px solid ${C.border}`,background:i%2===0?C.white:C.cream}}>
                  <td style={{padding:"8px 12px",fontWeight:600,color:C.ink}}>{r.name}</td>
                  <td style={{padding:"8px 12px",color:C.muted,fontSize:11}}>{r.contact}</td>
                  <td style={{padding:"8px 12px",textAlign:"center"}}><span style={{fontWeight:700,color:r.ok?C.green:C.red,background:r.ok?C.greenL:C.redL,padding:"2px 8px",borderRadius:6,fontSize:11}}>{r.ok?method==="wa_link"?"↗ Opened":"✓ Sent":"✗ "+(r.error||"Failed")}</span></td>
                </tr>
              ))}
              {sending&&audience.filter(c=>!results.find(r=>r.custId===c.id)).map((c,i)=>(
                <tr key={"p"+i} style={{borderTop:`1px solid ${C.border}`,background:C.cream,opacity:0.4}}>
                  <td style={{padding:"8px 12px",fontWeight:600,color:C.ink}}>{c.name}</td>
                  <td style={{padding:"8px 12px",color:C.muted,fontSize:11}}>{c.phone||"—"}</td>
                  <td style={{padding:"8px 12px",textAlign:"center",color:C.muted}}>⏳</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {done&&<div style={{display:"flex",justifyContent:"center"}}><button onClick={onClose} style={{padding:"9px 24px",borderRadius:8,border:"none",background:C.wine,color:C.white,fontSize:13,fontWeight:700,cursor:"pointer"}}>✓ Done</button></div>}
      </div>}
    </Modal>
  );
}

function Marketing({campaigns,setCampaigns,customers,integrations,setIntegrations,toast,canWrite}) {
  const [campaignModal,setCampaignModal]=useState(null);
  const [sendDlg,setSendDlg]=useState(null);
  const [integModal,setIntegModal]=useState(false);
  const [del,setDel]=useState(null);
  const [filter,setFilter]=useState("All");
  const [expandedId,setExpandedId]=useState(null);
  const cb=integrations.me||{};
  const cbConnected=cb.enabled&&cb.phone;
  const waConnected=integrations.whatsapp?.enabled&&integrations.whatsapp?.phoneNumberId;
  const smsConnected=integrations.sms?.enabled&&integrations.sms?.apiKey;

  const save=cp=>{setCampaigns(p=>{const ex=p.find(x=>x.id===cp.id);return ex?p.map(x=>x.id===cp.id?cp:x):[cp,...p];});toast("Campaign saved ✅");setCampaignModal(null);};
  const remove=c=>{setCampaigns(p=>p.filter(x=>x.id!==c.id));setDel(null);toast("Deleted");};
  const sendComplete=(cp,stats)=>{setCampaigns(p=>p.map(x=>x.id===cp.id?{...x,status:"Sent",...stats}:x));toast(`✅ Done! ${stats.delivered} sent`);setSendDlg(null);};
  const resend=cp=>{setCampaigns(p=>p.map(x=>x.id===cp.id?{...x,status:"Active"}:x));setSendDlg({...cp,status:"Active"});};

  const stats={total:campaigns.length,sent:campaigns.filter(c=>c.status==="Sent").length,reach:campaigns.reduce((s,c)=>s+(c.reach||0),0),delivered:campaigns.reduce((s,c)=>s+(c.delivered||0),0)};
  const filtered=filter==="All"?campaigns:campaigns.filter(c=>c.status===filter);

  return(
    <div>
      <SH title="Marketing" sub={`${stats.delivered} messages delivered across ${stats.total} campaigns`}
        action={canWrite?"+ New Campaign":undefined} onAction={()=>setCampaignModal({})}
        extra={<button onClick={()=>setIntegModal(true)} style={{padding:"7px 14px",borderRadius:8,fontSize:12,fontWeight:600,border:`1.5px solid ${C.border}`,background:C.white,cursor:"pointer",display:"flex",alignItems:"center",gap:6,color:C.inkL}}>
          ⚙ Integrations
          {cbConnected&&<span style={{width:7,height:7,borderRadius:"50%",background:C.wa,display:"inline-block"}}/>}
          {waConnected&&<span style={{width:7,height:7,borderRadius:"50%",background:"#0e8a5f",display:"inline-block"}}/>}
          {smsConnected&&<span style={{width:7,height:7,borderRadius:"50%",background:C.blue,display:"inline-block"}}/>}
        </button>}/>

      {/* Channel status bar */}
      <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 18px",marginBottom:18,display:"flex",gap:18,alignItems:"center",flexWrap:"wrap"}}>
        <span style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase"}}>Channels:</span>
        {[
          ["📱 Direct (wa.me)",true,"Always works — opens your phone","#25D366"],
          ["👤 Me (Review first)",cbConnected,"Your number for message review","#25D366"],
          ["📡 WA Business API",waConnected,"Meta Business API","#25D366"],
          ["💬 SMS",smsConnected,"MSG91 gateway",C.blue],
        ].map(([label,ok,hint,color])=>(
          <div key={label} style={{display:"flex",alignItems:"center",gap:5,fontSize:12}}>
            <span style={{width:7,height:7,borderRadius:"50%",background:ok?color:C.border,display:"inline-block",flexShrink:0}}/>
            <span style={{fontWeight:600,color:ok?color:C.muted}}>{label}</span>
            {!ok&&<span style={{color:C.muted,fontSize:10}}>— {hint}</span>}
          </div>
        ))}
        {!cbConnected&&<button onClick={()=>setIntegModal(true)} style={{marginLeft:"auto",fontSize:12,color:C.wa,fontWeight:700,background:"none",border:`1.5px solid ${C.wa}`,borderRadius:6,padding:"4px 10px",cursor:"pointer"}}>👤 Add My Number →</button>}
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:18}}>
        {[["📣 Campaigns",stats.total,C.wine],["📤 Sent",stats.sent,C.green],["👥 Reach",stats.reach,C.blue],["✅ Delivered",stats.delivered,"#0e8a5f"]].map(([l,v,c])=>(
          <div key={l} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:12,padding:"14px 16px"}}>
            <div style={{fontSize:20,fontWeight:700,color:c,fontFamily:"Georgia,serif"}}>{v}</div>
            <div style={{fontSize:10,color:C.muted,fontWeight:600,marginTop:2,textTransform:"uppercase"}}>{l}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
        {["All","Draft","Active","Scheduled","Sent"].map(s=><button key={s} onClick={()=>setFilter(s)} style={{padding:"6px 14px",borderRadius:20,fontSize:12,fontWeight:600,border:`1.5px solid ${filter===s?C.wine:C.border}`,background:filter===s?C.wine:C.white,color:filter===s?C.white:C.inkL,cursor:"pointer"}}>{s}</button>)}
      </div>

      {/* Campaign cards */}
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {filtered.length===0&&<div style={{textAlign:"center",padding:50,color:C.muted,background:C.white,borderRadius:14,border:`1px solid ${C.border}`}}>No campaigns. {canWrite&&<button onClick={()=>setCampaignModal({})} style={{color:C.wine,fontWeight:600,background:"none",border:"none",cursor:"pointer"}}>Create one →</button>}</div>}
        {filtered.map(c=>(
          <div key={c.id} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden"}}>
            <div style={{padding:"16px 20px",borderBottom:`1px solid ${C.border}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10}}>
                <div style={{flex:1,minWidth:200}}>
                  <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:5}}>
                    <span style={{fontSize:15,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif"}}>{c.name}</span>
                    <Badge label={c.status}/><span style={{fontSize:11,color:C.muted,background:C.creamy,padding:"2px 8px",borderRadius:6}}>{c.type}</span>
                  </div>
                  <div style={{display:"flex",gap:12,flexWrap:"wrap",fontSize:12,color:C.muted}}>
                    {c.startDate&&<span>📅 {c.startDate}{c.endDate&&` → ${c.endDate}`}</span>}
                    <span>{(c.channels||[]).map(ch=>ch==="whatsapp"?"📱":ch==="sms"?"💬":"").join(" ")} {(c.channels||[]).join(", ")}</span>
                    <span>👥 {c.individualIds?.length>0?`${c.individualIds.length} selected`:c.audience||"all"}</span>
                  </div>
                </div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}}>
                  {canWrite&&(c.status==="Draft"||c.status==="Active")&&<button onClick={()=>setSendDlg(c)} style={{padding:"6px 14px",borderRadius:8,fontSize:12,fontWeight:700,border:"none",background:C.wa,color:C.white,cursor:"pointer"}}>📤 Send</button>}
                  {canWrite&&c.status==="Sent"&&<button onClick={()=>resend(c)} style={{padding:"6px 14px",borderRadius:8,fontSize:12,fontWeight:700,border:`1.5px solid ${C.wa}`,background:C.white,color:C.wa,cursor:"pointer"}}>🔄 Resend</button>}
                  {canWrite&&<><button onClick={()=>setCampaignModal(c)} style={{padding:"6px 12px",borderRadius:8,fontSize:12,fontWeight:600,border:`1.5px solid ${C.border}`,background:C.white,color:C.inkL,cursor:"pointer"}}>✏ Edit</button><button onClick={()=>setDel(c)} style={{padding:"6px 12px",borderRadius:8,fontSize:12,fontWeight:600,border:`1.5px solid ${C.red}`,background:C.redL,color:C.red,cursor:"pointer"}}>🗑</button></>}
                </div>
              </div>
            </div>
            <div style={{padding:"10px 20px",background:C.cream,borderLeft:`4px solid ${C.wa}`,fontSize:12,color:C.inkL,lineHeight:1.55,whiteSpace:"pre-wrap"}}>{(c.message||"").slice(0,160)}{(c.message||"").length>160?"…":""}</div>
            {(c.reach||0)>0&&<div style={{padding:"10px 20px",borderTop:`1px solid ${C.border}`,display:"flex",gap:0,alignItems:"center"}}>
              {[["Reach",c.reach||0,C.blue],["Sent",c.delivered||0,C.green],["Failed",c.failed||0,C.red],["Rate",`${c.reach>0?Math.round(((c.delivered||0)/c.reach)*100):0}%`,"#0e8a5f"]].map(([l,v,col],i)=>(
                <div key={l} style={{flex:1,textAlign:"center",borderRight:i<3?`1px solid ${C.border}`:"none",padding:"0 8px"}}>
                  <div style={{fontSize:15,fontWeight:700,color:col}}>{v}</div>
                  <div style={{fontSize:9,color:C.muted,textTransform:"uppercase",fontWeight:600,marginTop:1}}>{l}</div>
                </div>
              ))}
              {(c.deliveryDetails||[]).length>0&&<button onClick={()=>setExpandedId(expandedId===c.id?null:c.id)} style={{marginLeft:16,fontSize:11,color:C.wine,fontWeight:600,background:"none",border:`1.5px solid ${C.wine}`,borderRadius:6,padding:"3px 10px",cursor:"pointer"}}>{expandedId===c.id?"▲ Hide":"▼ Details"}</button>}
            </div>}
            {expandedId===c.id&&(c.deliveryDetails||[]).length>0&&<div style={{borderTop:`1px solid ${C.border}`,maxHeight:220,overflowY:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                <thead style={{background:C.creamy}}><tr><th style={{padding:"7px 14px",textAlign:"left",fontWeight:700,color:C.muted,fontSize:10}}>CUSTOMER</th><th style={{padding:"7px 14px",textAlign:"left",fontWeight:700,color:C.muted,fontSize:10}}>NUMBER</th><th style={{padding:"7px 14px",textAlign:"center",fontWeight:700,color:C.muted,fontSize:10}}>STATUS</th></tr></thead>
                <tbody>{(c.deliveryDetails||[]).map((d,i)=><tr key={i} style={{borderTop:`1px solid ${C.border}`,background:i%2===0?C.white:C.cream}}><td style={{padding:"8px 14px",fontWeight:600,color:C.ink}}>{d.name}</td><td style={{padding:"8px 14px",color:C.muted,fontSize:11}}>{d.contact||d.phone||"—"}</td><td style={{padding:"8px 14px",textAlign:"center"}}><span style={{fontWeight:700,color:d.ok?C.green:C.red,background:d.ok?C.greenL:C.redL,padding:"2px 8px",borderRadius:6,fontSize:11}}>{d.ok?"✓ Sent":"✗ "+(d.error||"Failed")}</span></td></tr>)}</tbody>
              </table>
            </div>}
          </div>
        ))}
      </div>

      {campaignModal!==null&&<CampaignModal campaign={campaignModal?.id?campaignModal:null} customers={customers} onSave={save} onClose={()=>setCampaignModal(null)}/>}
      {sendDlg&&<SendDialog campaign={sendDlg} customers={customers} integrations={integrations} onClose={()=>setSendDlg(null)} onComplete={(stats)=>sendComplete(sendDlg,stats)}/>}
      {integModal&&<IntegrationsModal integrations={integrations} setIntegrations={setIntegrations} onClose={()=>setIntegModal(false)}/>}
      {del&&<Confirm msg={`Delete "${del.name}"?`} onConfirm={()=>remove(del)} onClose={()=>setDel(null)}/>}
    </div>
  );
}


// ── LOGIN ─────────────────────────────────────────────────────────────────────
function Login({users,onLogin}) {
  const [username,setUsername]=useState("");
  const [pass,setPass]=useState("");
  const [showPass,setShowPass]=useState(false);
  const [loading,setLoading]=useState(false);
  const [err,setErr]=useState("");
  const handle=()=>{
    setLoading(true);setErr("");
    setTimeout(()=>{
      const q=username.trim().toLowerCase();
      const u=users.find(x=>(x.username||'').toLowerCase()===q&&x.password===pass&&x.status!=="Inactive");
      if(u){onLogin(u);}else{setErr("Invalid username or password.");setLoading(false);}
    },600);
  };
  return(
    <div style={{minHeight:"100vh",background:`linear-gradient(160deg,${C.wineD} 0%,#3A0E10 40%,#2A1808 100%)`,display:"flex",alignItems:"center",justifyContent:"center",padding:20,position:"relative",overflow:"hidden"}}>
      {/* Decorative kolam dots background */}
      <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(circle,rgba(200,134,26,0.12) 1px,transparent 1px)",backgroundSize:"28px 28px",pointerEvents:"none"}}/>
      {/* Gold top border */}
      <div style={{position:"absolute",top:0,left:0,right:0,height:5,background:`linear-gradient(90deg,${C.wineD},${C.gold},${C.goldL},${C.gold},${C.wineD})`}}/>
      {/* Corner lotus motifs */}
      <div style={{position:"absolute",top:18,left:18,fontSize:28,opacity:0.18,color:C.gold,transform:"rotate(-30deg)"}}>🪷</div>
      <div style={{position:"absolute",top:18,right:18,fontSize:28,opacity:0.18,color:C.gold,transform:"rotate(30deg)"}}>🪷</div>
      <div style={{position:"absolute",bottom:18,left:18,fontSize:28,opacity:0.18,color:C.gold,transform:"rotate(30deg)"}}>🌺</div>
      <div style={{position:"absolute",bottom:18,right:18,fontSize:28,opacity:0.18,color:C.gold,transform:"rotate(-30deg)"}}>🌺</div>
      <div style={{background:C.white,borderRadius:20,padding:"clamp(24px, 6vw, 40px) clamp(18px, 7vw, 38px)",width:"100%",maxWidth:400,boxShadow:`0 30px 80px rgba(110,20,34,0.5),0 0 0 1px ${C.border}`,position:"relative"}}>
        {/* Gold top accent */}
        <div style={{position:"absolute",top:0,left:0,right:0,height:4,background:`linear-gradient(90deg,${C.gold},${C.goldL},${C.gold})`,borderRadius:"20px 20px 0 0"}}/>
        <div style={{textAlign:"center",marginBottom:30,paddingTop:6}}>
          <div style={{position:"relative",display:"inline-block",marginBottom:14}}>
            <img src={LOGO_DATA} alt="Kaarigai Designs" style={{width:90,height:90,borderRadius:14,objectFit:"cover",border:`3px solid ${C.gold}`,boxShadow:`0 0 20px ${C.gold}55`}}/>
            <div style={{position:"absolute",bottom:-8,left:"50%",transform:"translateX(-50%)",display:"flex",gap:4}}>
              {["🌸","🌼","🌸"].map((f,i)=><span key={i} style={{fontSize:12}}>{f}</span>)}
            </div>
          </div>
          <div style={{fontFamily:"Georgia,serif",fontSize:26,fontWeight:700,color:C.ink,marginTop:6,letterSpacing:"0.01em"}}>Kaarigai Designs</div>
          <div style={{fontSize:12,color:C.muted,marginTop:5,letterSpacing:"0.08em",textTransform:"uppercase",fontWeight:600}}>✦ Where Style Meets Craftsmanship ✦</div>
          <div style={{marginTop:10,display:"flex",justifyContent:"center",gap:4,fontSize:16,opacity:0.6}}>
            <span>🕌</span><span style={{color:C.border}}>·</span><span>🧵</span><span style={{color:C.border}}>·</span><span>🌺</span>
          </div>
        </div>
        <div style={{marginBottom:14}}>
          <label style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.08em",display:"block",marginBottom:6}}>Username</label>
          <input type="text" value={username} onChange={e=>setUsername(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handle()} style={{width:"100%",boxSizing:"border-box",border:`1.5px solid ${C.border}`,borderRadius:10,padding:"11px 14px",fontSize:14,color:C.ink,outline:"none",background:C.cream,fontFamily:"inherit"}}/>
        </div>
        <div style={{marginBottom:14}}>
          <label style={{fontSize:11,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:"0.08em",display:"block",marginBottom:6}}>Password</label>
          <div style={{position:"relative"}}>
            <input type={showPass?"text":"password"} value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handle()} style={{width:"100%",boxSizing:"border-box",border:`1.5px solid ${C.border}`,borderRadius:10,padding:"11px 44px 11px 14px",fontSize:14,color:C.ink,outline:"none",background:C.cream,fontFamily:"inherit"}}/>
            <button type="button" onClick={()=>setShowPass(x=>!x)} style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",fontSize:18,color:C.muted,padding:2,lineHeight:1}}>{showPass?"🙈":"👁"}</button>
          </div>
        </div>
        {err&&<div style={{background:C.redL,color:C.red,borderRadius:8,padding:"10px 14px",fontSize:13,marginBottom:14,border:`1px solid ${C.red}44`}}>⚠ {err}</div>}
        <button onClick={handle} disabled={loading} style={{width:"100%",background:`linear-gradient(135deg,${C.wineD},${C.wine},${C.wineL})`,color:"#FFF3E0",border:`1px solid ${C.gold}44`,borderRadius:12,padding:"13px",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"Georgia,serif",marginTop:8,opacity:loading?0.7:1,letterSpacing:"0.03em",boxShadow:`0 4px 20px ${C.wine}55`}}>{loading?"ஒரு நிமிடம்…":"🪷 நுழைக"}</button>
        <div style={{textAlign:"center",marginTop:18,fontSize:12,color:C.muted,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
          <span style={{color:C.border}}>❖</span>
          <span>Where Style Meets Craftsmanship ✦ Synced live</span>
          <span style={{color:C.border}}>❖</span>
        </div>
      </div>
      {/* Gold bottom border */}
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:5,background:`linear-gradient(90deg,${C.wineD},${C.gold},${C.goldL},${C.gold},${C.wineD})`}}/>
    </div>
  );
}

// ── ERROR BOUNDARY ────────────────────────────────────────────────────────────
class ErrorBoundary extends React.Component {
  constructor(props){super(props);this.state={crashed:false,error:""};}
  static getDerivedStateFromError(e){return{crashed:true,error:e.message};}
  render(){
    if(!this.state.crashed) return this.props.children;
    return(
      <div style={{minHeight:"100vh",background:"#2A1808",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
        <div style={{background:"#FFF8F0",borderRadius:18,padding:"36px 40px",maxWidth:500,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.5)"}}>
          <div style={{fontSize:36,marginBottom:12}}>⚠️</div>
          <div style={{fontSize:20,fontWeight:700,color:"#6E1422",marginBottom:8,fontFamily:"Georgia,serif"}}>Something went wrong</div>
          <div style={{fontSize:13,color:"#5A3E2B",marginBottom:20,lineHeight:1.6}}>{this.state.error}</div>
          <div style={{fontSize:13,color:"#8B6A4A",marginBottom:20,background:"#FDF5E8",borderRadius:8,padding:"12px 14px"}}>
            This can happen after a data import. Click below to clear the app cache and reload cleanly.<br/><br/>
            <strong>Your Supabase data is safe</strong> — this only clears the browser cache.
          </div>
          <button onClick={()=>{localStorage.clear();window.location.reload();}} style={{background:"linear-gradient(135deg,#6E1422,#9B2235)",color:"#FFF3E0",border:"none",borderRadius:10,padding:"12px 24px",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"Georgia,serif",width:"100%"}}>
            🔄 Clear Cache &amp; Reload
          </button>
        </div>
      </div>
    );
  }
}

// ── APP SHELL ─────────────────────────────────────────────────────────────────
const NAV_ITEMS=[{id:"dashboard",icon:"🪔",label:"Dashboard"},{id:"customers",icon:"🌺",label:"Customers"},{id:"orders",icon:"🧵",label:"Orders"},{id:"inventory",icon:"🪡",label:"Inventory"},{id:"staff",icon:"👘",label:"Team"},{id:"marketing",icon:"📯",label:"Marketing"},{id:"reports",icon:"📜",label:"Reports"}];

export default function App() {
  return <ErrorBoundary><AppShell/></ErrorBoundary>;
}

function AppShell() {
  const [ready,setReady]=useState(false);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggedIn,setLoggedIn]=useState(false);
  const [currentUser,setCurrentUser]=useState(null);
  const [active,setActive]=useState("dashboard");
  const [customers,setCustomers]=useState(INIT_CUSTOMERS);
  const [orders,setOrders]=useState(INIT_ORDERS);
  const [products,setProducts]=useState(INIT_PRODUCTS);
  const [staff,setStaff]=useState(INIT_STAFF);
  const [campaigns,setCampaigns]=useState(INIT_CAMPAIGNS);
  const [integrations,setIntegrations]=useState(INIT_INTEGRATIONS);
  const [users,setUsers]=useState(INIT_USERS);
  const [roles,setRoles]=useState(INIT_ROLES);
  const [toastMsg,setToastMsg]=useState("");const [toastType,setToastType]=useState("success");
  const [selfPwMod,setSelfPwMod]=useState(false);
  const [selfPw,setSelfPw]=useState({old:"",pw:"",pw2:""});
  const timer=useRef(null);
  const idleTimer=useRef(null);
  const storage=useStorage();
  const IDLE_MS=15*60*1000; // 15 minutes

  // session restore moved into data load effect below

  // ── Idle timer: reset on any user activity ────────────────────────────────
  // SESSION FIX: Use localStorage so refresh doesn't log out.
  // Only logout on: 15min idle OR manual logout button.
  const resetIdle=useCallback(()=>{
    clearTimeout(idleTimer.current);
    if(!loggedIn) return;
    // Update timestamp in localStorage on every activity
    const sess = sessionStorage.getItem('kd_session');
    if(sess) {
      try {
        sessionStorage.setItem('kd_session',JSON.stringify({userData:currentUser,ts:Date.now()}));
      } catch(e) {}
    }
    idleTimer.current=setTimeout(()=>{
      setLoggedIn(false);setCurrentUser(null);sessionStorage.removeItem('kd_session');
    },IDLE_MS);
  },[loggedIn,IDLE_MS,currentUser]);

  useEffect(()=>{
    if(!loggedIn) return;
    const evts=["mousemove","keydown","click","scroll","touchstart"];
    evts.forEach(e=>window.addEventListener(e,resetIdle,{passive:true}));
    resetIdle();
    return()=>{evts.forEach(e=>window.removeEventListener(e,resetIdle));clearTimeout(idleTimer.current);};
  },[loggedIn,resetIdle]);

  const toast=(msg,type="success")=>{setToastMsg(msg);setToastType(type);clearTimeout(timer.current);timer.current=setTimeout(()=>setToastMsg(""),3200);};

  // dataReady = true only AFTER we've populated state from storage.
  // This prevents the initial empty-state from overwriting Supabase.
  // IMPORTANT: declared BEFORE the load useEffect so the save effects never fire with empty state.
  const [dataReady,setDataReady]=useState(false);
  const dataLoadedRef=useRef(false);

  // Load from shared storage on mount
  useEffect(()=>{
    (async()=>{
      try{
        const [c,o,p,s,cp,intg,u,r]=await Promise.all([
          storage.get("k_customers"),storage.get("k_orders"),storage.get("k_products"),storage.get("k_staff"),
          storage.get("k_campaigns"),storage.get("k_integrations"),storage.get("k_users"),storage.get("k_roles")
        ]);
        const toArr = v => Array.isArray(v) ? v : [];
        if(c) setCustomers(toArr(c));
        // Sanitize orders on load — ensure all required fields exist to prevent crashes
        if(o) setOrders(toArr(o).map(ord=>({
          id: ord.id||ord.ref||"",
          customer: ord.customer||ord.fullName||"",
          customerId: ord.customerId||"",
          dressType: ord.dressType||"",
          productId: ord.productId||"",
          qty: ord.qty||1,
          totalAmount: Number(ord.totalAmount)||0,
          paidAmount: Number(ord.paidAmount)||0,
          balanceAmount: Number(ord.balanceAmount)||Math.max(0,(Number(ord.totalAmount)||0)-(Number(ord.paidAmount)||0)),
          payment: ord.payment||(Number(ord.paidAmount)>0&&Number(ord.paidAmount)>=Number(ord.totalAmount)?"Paid":Number(ord.paidAmount)>0?"Partial":"Unpaid"),
          method: ord.method||"Cash",
          status: ord.status||"Pending",
          tailoring: ord.tailoring||"Not Started",
          delivery: ord.delivery||ord.deliveryDate||"",
          notes: ord.notes||"",
          urgency: ord.urgency||"Normal",
          measurements: ord.measurements||{},
          createdAt: ord.createdAt||new Date().toISOString(),
        })));
        if(p) setProducts(toArr(p));if(s) setStaff(toArr(s));
        if(cp) setCampaigns(toArr(cp));if(intg) setIntegrations(intg);
        // Migrate old users: fill username from name if missing
        if(u) setUsers(toArr(u).map(x=>({...x,username:x.username||(x.name?x.name.split(' ')[0].toLowerCase():x.email||'user')})));
        if(r) setRoles(toArr(r).length?toArr(r):INIT_ROLES); else { setRoles(INIT_ROLES); storage.set("k_roles",INIT_ROLES); }
        // ── Restore session AFTER real data is loaded ────────────────────────
        // SESSION FIX: localStorage persists across refresh. Only 15-min idle clears it.
        try {
          const sess = sessionStorage.getItem('kd_session');
          if(sess) {
            const {userData} = JSON.parse(sess);
            // No time check here — localStorage persists forever until idle timeout or manual logout
            if(userData) {
              const freshUsers = toArr(u).map(x=>({...x,username:x.username||(x.name?x.name.split(' ')[0].toLowerCase():x.email||'user')}));
              const restored = freshUsers.find(x=>x.id===userData.id);
              if(restored && restored.status!=="Inactive") {
                setCurrentUser(restored);
                setLoggedIn(true);
                // Reset the idle timestamp so the 15-min countdown starts fresh from now
                sessionStorage.setItem('kd_session',JSON.stringify({userData:restored,ts:Date.now()}));
              } else {
                sessionStorage.removeItem('kd_session');
              }
            } else {
              sessionStorage.removeItem('kd_session');
            }
          }
        } catch(e2) { sessionStorage.removeItem('kd_session'); }
        // Mark data as loaded — use ref to signal, then setState in next tick
        // so all the above setStates have been queued first
        dataLoadedRef.current=true;
      }catch(e){}finally{
        setReady(true);
        // Delay dataReady by one tick so all setState calls above are batched first
        setTimeout(()=>setDataReady(true),0);
      }
    })();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);
  // Auto-sync customer.orders count and customer.spent from real orders data.
  // This fixes stale/zero values and self-heals whenever orders change.
  useEffect(()=>{
    if(!dataReady||orders.length===0) return;
    setCustomers(prev=>{
      let changed=false;
      const next=prev.map(c=>{
        const cOrders=orders.filter(o=>o.customerId===c.id&&o.status!=="Cancelled");
        const count=cOrders.length;
        const spent=cOrders.reduce((s,o)=>s+(o.totalAmount||0),0);
        if(c.orders!==count||c.spent!==spent){changed=true;return{...c,orders:count,spent};}
        return c;
      });
      return changed?next:prev;
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[orders,dataReady]);
  // Extra guard: never write an empty array if Supabase previously had data (prevents wipe on deploy).
  useEffect(()=>{if(dataReady&&customers.length>0)storage.set("k_customers",customers);},[customers,dataReady]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(()=>{if(dataReady&&orders.length>0)storage.set("k_orders",orders);},[orders,dataReady]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(()=>{if(dataReady&&products.length>0)storage.set("k_products",products);},[products,dataReady]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(()=>{if(dataReady&&staff.length>0)storage.set("k_staff",staff);},[staff,dataReady]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(()=>{if(dataReady&&campaigns.length>0)storage.set("k_campaigns",campaigns);},[campaigns,dataReady]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(()=>{if(dataReady)storage.set("k_integrations",integrations);},[integrations,dataReady]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(()=>{if(dataReady&&users.length>0)storage.set("k_users",users);},[users,dataReady]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(()=>{if(dataReady&&roles.length>0)storage.set("k_roles",roles);},[roles,dataReady]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── REAL-TIME SYNC: Poll Supabase every 30s for changes from other devices ──
  // This ensures orders, customers and other data updated on one device
  // automatically appear on all other logged-in sessions within 30 seconds.
  useEffect(()=>{
    if(!dataReady||!GS_SCRIPT_URL) return;
    const poll=async()=>{
      try{
        const [o,c]=await Promise.all([storage.get("k_orders"),storage.get("k_customers")]);
        const toArr=v=>Array.isArray(v)?v:[];
        // Only update if remote data differs (compare stringified length as a quick check)
        const remoteOrders=toArr(o).map(ord=>({
          id:ord.id||"",customer:ord.customer||"",customerId:ord.customerId||"",
          dressType:ord.dressType||"",productId:ord.productId||"",qty:ord.qty||1,
          totalAmount:Number(ord.totalAmount)||0,paidAmount:Number(ord.paidAmount)||0,
          balanceAmount:Number(ord.balanceAmount)||0,
          payment:ord.payment||"Unpaid",method:ord.method||"Cash",
          status:ord.status||"Pending",tailoring:ord.tailoring||"Not Started",
          delivery:ord.delivery||"",notes:ord.notes||"",urgency:ord.urgency||"Normal",
          measurements:ord.measurements||{},createdAt:ord.createdAt||"",
          deliveryMethod:ord.deliveryMethod||"",trackingId:ord.trackingId||"",
          cancelReason:ord.cancelReason||"",
        }));
        // Update state — React will skip re-render if nothing changed
        if(o) setOrders(prev=>{
          const prevStr=JSON.stringify(prev.map(x=>x.id+x.status+x.paidAmount+x.tailoring));
          const nextStr=JSON.stringify(remoteOrders.map(x=>x.id+x.status+x.paidAmount+x.tailoring));
          return prevStr===nextStr?prev:remoteOrders;
        });
        if(c) setCustomers(prev=>{
          const remC=toArr(c);
          const prevStr=JSON.stringify(prev.map(x=>x.id+x.orders+x.spent+(x.whatsapp_group_member?"1":"0")));
          const nextStr=JSON.stringify(remC.map(x=>x.id+(x.orders||0)+(x.spent||0)+(x.whatsapp_group_member?"1":"0")));
          return prevStr===nextStr?prev:remC;
        });
      }catch(e){}
    };
    const interval=setInterval(poll,30000); // Poll every 30 seconds
    return()=>clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[dataReady]);

  useEffect(()=>{
    const l=document.createElement("link");l.href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400&family=Tiro+Devanagari+Sanskrit:ital@0;1&display=swap";l.rel="stylesheet";document.head.appendChild(l);
    // PWA meta tags for iOS + Android home screen install
    const setMeta=(n,v,attr="name")=>{let m=document.querySelector(`meta[${attr}="${n}"]`);if(!m){m=document.createElement("meta");m.setAttribute(attr,n);document.head.appendChild(m);}m.setAttribute("content",v);};
    setMeta("apple-mobile-web-app-capable","yes");
    setMeta("apple-mobile-web-app-status-bar-style","black-translucent");
    setMeta("apple-mobile-web-app-title","Kaarigai CRM");
    setMeta("mobile-web-app-capable","yes");
    setMeta("application-name","Kaarigai CRM");
    setMeta("theme-color","#6E1422");
    // Safe area padding for iPhone notch/home indicator
    setMeta("viewport","width=device-width, initial-scale=1, viewport-fit=cover");
    // Inject mobile-responsive global styles
    const s=document.createElement("style");s.id="kd-mobile";s.textContent=`
      *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
      html,body{height:100%;overscroll-behavior:none;-webkit-overflow-scrolling:touch;}
      body{margin:0;padding:0;}
      input,select,textarea,button{font-size:16px !important;}
      /* Safe area insets for iPhone notch / home bar */
      .kd-safe-top{padding-top:max(12px,env(safe-area-inset-top));}
      .kd-safe-bottom{padding-bottom:max(10px,env(safe-area-inset-bottom));}
      .kd-bottom-bar{padding-bottom:max(8px,env(safe-area-inset-bottom));}
      /* Mobile card styles */
      @media(max-width:767px){
        .kd-card{background:#FFFDF4;border-radius:14px;border:1px solid #E2C98A;margin-bottom:10px;overflow:hidden;box-shadow:0 1px 4px rgba(28,16,7,0.06);}
        .kd-card-row{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #F5EBCF;}
        .kd-card-row:last-child{border-bottom:none;}
        .kd-pill{display:inline-flex;align-items:center;padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;}
        .kd-fab{position:fixed;right:16px;bottom:calc(64px + max(8px,env(safe-area-inset-bottom)));width:54px;height:54px;border-radius:27px;border:none;background:linear-gradient(135deg,#6E1422,#9B2335);color:#FBF5E8;font-size:24px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(110,20,34,0.45);cursor:pointer;z-index:150;-webkit-tap-highlight-color:transparent;}
        .kd-action-row{display:flex;gap:8px;padding:10px 14px;background:#FBF5E8;border-top:1px solid #F5EBCF;}
        .kd-section-title{font-size:11px;font-weight:700;color:#9C7D5A;text-transform:uppercase;letter-spacing:0.06em;padding:12px 14px 6px;}
      }
      @media(min-width:768px){.kd-fab{display:none !important;}}
      /* Smooth scrolling throughout */
      main,aside,.kd-scroll{-webkit-overflow-scrolling:touch;scroll-behavior:smooth;}
      /* Remove blue flash on tap */
      button,a,[role=button]{-webkit-tap-highlight-color:transparent;touch-action:manipulation;}
      /* Scrollbars */
      ::-webkit-scrollbar{width:3px;height:3px;}
      ::-webkit-scrollbar-thumb{background:rgba(200,134,26,0.25);border-radius:3px;}
      ::-webkit-scrollbar-track{background:transparent;}
    `;
    if(!document.getElementById("kd-mobile"))document.head.appendChild(s);
  },[]);
  const [dbConfigOpen,setDbConfigOpen]=useState(false);
  const [importOpen,setImportOpen]=useState(false);

  if(!ready) return <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:`linear-gradient(160deg,${C.wineD},#2A1808)`,flexDirection:"column",gap:12}}><div style={{fontSize:40}}>🪔</div><div style={{color:C.goldL,fontSize:15,fontFamily:"Georgia,serif",letterSpacing:"0.08em"}}>கால்நடை ஏற்றுவோம்…</div><div style={{color:`${C.gold}55`,fontSize:12,marginTop:4}}>Loading Kaarigai Designs CRM</div></div>;
  if(!loggedIn) return <Login users={users} onLogin={u=>{setCurrentUser(u);setLoggedIn(true);sessionStorage.setItem('kd_session',JSON.stringify({userData:u,ts:Date.now()}));}}/>;

  // Permissions: read directly from whatever role is set in the DB — no hardcoding
  const isAdmin = roles.find(r=>r.id===currentUser?.roleId)?.name==="Admin";

  const perm = (mod) => canAccess(currentUser,roles,mod,"write");
  const canRead = (mod) => canAccess(currentUser,roles,mod,"read");



  const visibleNav = NAV_ITEMS.filter(n=>n.id==="users"?isAdmin:canRead(n.id));
  const stockAlerts=products.filter(p=>p.stock<=p.lowAt).length;
  const todayDeliveries=orders.filter(o=>o.delivery===todayStr&&!["Delivered","Cancelled"].includes(o.status));
  const tomDeliveries=orders.filter(o=>o.delivery===tomorrowStr&&!["Delivered","Cancelled"].includes(o.status));

  // Self password change
  const saveSelfPw=()=>{
    if(!selfPw.pw.trim())return toast("New password required","error");
    if(selfPw.pw!==selfPw.pw2)return toast("Passwords do not match","error");
    if(selfPw.old!==currentUser.password)return toast("Current password incorrect","error");
    setUsers(p=>p.map(u=>u.id===currentUser.id?{...u,password:selfPw.pw,pwChanged:todayStr}:u));
    setCurrentUser(u=>({...u,password:selfPw.pw}));
    toast("Password changed ✓");setSelfPwMod(false);setSelfPw({old:"",pw:"",pw2:""});
  };

  const pages={
    dashboard:<Dashboard customers={customers} orders={orders} products={products} isAdmin={isAdmin}/>,
    customers:<Customers customers={customers} setCustomers={setCustomers} integrations={integrations} toast={toast} canWrite={perm("customers")}/>,
    orders:<Orders orders={orders} setOrders={setOrders} customers={customers} setCustomers={setCustomers} products={products} integrations={integrations} toast={toast} canWrite={perm("orders")} canPatch={canRead("orders")} storage={storage}/>,
    inventory:<Inventory products={products} setProducts={setProducts} toast={toast} canWrite={perm("inventory")} storage={storage}/>,
    staff:<Staff staff={staff} setStaff={setStaff} users={users} setUsers={setUsers} roles={roles} setRoles={setRoles} toast={toast} canWrite={perm("staff")} currentUser={currentUser}/>,
    marketing:<Marketing campaigns={campaigns} setCampaigns={setCampaigns} customers={customers} integrations={integrations} setIntegrations={setIntegrations} toast={toast} canWrite={perm("marketing")}/>,
    reports:<Reports customers={customers} orders={orders} products={products} isAdmin={isAdmin} canWrite={perm("reports")} onImportOpen={()=>setImportOpen(true)}/>
  };

  const firstAccessible = visibleNav[0]?.id || "dashboard";
  if(!canRead(active) && active !== firstAccessible) setActive(firstAccessible);

  const NC={dashboard:C.goldL,customers:"#F9A8D4",orders:"#6EE7B7",inventory:"#FCD34D",staff:"#C4B5FD",marketing:"#FCA5A5",reports:"#7DD3FC",users:"#C4B5FD"};

  // Sidebar content — shared between desktop fixed and mobile overlay
  const SidebarContent = ({onNavClick}) => (
    <>
      <div style={{height:4,background:`linear-gradient(90deg,${C.wineD},${C.gold},${C.goldL},${C.gold},${C.wineD})`,flexShrink:0}}/>
      <div style={{padding:"16px 16px 12px",borderBottom:"1px solid rgba(200,134,26,0.18)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{position:"relative",flexShrink:0}}>
            <img src={LOGO_DATA} alt="logo" style={{width:46,height:46,borderRadius:9,objectFit:"cover",border:`2px solid ${C.gold}`,boxShadow:`0 0 14px ${C.gold}55`}}/>
            <div style={{position:"absolute",bottom:-3,right:-3,width:13,height:13,background:C.gold,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:7}}>🪔</div>
          </div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontFamily:"Georgia,serif",fontSize:16,fontWeight:700,color:C.goldL,lineHeight:1.1}}>Kaarigai</div>
            <div style={{fontSize:9,color:"rgba(232,168,48,0.5)",marginTop:2,textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:600}}>Designs CRM</div>
          </div>
          {isMobile&&<button onClick={()=>setSidebarOpen(false)} style={{background:"none",border:"none",color:"rgba(232,168,48,0.5)",fontSize:22,cursor:"pointer",padding:"2px 6px",lineHeight:1}}>×</button>}
        </div>
      </div>
      <div style={{textAlign:"center",fontSize:9,color:`${C.gold}44`,padding:"5px 0",letterSpacing:"0.2em"}}>❖ ❖ ❖</div>
      <nav style={{flex:1,padding:"4px 8px",display:"flex",flexDirection:"column",gap:2,overflowY:"auto"}}>
        {visibleNav.map(item=>{
          const isA=active===item.id;
          const accent=NC[item.id]||C.goldL;
          return <button key={item.id} onClick={()=>{setActive(item.id);onNavClick&&onNavClick();}} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"10px 11px",borderRadius:8,border:"none",background:isA?`${accent}1A`:"transparent",color:isA?accent:"rgba(255,241,200,0.45)",fontWeight:isA?700:400,fontSize:13,cursor:"pointer",borderLeft:isA?`3px solid ${accent}`:"3px solid transparent",textAlign:"left",fontFamily:"inherit",transition:"all 0.15s"}}><span style={{fontSize:15,width:20,textAlign:"center",flexShrink:0}}>{item.icon}</span><span style={{flex:1}}>{item.label}</span>{isA&&<span style={{width:5,height:5,borderRadius:"50%",background:accent,display:"inline-block",boxShadow:`0 0 5px ${accent}`}}/>}</button>;
        })}
      </nav>
      <div style={{textAlign:"center",fontSize:9,color:`${C.gold}44`,letterSpacing:"0.2em",padding:"4px 0"}}>❖ ❖ ❖</div>
      <div style={{padding:"10px 12px 14px",borderTop:"1px solid rgba(200,134,26,0.15)"}}>
        <div style={{background:"rgba(200,134,26,0.08)",borderRadius:9,padding:"9px 11px",border:"1px solid rgba(200,134,26,0.18)"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:7}}>
            <div style={{width:30,height:30,background:`linear-gradient(135deg,${C.gold},${C.wine})`,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:C.white,fontWeight:700,flexShrink:0}}>{(currentUser?.name||"?")[0]}</div>
            <div style={{minWidth:0,flex:1}}><div style={{fontSize:12,fontWeight:600,color:C.goldL,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{currentUser?.name}</div><div style={{fontSize:9,color:"rgba(232,168,48,0.45)"}}>{currentUser?.roleName}</div></div>
            <button onClick={()=>{setLoggedIn(false);setCurrentUser(null);sessionStorage.removeItem('kd_session');}} style={{background:"rgba(155,35,53,0.3)",border:`1px solid ${C.wine}55`,color:"rgba(255,200,180,0.7)",cursor:"pointer",fontSize:11,flexShrink:0,width:26,height:26,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center"}} title="Sign out">⏻</button>
          </div>
          <button onClick={()=>{setSelfPw({old:"",pw:"",pw2:""});setSelfPwMod(true);setSidebarOpen(false);}} style={{width:"100%",background:"rgba(200,134,26,0.1)",border:"1px solid rgba(200,134,26,0.22)",borderRadius:6,color:"rgba(232,168,48,0.7)",fontSize:10,fontWeight:600,padding:"5px 8px",cursor:"pointer",fontFamily:"inherit",textAlign:"center"}}>🔑 Change Password</button>
        </div>
      </div>
      <div style={{height:4,background:`linear-gradient(90deg,${C.wineD},${C.gold},${C.goldL},${C.gold},${C.wineD})`,flexShrink:0}}/>
    </>
  );

  // Bottom tab bar items (mobile — show max 5 most used)
  const bottomTabs = visibleNav.slice(0, 5);

  return(
    <>
    <div style={{display:"flex",minHeight:"100vh",background:C.cream,backgroundImage:"radial-gradient(circle,rgba(200,134,26,0.06) 1px,transparent 1px)",backgroundSize:"32px 32px",fontFamily:"'Noto Serif','Georgia',serif"}}>

      {/* ── DESKTOP SIDEBAR (≥1024px) ── */}
      {!isMobile&&!isTablet&&(
        <aside style={{width:252,background:`linear-gradient(180deg,${C.wineD} 0%,#4A0E18 45%,#2A1808 100%)`,display:"flex",flexDirection:"column",flexShrink:0,position:"sticky",top:0,height:"100vh",overflowY:"auto",boxShadow:`6px 0 24px rgba(110,20,34,0.4)`,borderRight:`1px solid ${C.gold}44`}}>
          <SidebarContent/>
        </aside>
      )}

      {/* ── TABLET SIDEBAR (768-1023px) — collapsible overlay ── */}
      {isTablet&&!isMobile&&(
        <>
          {sidebarOpen&&<div onClick={()=>setSidebarOpen(false)} style={{position:"fixed",inset:0,background:"rgba(26,8,4,0.6)",zIndex:200}}/>}
          <aside style={{position:"fixed",top:0,left:0,height:"100vh",width:260,background:`linear-gradient(180deg,${C.wineD} 0%,#4A0E18 45%,#2A1808 100%)`,display:"flex",flexDirection:"column",zIndex:201,transform:sidebarOpen?"translateX(0)":"translateX(-100%)",transition:"transform 0.28s cubic-bezier(0.4,0,0.2,1)",boxShadow:"6px 0 32px rgba(110,20,34,0.5)"}}>
            <SidebarContent onNavClick={()=>setSidebarOpen(false)}/>
          </aside>
        </>
      )}

      {/* ── MOBILE SIDEBAR (< 768px) — full overlay drawer ── */}
      {isMobile&&(
        <>
          {sidebarOpen&&<div onClick={()=>setSidebarOpen(false)} style={{position:"fixed",inset:0,background:"rgba(26,8,4,0.65)",zIndex:300}}/>}
          <aside style={{position:"fixed",top:0,left:0,height:"100vh",width:Math.min(window.innerWidth*0.82,300),background:`linear-gradient(180deg,${C.wineD} 0%,#4A0E18 45%,#2A1808 100%)`,display:"flex",flexDirection:"column",zIndex:301,transform:sidebarOpen?"translateX(0)":"translateX(-100%)",transition:"transform 0.25s cubic-bezier(0.4,0,0.2,1)",boxShadow:"8px 0 40px rgba(110,20,34,0.6)"}}>
            <SidebarContent onNavClick={()=>setSidebarOpen(false)}/>
          </aside>
        </>
      )}

      {/* ── MAIN CONTENT ── */}
      <main style={{flex:1,overflowY:"auto",minWidth:0,display:"flex",flexDirection:"column"}}>

        {/* ── TOP HEADER BAR ── */}
        <div style={{background:C.white,borderBottom:`1px solid ${C.border}`,padding:isMobile?"max(10px,env(safe-area-inset-top)) 14px 10px":"12px 22px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:100,boxShadow:`0 2px 8px ${C.border}55`,gap:8,flexWrap:"nowrap"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,minWidth:0,flex:1}}>
            {/* Hamburger — tablet & mobile */}
            {(isMobile||isTablet)&&(
              <button onClick={()=>setSidebarOpen(x=>!x)} style={{background:`linear-gradient(135deg,${C.wineD},${C.wine})`,border:"none",borderRadius:8,width:36,height:36,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,cursor:"pointer",flexShrink:0,boxShadow:`0 2px 8px ${C.wine}44`}}>
                <span style={{width:16,height:2,background:C.goldL,borderRadius:2,display:"block"}}/>
                <span style={{width:16,height:2,background:C.goldL,borderRadius:2,display:"block"}}/>
                <span style={{width:16,height:2,background:C.goldL,borderRadius:2,display:"block"}}/>
              </button>
            )}
            {/* Logo + page title */}
            {isMobile?(
              <div style={{display:"flex",alignItems:"center",gap:7,minWidth:0}}>
                <img src={LOGO_DATA} alt="K" style={{width:30,height:30,borderRadius:6,objectFit:"cover",border:`1.5px solid ${C.gold}`,flexShrink:0}}/>
                <span style={{fontSize:14,fontWeight:700,color:C.wine,fontFamily:"Georgia,serif",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{NAV_ITEMS.find(n=>n.id===active)?.label||"Dashboard"}</span>
              </div>
            ):(
              <div style={{fontSize:13,color:C.muted,fontFamily:"Georgia,serif",whiteSpace:"nowrap"}}><span style={{color:C.wine,fontWeight:700}}>Kaarigai Designs</span> <span style={{color:C.border}}>›</span> {NAV_ITEMS.find(n=>n.id===active)?.label}</div>
            )}
          </div>
          {/* Right side alerts + badges */}
          <div style={{display:"flex",alignItems:"center",gap:isMobile?5:7,flexShrink:0}}>
            {todayDeliveries.length>0&&<button onClick={()=>setActive("dashboard")} style={{background:"#FFF0F0",border:`1.5px solid ${C.red}`,borderRadius:7,padding:isMobile?"5px 7px":"5px 11px",fontSize:11,color:C.red,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>{isMobile?`🪔${todayDeliveries.length}`:`🪔 ${todayDeliveries.length} Due Today`}</button>}
            {tomDeliveries.length>0&&!isMobile&&<button onClick={()=>setActive("dashboard")} style={{background:C.amberL,border:`1.5px solid ${C.amber}`,borderRadius:7,padding:"5px 11px",fontSize:11,color:C.amber,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>🌼 {tomDeliveries.length} Due Tomorrow</button>}
            {stockAlerts>0&&!isMobile&&<button onClick={()=>setActive("inventory")} style={{background:C.amberL,border:`1px solid ${C.border}`,borderRadius:7,padding:"5px 11px",fontSize:11,color:C.amber,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>🌿 {stockAlerts} Low Stock</button>}
            <SyncBadge onConfigure={()=>setDbConfigOpen(true)}/>
            {!isMobile&&<div style={{fontSize:11,color:C.muted,fontFamily:"Georgia,serif",whiteSpace:"nowrap"}}>📅 {new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}</div>}
          </div>
        </div>

        {/* ── PAGE CONTENT ── */}
        <div style={{padding:isMobile?"14px 12px 80px":isTablet?"20px 20px 50px":"26px 26px 50px",flex:1}}>{pages[active]||pages.dashboard}</div>

        {/* ── MOBILE BOTTOM TAB BAR ── */}
        {isMobile&&(
          <nav className="kd-bottom-bar" style={{position:"fixed",bottom:0,left:0,right:0,background:`linear-gradient(180deg,${C.wineD},#2A0A10)`,borderTop:`2px solid ${C.gold}44`,display:"flex",alignItems:"stretch",zIndex:200,boxShadow:"0 -4px 20px rgba(110,20,34,0.5)"}}>
            {bottomTabs.map(item=>{
              const isA=active===item.id;
              const accent=NC[item.id]||C.goldL;
              return(
                <button key={item.id} onClick={()=>setActive(item.id)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,padding:"8px 2px 10px",border:"none",background:"transparent",color:isA?accent:"rgba(255,241,200,0.38)",cursor:"pointer",fontFamily:"inherit",borderTop:isA?`2px solid ${accent}`:"2px solid transparent",transition:"all 0.15s",minWidth:0}}>
                  <span style={{fontSize:18,lineHeight:1}}>{item.icon}</span>
                  <span style={{fontSize:9,fontWeight:isA?700:500,letterSpacing:"0.02em",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:48}}>{item.label}</span>
                </button>
              );
            })}
            {/* More button if more than 5 nav items */}
            {visibleNav.length>5&&(
              <button onClick={()=>setSidebarOpen(true)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,padding:"8px 2px 10px",border:"none",background:"transparent",color:"rgba(255,241,200,0.38)",cursor:"pointer",fontFamily:"inherit",borderTop:"2px solid transparent"}}>
                <span style={{fontSize:18}}>☰</span>
                <span style={{fontSize:9,fontWeight:500}}>More</span>
              </button>
            )}
          </nav>
        )}

      </main>
      <Toast msg={toastMsg} type={toastType}/>
      {selfPwMod&&(
        <div onClick={e=>{if(e.target===e.currentTarget)setSelfPwMod(false);}} style={{position:"fixed",inset:0,background:"rgba(26,8,4,0.70)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{background:C.white,borderRadius:18,width:"100%",maxWidth:400,boxShadow:"0 30px 90px rgba(0,0,0,0.35)",border:`1px solid ${C.border}`}}>
            <div style={{padding:"20px 24px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <h3 style={{margin:0,fontSize:18,fontWeight:700,color:C.ink,fontFamily:"Georgia,serif"}}>🔑 Change My Password</h3>
              <button onClick={()=>setSelfPwMod(false)} style={{background:"none",border:"none",fontSize:24,color:C.muted,cursor:"pointer"}}>×</button>
            </div>
            <div style={{padding:"22px 24px",display:"flex",flexDirection:"column",gap:14}}>
              <div style={{background:C.creamy,borderRadius:10,padding:"12px 16px",fontSize:13,color:C.inkL,border:`1px solid ${C.border}`}}>Signed in as <b>{currentUser?.name}</b> · {currentUser?.email}</div>
              <Inp label="Current Password" type="password" value={selfPw.old} onChange={v=>setSelfPw(x=>({...x,old:v}))} required/>
              <Inp label="New Password" type="password" value={selfPw.pw} onChange={v=>setSelfPw(x=>({...x,pw:v}))} required/>
              <Inp label="Confirm New Password" type="password" value={selfPw.pw2} onChange={v=>setSelfPw(x=>({...x,pw2:v}))} required/>
            </div>
            <div style={{padding:"16px 24px",borderTop:`1px solid ${C.border}`,display:"flex",gap:10,justifyContent:"flex-end",background:C.cream,borderRadius:"0 0 18px 18px"}}>
              <Btn variant="secondary" onClick={()=>setSelfPwMod(false)}>Cancel</Btn>
              <Btn onClick={saveSelfPw}>Update Password</Btn>
            </div>
          </div>
        </div>
      )}
    {dbConfigOpen&&<DbConfigModal onClose={()=>setDbConfigOpen(false)}/>}
    {importOpen&&<DataImportModal onClose={()=>setImportOpen(false)} onImport={(mapped, setProgress, onDone)=>{
      // Merge imported data with existing, avoiding duplicate IDs
      const merge = (existing, incoming, idKey="id") => {
        const existIds = new Set(existing.map(x=>x[idKey]));
        const newItems = incoming.filter(x=>!existIds.has(x[idKey]));
        return [...existing, ...newItems];
      };
      setProgress("Adding customers…");
      setCustomers(prev=>{
        const next = merge(prev, mapped.customers);
        storage.set("k_customers", next);
        return next;
      });
      setProgress("Adding orders…");
      setOrders(prev=>{
        const next = merge(prev, mapped.orders);
        storage.set("k_orders", next);
        return next;
      });
      setProgress("Adding inventory…");
      setProducts(prev=>{
        const next = merge(prev, mapped.products);
        storage.set("k_products", next);
        return next;
      });
      setProgress("Adding staff…");
      setStaff(prev=>{
        const next = merge(prev, mapped.staff);
        storage.set("k_staff", next);
        return next;
      });
      setProgress("Saving to Google Sheets…");
      setTimeout(()=>{
        onDone({
          orders: mapped.orders.length,
          customers: mapped.customers.length,
          products: mapped.products.length,
          staff: mapped.staff.length,
        });
      }, 800);
    }}/>}
    </div></>
  );
}
