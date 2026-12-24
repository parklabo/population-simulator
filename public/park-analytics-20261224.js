/* Park Labs public analytics UI. A regional default is never written to storage. */
(() => {
  'use strict';
  const script = document.currentScript;
  const demo = location.protocol === 'file:' && script?.hasAttribute('data-preview');
  const sites = {
    'park-labs.com': ['park-labs.privacy.v1', '1', '0'],
    'blog.park-labs.com': ['park-labs:blog:analytics:v1', 'yes', 'no'],
    'population-simulator.park-labs.com': ['park-labs:population:analytics:v1','yes','no'],
    'brick-quest.park-labs.com': ['public-landing-analytics','granted','denied'],
    'design-quest.park-labs.com': ['public-landing-analytics','granted','denied'],
    'marketing-quest.park-labs.com': ['public-landing-analytics','granted','denied'],
    'content-quest.park-labs.com': ['public-landing-analytics','granted','denied'],
    'convert-quest.park-labs.com': ['public-landing-analytics','granted-v2','denied'],
    'slide-quest.park-labs.com': ['slide.public.analytics.v1','allow','deny'],
    'app.fortune-today.com': ['fortune.public.analytics.v1','allow','deny'],
    'care-kiro.com': ['care-kiro.analytics.v1','granted','denied'],
    'uranai-musume.com': ['uranai:analytics:v1','yes','no'],
  };
  const domain = demo ? 'park-labs.com' : location.hostname;
  if (!Object.hasOwn(sites,domain) || (!demo && location.protocol !== 'https:') || window.plAnalyticsUI) return;
  window.plAnalyticsUI = true;
  const [key,yes,no] = sites[domain];
  const texts = {
    ko: ['방문 분석 설정','거절해도 모든 기능을 이용할 수 있습니다.','Google Analytics 쿠키를 사용해\n페이지 조회와 클릭 수를 집계합니다.','자세히 보기','거절','허용','닫기','이 브라우저에서 언제든 변경할 수 있습니다.','설정을 저장할 수 없습니다.','이 지역에서는 기본으로 분석을 허용합니다.','Google의 데이터 처리 안내','방문 통계에 Google Analytics 쿠키를 사용합니다.'],
    ja: ['アクセス解析の設定','許可しなくてもすべての機能を使えます。','Google Analytics の Cookie を使い、\nページの閲覧数やクリック数を集計します。','詳しく見る','許可しない','許可する','閉じる','このブラウザでいつでも変更できます。','設定を保存できませんでした。','この地域では初期設定で有効です。','Google のデータ利用について','訪問の集計に Google Analytics の Cookie を使用します。'],
    en: ['Analytics settings','You can use all features if you decline.','We use Google Analytics cookies to count page views and clicks on key buttons.','Learn more','Decline','Allow','Close','You can change this choice anytime in this browser.','Could not save your choice.','Analytics is enabled by default in this region.','How Google uses data','We use Google Analytics cookies for visit statistics.']
  };
  const benefit={
    ko:'방문 분석을 허용해 주시면\n사이트 개선에 큰 도움이 됩니다.',
    ja:'アクセス解析を許可していただくと、\nサイトの改善に大変役立ちます。',
    en:'Allowing analytics helps us improve the site and make it easier to use.'
  };
  const styles = `
    :host{all:initial;display:block;position:relative;isolation:auto;color-scheme:light}
    *{box-sizing:border-box}button,a{font:inherit;touch-action:manipulation;cursor:pointer}
    .wrap{font:14px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans KR","Hiragino Sans",sans-serif;letter-spacing:0;text-align:left}
    .panel{--bg:#fff;--fg:#172d35;--muted:#475e66;--accent:#006c62;--wash:#e2f6f0;--line:#d8e4e3;position:fixed;margin:0;pointer-events:auto;z-index:2147483000;inset:auto auto max(20px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left));width:min(424px,calc(100vw - 40px));max-height:calc(100dvh - 44px);overflow:auto;overscroll-behavior:contain;padding:22px 24px 23px;background:var(--bg);color:var(--fg);border-radius:19px;border:1px solid var(--line);box-shadow:0 12px 48px #0c273024,0 2px 6px #0c27300a;word-break:keep-all;overflow-wrap:anywhere}
    :lang(ja) .panel{word-break:normal;line-break:strict}
    .panel.night{--bg:#15232d;--fg:#f6faf9;--muted:#c0d1d9;--accent:#7ee3d0;--wash:#1b403e;--line:#3b4c56;color-scheme:dark}
    .top,.tools,.buttons,.opener{display:flex;align-items:center;gap:10px}
    .top{color:var(--accent);font-size:13px;font-weight:650}
    .symbol{display:grid;place-items:center;width:32px;height:32px;background:var(--wash);border-radius:10px}
    svg{display:block;flex:none}button{border:0;background:none;color:inherit;padding:0}
    .close{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;margin:-6px -9px -6px auto;color:var(--muted)}
    .close:hover,.option:hover{background:var(--wash)}
    h2{font:inherit;margin:0;font-size:17px;line-height:1.4;font-weight:700;letter-spacing:-.025em;color:var(--fg)}
    .top{margin-bottom:16px}
    .note{margin-top:6px;font-size:13px}
    .panel p{white-space:pre-line;text-wrap:pretty}
    .panel .benefit,.panel .info,.panel .note{text-wrap:balance}
    .panel:lang(ja) .benefit,.panel:lang(ja) .info,.panel:lang(ja) .note{word-break:auto-phrase;line-break:strict}
    .panel:lang(ja) .benefit{white-space:pre-line}
    @media(max-width:359px){.panel:lang(ja) .info{white-space:normal}}
    p,details{margin:0;color:var(--muted);font-size:14px;line-height:1.65}
    .benefit{font-size:15px;line-height:1.55;font-weight:600;color:var(--fg);margin-bottom:10px}
    summary,a{cursor:pointer;color:var(--accent);font-size:13px;font-weight:600;text-decoration:underline;text-underline-offset:3px}
    summary{width:fit-content;list-style:none;padding:8px 0 4px}summary::-webkit-details-marker{display:none}
    details p{font-size:13px;margin:6px 0}
    .buttons{margin-top:15px}.option{flex:1;min-height:46px;font-weight:650;font-size:15px;border:1px solid var(--line);border-radius:11px}
    .option[aria-pressed=true]{background:var(--wash);color:var(--accent);border-color:var(--accent)}
    .option[aria-pressed=true]::before{content:'✓ ';font-weight:bold}
    button:focus-visible,summary:focus-visible,a:focus-visible{outline:3px solid #489cd5;outline-offset:3px}
    .tools{justify-content:center;flex-wrap:wrap;padding:9px 12px;font-size:12px;line-height:1.55;text-align:center}
    .opener{font-size:13px;min-height:44px;gap:7px;color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:4px}
    .tools span:empty,[hidden]{display:none!important}.response{color:var(--muted);font-size:12px;text-align:center}
    @media(max-width:464px){.panel{left:12px;bottom:max(12px,env(safe-area-inset-bottom));width:calc(100vw - 24px);padding:18px;border-radius:17px}.top{margin-bottom:14px}.buttons{margin-top:12px}}
    @media(max-width:359px){.panel{padding:16px}.option{font-size:14px}.panel:lang(ja) .info{font-size:13px}}
    @media print{.wrap{display:none}}`;
  const icon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19v-3m5 3v-6m5 6v-4m5 4V9M3 10l6-5 5 3 6-6"/></svg>';
  let explicitDemo=null,mode='pending',oldPanel,box,root,open=false,hiddenByUser=false,lang,trigger;
  function stored(){
    if(demo)return explicitDemo;
    try{
      const raw=localStorage.getItem(key);
      if(domain==='park-labs.com' && raw!==null)return /^[01-]{2}$/.test(raw)?(raw[0]==='-'?null:raw[0]):'invalid';
      return raw;
    }catch{return 'blocked'}
  }
  // A reminder never clears a refusal. Legacy choices start a full six months here.
  const nextKey=key+':review-after', dismissKey=key+':dismissed';
  function postpone(){
    const d=new Date();
    const day=d.getUTCDate();
    d.setUTCDate(1);
    d.setUTCMonth(d.getUTCMonth()+6);
    const last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();
    d.setUTCDate(Math.min(last,day));
    try{localStorage.setItem(nextKey,String(d.getTime()))}catch{}
  }
  function due(){
    try{
      const when=Number(localStorage.getItem(nextKey));
      if(Number.isSafeInteger(when)&&when>0)return Date.now()>=when;
      postpone();
    }catch{}
    return false;
  }
  function dismissed(){
    try{return !demo && sessionStorage.getItem(dismissKey)==='1'}catch{return false}
  }
  const isOn=()=>stored()===yes || (stored()===null && mode==='default');
  function setMode(next){
    mode=next;
    window.plAnalyticsDefault=next==='default';
    render();
    if(!demo)window.dispatchEvent(new Event('pl-analytics-region'));
  }
  // Region policy from strategy/operations/regional/regions.json. Unknown codes always ask.
  const recognized=new Set('AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' '));
  const askFirst=new Set('AD AE AG AL AM AO AR AT AX AZ BA BD BE BF BG BH BI BJ BL BR BY CA CD CG CH CI CL CM CN CO CR CV CY CZ DE DJ DK DO DZ EC EE EG ES ET FI FO FR GA GB GF GG GH GI GN GP GQ GR HR HU ID IE IL IM IN IO IS IT JE JM JO KE KG KZ LA LC LI LK LR LT LU LV MA MC MD ME MF MK MN MQ MT MU MY MZ NC NE NG NL NO NP OM PA PE PF PH PL PM PN PT PY QA RE RO RS RU RW SA SE SG SI SJ SK SM SN SO SV SY TD TH TJ TM TN TR TZ UA UG UY VA VE VG VN WF YT ZA ZM ZW'.split(' '));
  const defaultFor=code=>recognized.has(code) && !askFirst.has(code);
  const signal=()=>navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
  async function locate(){
    if(demo){setMode(location.hash.includes('default')?'default':'ask');return}
    if(stored()!==null||signal()){setMode('ask');return}
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),2500);
    try{
      const result=await fetch('https://park-labs.com/cdn-cgi/trace',{credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal});
      if(!result.ok)throw Error('No region');
      const code=(await result.text()).match(/^loc=([A-Z]{2})\r?$/m)?.[1];
      setMode(defaultFor(code) && !signal() && stored()===null ? 'default':'ask');
    }catch{setMode('ask')}finally{clearTimeout(timer)}
  }
  const q=selector=>root.querySelector(selector);
  function close(){
    if(!demo && mode==='ask' && stored()===null){
      try{sessionStorage.setItem(dismissKey,'1')}catch{}
    }
    open=false; hiddenByUser=true;
    q('.panel').hidePopover?.();
    q('.panel').hidden=true;
    q('.opener').setAttribute('aria-expanded','false');
    if(trigger?.isConnected)trigger.focus({preventScroll:true});
  }
  function choose(value){
    if(demo)explicitDemo=value;
    else {
      const index=(domain==='convert-quest.park-labs.com')?Number(value===yes):Number(value===no);
      const buttons=oldPanel.querySelectorAll('button');
      if(buttons.length!==2)return;
      buttons[index].click();
    }
    if(stored()!==value){q('.response').textContent=texts[lang][8];return}
    if(!demo){
      if(value===no)postpone();
      else try{localStorage.removeItem(nextKey)}catch{}
      try{sessionStorage.removeItem(dismissKey)}catch{}
    }
    close(); render();
  }
  function render(){
    if(!box?.isConnected)return;
    const raw=stored(),t=texts[lang],auto=mode==='default'&&raw===null;
    if(!hiddenByUser && !open && mode==='ask' && raw!==yes && !dismissed()){
      if(raw!==no)open=true;
      else if(!demo && due()){
        open=true;
        postpone();
      }
    }
    q('.notice').textContent=auto?t[11]:'';
    q('.opener span').textContent=t[0];
    q('.opener').setAttribute('aria-expanded',String(open));
    q('.benefit').textContent=benefit[lang];
    q('.note').textContent=auto?t[9]:t[1];
    q('.info').textContent=t[2];
    q('.more').textContent=({
      ko:'공개 페이지 주소, 유입 경로와 이용 기록을 Google에 보냅니다. ',
      ja:'公開ページの URL、流入元、利用状況を Google に送信します。',
      en:'We send public page URLs, traffic sources and activity to Google. '
    })[lang]+t[7];
    q('.yes').setAttribute('aria-pressed',String(isOn()));
    q('.no').setAttribute('aria-pressed',String(raw===no));
    const panel=q('.panel');
    panel.hidden=!open;
    if(panel.showPopover && open!==panel.matches(':popover-open')){
      if(open)panel.showPopover();else panel.hidePopover();
    }
  }
  function connect(){
    const native=document.querySelector('[data-pl-settings]');
    if(!native || native.querySelectorAll('button').length!==2){
      if(box?.isConnected)box.remove();
      return;
    }
    const language=(document.documentElement.lang||'en').split('-')[0];
    const nextLang=Object.hasOwn(texts,language)?language:'en';
    for(const duplicate of document.querySelectorAll('[data-pl-duplicate]'))duplicate.hidden=true;
    if(native===oldPanel && box?.isConnected && lang===nextLang)return;
    box?.remove(); oldPanel=native; lang=nextLang;
    const t=texts[lang];
    const color=getComputedStyle(native.parentElement).color;
    box=document.createElement('div');
    box.setAttribute('data-park-analytics','');
    root=box.attachShadow({mode:'open'});
    root.innerHTML='<style>'+styles+'</style><div class="wrap" lang="'+lang+'"><div class="tools"><span class="notice"></span><button type="button" aria-controls="pl-dialog" class="opener">'+icon+'<span></span></button></div><section hidden id="pl-dialog" class="panel" role="dialog" aria-labelledby="pl-title" aria-describedby="pl-benefit pl-info pl-note"><div class="top"><span class="symbol">'+icon+'</span><h2 id="pl-title">'+t[0]+'</h2><button class="close" type="button" aria-label="'+t[6]+'"><svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 4l10 10M4 14L14 4"/></svg></button></div><p class="benefit" id="pl-benefit"></p><p class="info" id="pl-info"></p><p class="note" id="pl-note"></p><details><summary>'+t[3]+'</summary><p class="more"></p><a href="https://policies.google.com/technologies/partner-sites?hl='+lang+'" rel="noreferrer" target="_blank">'+t[10]+' ↗</a></details><div class="buttons"><button type="button" class="option no">'+t[4]+'</button><button type="button" class="option yes">'+t[5]+'</button></div><p class="response" role="status"></p></section></div>';
    q('.tools').style.color=color;
    const dark=demo ? location.hash.includes('night') : matchMedia('(prefers-color-scheme: dark)').matches;
    q('.panel').classList.toggle('night',dark);
    if('popover' in q('.panel'))q('.panel').popover='manual';
    native.before(box);
    native.hidden=true;
    native.style.setProperty('display','none','important');
    q('.close').onclick=close;
    q('.opener').onclick=e=>{trigger=e.currentTarget;open=true;render();q('.close').focus({preventScroll:true})};
    q('.yes').onclick=()=>choose(yes);
    q('.no').onclick=()=>choose(no);
    render();
  }
  const refresh=()=>{connect();render()};
  function init(){
    connect();
    new MutationObserver(connect).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['lang']});
    window.addEventListener('storage',e=>{if(e.key===key||e.key===null)refresh()});
    document.addEventListener('keydown',e=>{if(open&&e.key==='Escape')close()});
    if(demo)window.addEventListener('hashchange',()=>location.reload());
    if(!demo)window.addEventListener('pageshow',e=>{if(e.persisted&&stored()===null){if(mode==='default')location.reload();else locate()}});
    locate();
  }
  // Deferred scripts can run after the body exists while a loader still reports 'loading'.
  if(document.body)init();
  else {
    const ready=new MutationObserver(()=>{if(document.body){ready.disconnect();init()}});
    ready.observe(document.documentElement,{childList:true});
  }
})();
