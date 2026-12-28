var run=false,w=0,l=0;
var pairs=[["XAU/USD","PAXGUSDT",2],["EUR/USD","EURUSDT",5],["GBP/USD","GBPUSDT",5]];
function e(i){return document.getElementById(i)}
function hide(){e("intro").style.display="none";localStorage.kp?enter():e("login").classList.remove("hidden")}
setTimeout(hide,2500);
function doLogin(){if(!e("u").value||!e("p").value)return alert("Enter details");
localStorage.kp=e("u").value;localStorage.bal=e("b").value;localStorage.risk=e("r").value;enter()}
function enter(){e("login").classList.add("hidden");e("home").classList.remove("hidden");
e("hello").innerText="Hello, "+localStorage.kp;e("bal").innerText="$"+localStorage.bal;
e("risk").innerText=localStorage.risk+"% / trade"}
function log(x){x?w++:l++;e("j").innerText="Wins: "+w+" • Losses: "+l}
function ema(a,p){var k=2/(p+1),v=a[0];for(var i=1;i<a.length;i++)v=a[i]*k+v*(1-k);return v}
function rsi(a){var g=0,d=0;for(var i=a.length-14;i<a.length;i++){var x=a[i]-a[i-1];x>0?g+=x:d-=x}return d?100-100/(1+g/d):100}
async function data(s,i){var u="https://api.binance.com/api/v3/klines?symbol="+s+"&interval="+i+"&limit=100";
var j=await(await fetch(u)).json();return j.map(function(k){return parseFloat(k[4])})}
async function scan(){e("st").innerText="Status: Analysing real market...";var html="";
for(var n=0;n<pairs.length;n++){try{
var m=await data(pairs[n][1],"15m"),h=await data(pairs[n][1],"1h");
var p=m[m.length-1],R=rsi(m),bull=0,bear=0;
ema(h,20)>ema(h,50)?bull+=2:bear+=2;ema(m,20)>ema(m,50)?bull+=2:bear+=2;
p>ema(m,20)?bull+=2:bear+=2;ema(m,12)>ema(m,26)?bull+=2:bear+=2;
if(R>52&&R<72)bull+=2;else if(R<48&&R>28)bear+=2;
var dir="WAIT",cls="wait";if(bull>=8)dir="BUY",cls="buy";if(bear>=8)dir="SELL",cls="sell";
var atr=0;for(var i=m.length-14;i<m.length;i++)atr+=Math.abs(m[i]-m[i-1]);atr/=14;
var sl=dir=="BUY"?p-15*atr:p+15*atr,tp=dir=="BUY"?p+30*atr:p-30*atr,d=pairs[n][2];
html+='<div class="card"><h3>'+pairs[n][0]+'<span class="badge '+cls+'">'+dir+' '+Math.max(bull,bear)+'/10</span></h3>';
html+='<div class="row"><span class="muted">Entry</span><b>'+p.toFixed(d)+'</b></div>';
html+='<div class="row"><span class="muted">RSI</span><b>'+R.toFixed(1)+'</b></div>';
html+=dir!="WAIT"?'<div class="row"><span class="muted">Stop Loss</span><b class="sell">'+sl.toFixed(d)+'</b></div><div class="row"><span class="muted">Take Profit</span><b class="buy">'+tp.toFixed(d)+'</b></div><div class="row"><span class="muted">RR</span><b>1:2</b></div></div>':'<p class="muted">No clean setup. Wait.</p></div>';
}catch(x){html+='<div class="card">'+pairs[n][0]+' unavailable</div>'}
e("out").innerHTML=html}
e("st").innerText="Status: Running • "+new Date().toLocaleTimeString()}
function toggle(){run=!run;e("btn").innerText=run?"■ STOP BOT":"▶ START BOT";if(run)scan()}
