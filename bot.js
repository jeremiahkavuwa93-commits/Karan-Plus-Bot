var run=false,w=0,l=0;
var pairs=[["XAU/USD","GC=F",2],["EUR/USD","EURUSD=X",5],["GBP/USD","GBPUSD=X",5],["USD/JPY","JPY=X",3]];
function e(i){return document.getElementById(i)}
function hide(){e("intro").style.display="none";localStorage.kp?enter():e("login").classList.remove("h")}
setTimeout(hide,2500);
function doLogin(){if(!e("u").value||!e("p").value)return alert("Enter details");
localStorage.kp=e("u").value;localStorage.bal=e("b").value;localStorage.risk=e("r").value;enter()}
function enter(){e("login").classList.add("h");e("home").classList.remove("h");
e("hello").innerText="Hello, "+localStorage.kp;e("bal").innerText="$"+localStorage.bal;
e("risk").innerText="Risk "+localStorage.risk+"% per trade"}
function log(x){x?w++:l++;e("j").innerText="Wins: "+w+" • Losses: "+l}
function ema(a,p){var k=2/(p+1),v=a[0];for(var i=1;i<a.length;i++)v=a[i]*k+v*(1-k);return v}
function rsi(a){var g=0,d=0;for(var i=a.length-14;i<a.length;i++){var x=a[i]-a[i-1];x>0?g+=x:d-=x}return d?100-100/(1+g/d):100}
async function data(s,i,r){var u="https://query1.finance.yahoo.com/v8/finance/chart/"+s+"?interval="+i+"&range="+r;
var j=await(await fetch("https://api.allorigins.win/raw?url="+encodeURIComponent(u))).json();
return j.chart.result[0].indicators.quote[0].close.filter(Boolean)}
async function scan(){e("st").innerText="Analysing...";var html="";
for(var n=0;n<pairs.length;n++){try{
var m=await data(pairs[n][1],"15m","5d"),h=await data(pairs[n][1],"60m","1mo");
var p=m[m.length-1],R=rsi(m),bull=0,bear=0;
ema(h.slice(-60),20)>ema(h.slice(-100),50)?bull+=2:bear+=2;
ema(m.slice(-60),20)>ema(m.slice(-100),50)?bull+=2:bear+=2;
p>ema(m.slice(-60),20)?bull+=2:bear+=2;
ema(m.slice(-60),12)>ema(m.slice(-60),26)?bull+=2:bear+=2;
if(R>52&&R<72)bull+=2;else if(R<48&&R>28)bear+=2;
var dir="WAIT",cls="wait";if(bull>=8)dir="BUY",cls="buy";if(bear>=8)dir="SELL",cls="sell";
var atr=0;for(var i=m.length-14;i<m.length;i++)atr+=Math.abs(m[i]-m[i-1]);atr/=14;
var sl=dir=="BUY"?p-15*atr:p+15*atr,tp=dir=="BUY"?p+30*atr:p-30*atr,d=pairs[n][2];
html+='<div class="c"><h3>'+pairs[n][0]+' <span class="'+cls+'">'+dir+' '+Math.max(bull,bear)+'/10</span></h3><p>Entry '+p.toFixed(d)+' RSI '+R.toFixed(1)+'</p>';
html+=dir!="WAIT"?'<p>SL '+sl.toFixed(d)+'<br>TP '+tp.toFixed(d)+'</p></div>':'<p class="m">No setup</p></div>';
}catch(x){html+='<div class="c">'+pairs[n][0]+' unavailable</div>'}
e("out").innerHTML=html}
e("st").innerText="Running "+new Date().toLocaleTimeString()}
function toggle(){run=!run;e("btn").innerText=run?"■ STOP BOT":"▶ START BOT";if(run)scan()}
