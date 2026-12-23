/* np23: 2027 개정판 새 상세페이지 (idx5·idx25) — 2026-12-23 00:00 KST 자동 노출, 미리보기 ?np23=1 */
(function(){
var T=Date.parse('2026-12-23T00:00:00+09:00');
var PV=/[?&]np23=1/.test(location.search);try{if(PV)localStorage.setItem('np23pv',Date.now());else{var pv=+localStorage.getItem('np23pv')||0;PV=Date.now()-pv<216e5}}catch(e){}
if(Date.now()<T&&!PV)return;
if(location.pathname.replace(/\/+$/,'')!=='/shop_view')return;
var m=location.search.match(/[?&]idx=(\d+)/),IDX=m?m[1]:'';
if(!/^(5|25|10|1[3-9]|2[01])$/.test(IDX))return;
var OLD=IDX==='5'?'n11':'n25';
function dark(){var h=document.documentElement;if(h.classList.contains('aw26g')||!h.classList.contains('aw26ok')){h.classList.remove('aw26g');h.classList.add('aw26','aw26ok')}}
if(IDX==='5'||IDX==='25'){dark();var dn=0,di=setInterval(function(){dark();if(++dn>40)clearInterval(di)},250)}
var CSS="";
var HTML="";
/* 2027-01-01 0시부터 2차 할인 얼리버드(1/15까지 189,000원). 미리보기 ?np0101=1 */
var X2=!!window.NX2,PX=window.NPX||function(v){return v};
if(X2){HTML=PX(HTML);[['2027 개정판 출시 기념가','2027 개정판 할인가'],['풀패키지 <em>출시 기념 할인<\/em> 종료까지','풀패키지 <em>2차 할인 얼리버드<\/em> 종료까지'],['12월 31일(목) 23시 59분까지 · 종료 후 가격 인상','1월 15일(금) 23시 59분까지'],['풀패키지 <em>12/31(목)까지<\/em>','얼리버드 <em>1/15(금)까지<\/em>'],['풀패키지는 12월 31일(목)까지 할인 · 이후 가격 인상','풀패키지 2차 할인 얼리버드는 1월 15일(금)까지']].forEach(function(r){HTML=HTML.split(r[0]).join(r[1])})}
function q(s){return document.querySelector(s)}
var GO=(location.search.match(/[?&]go=(full|set)/)||[])[1],MO=!/[?&]mo=0/.test(location.search),H=document.documentElement;
function cover(on){if(on){if(!document.getElementById('npgo-s')){var s=document.createElement('style');s.id='npgo-s';s.textContent='html.npgo{background:#101012!important;overflow:hidden!important}html.npgo body{opacity:0!important;pointer-events:none!important}html.npgo::after{content:"결제 페이지로 이동하고 있습니다";position:fixed;left:0;right:0;top:54%;text-align:center;color:#e8eef2;font:700 15px/1.5 Pretendard,-apple-system,sans-serif;z-index:2147483647}html.npgo::before{content:"";position:fixed;left:50%;top:44%;width:34px;height:34px;margin-left:-17px;border:3px solid rgba(253,66,156,.22);border-top-color:#fd429c;border-radius:50%;box-sizing:border-box;animation:npgo .8s linear infinite;z-index:2147483647}@keyframes npgo{to{transform:rotate(360deg)}}';document.head.appendChild(s)}H.classList.add('npgo')}else H.classList.remove('npgo')}
window.addEventListener('pageshow',function(e){if(e.persisted)cover(0)});
function tgt(k){return k==='set'?(q('#n11 a.n-b1[href="#n11set"]')||q('#n11 a[href="#n11set"]')):q('#n25 a[href="#n25set"]')}
function press(k){var n=0;(function g(){var b=tgt(k);if(b&&window.SITE_SHOP_DETAIL&&document.readyState!=='loading'){b.click();return}if(++n<60)setTimeout(g,100);else cover(0)})()}
/* 다른 상품 페이지에서도 상품 페이지를 거치지 않고 바로 주문서를 만든다 (아임웹 기본 주문 함수를 그대로 쓰고 상품 번호만 바꿈) */
var QK='',PF=0,OKO=0,BUSY=0;
function nowBuy(){var n=0,iv=setInterval(function(){var b=document.getElementById('buy_now');if(b&&b.offsetHeight&&!OKO){clearInterval(iv);b.click()}else if(++n>60||OKO)clearInterval(iv)},100)}
function hook(){var $=window.jQuery;if(PF||!$)return;PF=1;
 $.ajaxPrefilter(function(o){if(!QK||!/OMS_add_order\.cm/.test(o.url)||typeof o.data!=='string')return;var u=new URLSearchParams(o.data),d=[];u.forEach(function(v,k){if(/^(product_snapshots|optDataList|prod_additional|freebie)/.test(k))d.push(k)});d.forEach(function(k){u['delete'](k)});u.set('prodIdx',QK);u.set('orderCount','1');u.set('backurl',location.origin+'/shop_view/?idx='+QK);o.data=u.toString();QK=''});
 $(document).ajaxSuccess(function(e,x,o){if(!/OMS_add_order\.cm/.test(o.url||''))return;var j=x.responseJSON;if(j&&j.msg==='SUCCESS')OKO=1;else{BUSY=0;cover(0)}})}
function direct(idx){var S=window.SITE_SHOP_DETAIL,b=q('._btn_buy'),m=b&&(b.getAttribute('onclick')||'').match(/confirmOrderWithCartItems\('(\w+)'/);
 if(!m||!S||!S.confirmOrderWithCartItems||!window.jQuery||!window.URLSearchParams)return false;
 hook();OKO=0;QK=idx===IDX?'':idx;try{S.confirmOrderWithCartItems(m[1],location.origin+'/shop_view/?idx='+idx)}catch(e){QK='';return false}nowBuy();return true}
function pay(idx,k){if(BUSY)return;BUSY=1;cover(1);
 var go=function(){QK='';location.href='/shop_view/?idx='+idx+'&go='+k};
 if(!direct(idx)){if(idx===IDX){BUSY=0;press(k)}else go();return}
 setTimeout(function(){if(OKO||!BUSY)return;BUSY=0;if(idx===IDX){cover(0);press(k)}else go()},7000);
 setTimeout(function(){BUSY=0;cover(0)},15000)}
window.addEventListener('pageshow',function(e){if(e.persisted){BUSY=0;OKO=0;QK=''}});
function full(){pay('25','full')}
function set(){if(IDX==='5'){press('set');return}pay('5','set')}
if(GO){cover(1);try{history.replaceState(null,'',location.pathname+'?idx='+IDX)}catch(e){}
 if((GO==='full')===(IDX==='25'))setTimeout(function(){press(GO)},350);
 var gn=0,gi=setInterval(function(){var a=q('.ad97');if((a&&a.classList.contains('on'))||++gn>70){cover(0);clearInterval(gi)}},100)}
document.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('.sp26pkgo');if(g){e.preventDefault();e.stopPropagation();full()}},true);
function ik(u){try{localStorage.setItem('np_lb',JSON.stringify({u:u,t:Date.now()}))}catch(e){}return u}
function kk(back){return 'https://kauth.kakao.com/oauth/authorize?response_type=code&redirect_uri='+encodeURIComponent('https://www.suno-ai-money.com/oauth')+'&client_id=0a2a7f1c4a1800727dc94f4f4d2861c8&state='+encodeURIComponent(btoa(back))+'%7Ckakao_sync%7CN%7C%7C'}
var LOGGED=!!window.MEMBER_HASH;
function rv(){var a=q('a[href="#n25rv"]')||q('a[href="#n11rv"]')||q('a[href="#reviews"]');if(a){a.click();return true}return false}

/* 모션: 숫자는 최종값이 원문과 같고, 움직임 줄이기 설정이면 끔 */
function motion(sr){
 if(!MO||!window.IntersectionObserver||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
 var W=sr.querySelector('.wrap');W.classList.add('mo');var A=function(s){return [].slice.call(sr.querySelectorAll(s))};
 A('.shelf figure').forEach(function(f,i){var im=f.querySelector('img');if(!im)return;var o=document.createElement('span');o.className='np-sh';o.style.setProperty('--d',(i*.16)+'s');f.appendChild(o);var z=function(){o.style.height=im.offsetHeight+'px';o.style.top=im.offsetTop+'px'};z();im.addEventListener('load',z);window.addEventListener('resize',z)});
 A('.btn:not(.ghost)').forEach(function(b){b.classList.add('np-bt')});var n2=sr.querySelector('.bn2 .n2');if(n2){var x=document.createElement('span');x.className='np-bt';n2.appendChild(x)}
 var vh=innerHeight,R=A('section h2,.stat,.shot,.price,.step,.who>div,.prob,.rv,.quote,.ne,.t1 tr,section table:not(.t1) tr,.vol,.pk,.safe'),L=null,k=0;
 R=R.filter(function(e){if(e.closest('.bar2')||(e.parentNode.closest&&e.parentNode.closest('.price')))return false;return e.getBoundingClientRect().top>vh*.92});
 R.forEach(function(e){if(e.parentNode===L)k++;else{k=0;L=e.parentNode}e.style.setProperty('--r',Math.min(k,5)*.08+'s');e.classList.add('np-r')});
 var M=A('.mk,.mk-y').filter(function(e){return e.getBoundingClientRect().top>vh*.92});M.forEach(function(e){e.classList.add('np-m')});
 function cnt(e){if(e.__c)return;e.__c=1;var w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,null),t,m;while(t=w.nextNode()){m=t.nodeValue.match(/^(\D*)([\d,]*\d(?:\.\d)?)(.*)$/);if(m)break}if(!m)return;var end=parseFloat(m[2].replace(/,/g,'')),raw=t.nodeValue,cm=m[2].indexOf(',')>-1,fx=/\./.test(m[2])?1:0,t0=null,D=1200;e.classList.add('np-n');
  function st(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/D),q=1-Math.pow(1-p,4),v=end*q;if(p>=1){t.nodeValue=raw;return}v=fx?v.toFixed(1):Math.round(v);t.nodeValue=m[1]+(cm?Number(v).toLocaleString('ko-KR'):v)+m[3];requestAnimationFrame(st)}requestAnimationFrame(st)}
 var C=A('.stat:not(.warn) b,td.hl,td .gold').filter(function(e){return /\d/.test(e.textContent)&&!/PART|~|월/.test(e.textContent)&&!(e.classList.contains('hl')&&e.querySelector('.gold'))});
 var OF=A('.pr-off');var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);var e=x.target;e.classList.add('on');if(C.indexOf(e)>-1)cnt(e)}})},{threshold:.12,rootMargin:'0px 0px -7% 0px'});
 R.concat(M,C,OF).forEach(function(e){io.observe(e)});
 setTimeout(function(){R.concat(M).forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('on')})},2500);
}
window.__NP={full:full,set:set,rv:rv,kk:kk,ik:ik,pay:pay};function mount(){return true;
 if(!q('link[href*="pretendard"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css';document.head.appendChild(l)}
 var st=document.createElement('style');st.textContent='#n11,#n25,.n-bar,#v27,.bd26bar,#b97,.b97,#sp26ab,.cart_btn.sp26cb{display:none!important}.npk>*:not(.npk):not(#np23):not(#n11):not(#n25){height:0!important;min-height:0!important;max-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important}#kk99{bottom:calc(118px + env(safe-area-inset-bottom))!important}';document.head.appendChild(st);
 var h=document.createElement('div');h.id='np23';old.parentNode.insertBefore(h,old);(function(){var e=h.parentNode,k=0;while(e&&e!==document.body&&k++<12){e.classList.add('npk');if(e.id==='prod_detail')break;e=e.parentNode}if(!e||e.id!=='prod_detail')[].forEach.call(document.querySelectorAll('.npk'),function(x){if(x!==h.parentNode)x.classList.remove('npk')})})();document.documentElement.classList.remove('np0');
 var sr=h.attachShadow?h.attachShadow({mode:'open'}):h;
 sr.innerHTML='<style>'+CSS+'<\/style><div class="bd bdt cdx"><span class="dd" data-c="dd">D-<\/span>'+(X2?'<span>풀패키지 <em>2차 할인 얼리버드<\/em><\/span><u><\/u><span>1월 15일(금)까지<\/span>':'<span>풀패키지 <em>12월 31일(목)까지<\/em> 할인<\/span><u><\/u><span>종료 후 가격 인상<\/span>')+'<\/div><div class="wrap">'+HTML+'<\/div>';
 sr.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-a]');if(!a)return;var k=a.getAttribute('data-a');
  if(k==='full'){e.preventDefault();full()}
  else if(k==='set'){e.preventDefault();set()}
  else if(k==='free'){e.preventDefault();location.href='/shop_view/?idx=10'}
  else if(k==='kfull'){e.preventDefault();location.href=kk(ik('/shop_view/?idx=25&lb=1'))}
  else if(k==='kset'){e.preventDefault();location.href=kk(ik('/shop_view/?idx=5&lb=1'))}
  else if(k==='rv'){e.preventDefault();if(!rv()){var x=sr.getElementById?sr.getElementById('reviews'):null;if(x)x.scrollIntoView({behavior:'smooth'})}}
  else if(k==='price'){e.preventDefault();var p=sr.getElementById?sr.getElementById('price'):q('#price');if(p)p.scrollIntoView({behavior:'smooth',block:'start'})}
 });
 (function(){var E=X2?Date.UTC(2027,0,15,15,0,0):Date.UTC(2026,11,31,15,0,0),N={},iv;[].forEach.call(sr.querySelectorAll('[data-c]'),function(e){var k=e.getAttribute('data-c');(N[k]=N[k]||[]).push(e)});
  function z(n){return(n<10?'0':'')+n}function put(k,v){v=String(v);(N[k]||[]).forEach(function(e){if(e.textContent!==v)e.textContent=v})}
  function tick(){var r=Math.floor((E-Date.now())/1000);if(r<=0){h.classList.add('cdoff');sr.querySelectorAll('.cdx').forEach(function(e){e.style.setProperty('display','none','important')});clearInterval(iv);try{if(!X2&&!sessionStorage.getItem('nx2r')&&Date.now()<Date.UTC(2027,0,15,15)){sessionStorage.setItem('nx2r','1');setTimeout(function(){if(!document.querySelector('.ad97'))location.reload()},1500)}}catch(e){}return}
   var d=Math.floor(r/86400),H2=z(Math.floor(r/3600)%24),M=z(Math.floor(r/60)%60),S=z(r%60);put('dd',d?'D-'+d:'D-DAY');put('d',d);put('h',H2);put('m',M);put('s',S);put('t',(d?d+'일 ':'')+H2+':'+M+':'+S)}
  iv=setInterval(tick,1000);tick();document.addEventListener('visibilitychange',function(){if(!document.hidden)tick()})})();
 var bt=sr.querySelector('.bdt');function plc(){var w=q('#doz_header_wrap'),r=h.getBoundingClientRect(),y=r.top+(window.pageYOffset||0),H=w?w.offsetHeight:0;var z=h.offsetWidth?r.width/h.offsetWidth:1;if(!(z>.3&&z<3))z=1;y=y/z;bt.style.width=document.documentElement.clientWidth/z+'px';bt.style.marginLeft=-r.left/z+'px';bt.style.marginTop=(H>40&&y-H>0&&y-H<120)?(H-y)+'px':'0px'}plc();[300,1200,3000].forEach(function(t){setTimeout(plc,t)});window.addEventListener('resize',plc);if(window.ResizeObserver)new ResizeObserver(plc).observe(document.documentElement);window.addEventListener('load',plc);
 try{motion(sr)}catch(e){}
 if(LOGGED){[].forEach.call(sr.querySelectorAll('a.kakao'),function(x){x.parentNode.removeChild(x)})}
 return true;
}
var n=0;(function go(){if(mount())return;if(++n<80)setTimeout(go,150)})();
if(IDX!=='5'&&IDX!=='25')return;
/* 구매 팝업(.ad97)·모바일 메뉴 가격/구성 패치 */
var MAP=[['149,000원','179,000원'],['355,000원','689,000원'],['227,000원','429,000원'],['58%','74%'],['70%','77%']];MAP.forEach(function(r){r[1]=PX(r[1])});
var WC=window.WeakMap?new WeakMap():null;function setT(el,v){if(!el||el.textContent===v)return;var c=WC?(WC.get(el)||0):0;if(c>6)return;if(WC)WC.set(el,c+1);el.textContent=v}
function fixText(root){if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),t,v,o;while(t=w.nextNode()){v=o=t.nodeValue;for(var i=0;i<MAP.length;i++){if(v.indexOf(MAP[i][0])>-1)v=v.split(MAP[i][0]).join(MAP[i][1])}if(v!==o){var c=WC?(WC.get(t)||0):0;if(c<=6){if(WC)WC.set(t,c+1);t.nodeValue=v}}}}
function fixModal(){var p=q('.ad97');if(!p)return;
 [].forEach.call(p.querySelectorAll('.c[data-k="w"],.c[data-k="t"],.c[data-k="s"]'),function(c){c.classList.remove('on');c.style.display='none'});
 var sm=p.querySelector('.sp26pkc small');if(sm&&sm.getAttribute('data-np')!=='1'){sm.setAttribute('data-np','1');sm.textContent='1~3권 + AI 작곡 STUDIO + 수노 스튜디오 해설서 · 2027 개정판'}
 if(!LOGGED&&!p.querySelector('.np23k')){var go=p.querySelector('.go');if(go){var ka=document.createElement('a');ka.className='np23k';ka.href=kk('/shop_view/?idx='+IDX+'&lb=1');ka.innerHTML='<i>TALK<\/i>카카오로 1초 로그인하고 결제';ka.style.cssText='display:flex;align-items:center;justify-content:center;gap:8px;background:#fee500;color:#191600;font-weight:900;font-size:15px;border-radius:12px;padding:13px;margin:8px 0;text-decoration:none';go.parentNode.insertBefore(ka,go)}}
 var tg=p.querySelector('.tg97 span');if(tg&&tg.textContent!=='장르 레시피 ▾')tg.textContent='장르 레시피 ▾';
 var pg=p.querySelector('.sp26pkgo');var pgt=PX('74% 할인 · 179,000원 결제하기');if(pg&&pg.textContent!==pgt)pg.textContent=pgt;
 fixText(p);
}
function fixAll(){fixModal();fixText(q('#mobile_slide_menu'))}
fixAll();
var RUNS=0,tmo=null;if(window.MutationObserver){new MutationObserver(function(){if(tmo||RUNS>400)return;tmo=setTimeout(function(){tmo=null;RUNS++;try{fixAll()}catch(e){}},180)}).observe(document.body,{childList:true,subtree:true,characterData:true})}
})();
;window.__x_p3=1;
