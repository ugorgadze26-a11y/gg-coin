// GG Coin interactive prototype. This is not authentication or a blockchain wallet.
const $=id=>document.getElementById(id);
$("year").textContent=new Date().getFullYear();
const KEY="ggcoin_demo_v1";
const initial=()=>({name:"",main:750,pay:500,history:[]});
let state=initial();
let authMessageKey="";
let transferMessageKey="";
const fallbackMessages={demoProfile:"Demo profile: {name}",minName:"Please enter at least 2 characters.",recipientRequired:"Enter a recipient label and a positive amount.",insufficientBalance:"Not enough demo balance for this transfer.",transferSaved:"Demo transfer recorded locally. No funds moved.",emptyHistory:"No demo transfers yet.",confirmReset:"Reset this local demo profile and its sample history?"};
const t=(key,vars={})=>{let value=window.GG_I18N?.t(key,vars)||fallbackMessages[key]||key;return value.replace(/\\{(\\w+)\\}/g,(_,name)=>vars[name]??"");};
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v.name==="string"&&Number.isFinite(v.main)&&Number.isFinite(v.pay)&&Array.isArray(v.history))state=v;}catch(e){}}
function render(){
 const active=!!state.name;
 $("authPanel").hidden=active;$("walletPanel").hidden=!active;
 $("authMessage").textContent=authMessageKey?t(authMessageKey):"";
 if(!active)return;
 $("profileGreeting").textContent=t("demoProfile",{name:state.name});
 $("resetDemo").textContent=t("resetDemo");
 $("transferMessage").textContent=transferMessageKey?t(transferMessageKey):"";
 $("mainBalance").textContent=state.main.toFixed(2).replace(/\.00$/,"");
 $("payBalance").textContent=state.pay.toFixed(2).replace(/\.00$/,"");
 $("totalBalance").textContent=(state.main+state.pay).toFixed(2).replace(/\.00$/,"");
 const list=$("historyList");list.replaceChildren();
 if(!state.history.length){const li=document.createElement("li");li.className="empty-history";li.textContent=t("emptyHistory");list.append(li);return;}
 state.history.slice().reverse().forEach(item=>{const li=document.createElement("li");const left=document.createElement("span");left.textContent=item.asset+" → "+item.to;const right=document.createElement("b");right.textContent="−"+Number(item.amount).toFixed(2);li.append(left,right);list.append(li);});
}
$("profileForm").addEventListener("submit",e=>{e.preventDefault();const name=$("displayName").value.trim();if(name.length<2){authMessageKey="minName";$("authMessage").textContent=t(authMessageKey);return;}state=initial();state.name=name;authMessageKey="";transferMessageKey="";save();render();});
$("transferForm").addEventListener("submit",e=>{e.preventDefault();const asset=$("assetSelect").value;const to=$("recipient").value.trim();const amount=Number($("amount").value);const msg=$("transferMessage");transferMessageKey="";if(!to||!Number.isFinite(amount)||amount<=0){transferMessageKey="recipientRequired";msg.textContent=t(transferMessageKey);return;}if(amount>state[asset]){transferMessageKey="insufficientBalance";msg.textContent=t(transferMessageKey);return;}state[asset]=Math.round((state[asset]-amount)*100)/100;state.history.push({asset:asset==="pay"?"GG Pay":"GG Main",to,amount,at:new Date().toISOString()});save();transferMessageKey="transferSaved";render();e.target.reset();});
$("resetDemo").addEventListener("click",()=>{if(!confirm(t("confirmReset")))return;state=initial();authMessageKey="";transferMessageKey="";try{localStorage.removeItem(KEY);}catch(e){}render();});
$("clearHistory").addEventListener("click",()=>{state.history=[];save();render();});
load();render();
document.addEventListener("ggcoin:languagechange",()=>render());