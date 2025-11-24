import{a as C,j as a,d as E,B as L,r as p,p as V,c as q,S as K}from"./index-DGb9Zkuq.js";import{g as W,a as N}from"./services-CsjTfkIu.js";import{A as k}from"./endPoints-DV74UE5n.js";import{e as Y}from"./index-C1aQfP2s.js";import{o as $}from"./index-CuJ5qxSE.js";const X=({open:y,onClose:g})=>{const l=C(),v=()=>{g(),l("/upgrade-plan")},h=()=>{g()},T=()=>{window.location.reload()};return a.jsxs(E.Dialog,{open:y,handler:g,size:"sm",className:"bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl shadow-2xl border border-gray-700",children:[a.jsxs(E.DialogHeader,{className:"flex items-center gap-3 text-white border-b border-gray-700",children:[a.jsx("div",{className:"bg-red-500 p-2 rounded-full flex items-center justify-center",children:a.jsx($,{className:"w-6 h-6 text-white"})}),a.jsx("span",{className:"text-xl font-semibold tracking-wide",children:"Keep Watching Without Limits"})]}),a.jsxs(E.DialogBody,{className:"text-gray-300 text-sm leading-relaxed px-5 py-4",children:[a.jsx("p",{className:"mb-2 text-base font-medium text-white",children:"You’ve reached your 30-minute monthly limit on a free account."}),a.jsx("p",{className:"text-gray-400 mb-4",children:"Upgrade to the Ad-Free Tier for:"}),a.jsxs("ul",{className:"list-disc list-inside text-gray-300 space-y-1 mb-4",children:[a.jsx("li",{children:"Unlimited viewing"}),a.jsx("li",{children:"HD/4K where available"}),a.jsx("li",{children:"No ads"}),a.jsx("li",{children:"Behind-the-scenes content and more"})]})]}),a.jsxs(E.DialogFooter,{className:"flex flex-col sm:flex-row gap-3 px-5 pb-5",children:[a.jsx(L,{variant:"primary",className:"w-full",onClick:v,children:"Upgrade to Ad-Free"}),a.jsx(L,{variant:"secondary",className:"w-full",onClick:h,children:"Not now"}),a.jsx(L,{variant:"tertiary",className:"w-full",onClick:T,children:"Already Ad-Free? Refresh access"})]})]})};function ne(){var M,D,R;const y=p.useRef(null),g=p.useRef(null),l=p.useRef(null),{videoId:v}=V(),[h,T]=p.useState(null),[f,P]=p.useState(!0),[w,I]=p.useState(!1),[O,z]=p.useState(null),[d,U]=p.useState(null),[F,x]=p.useState(!1),o=(M=q().state)==null?void 0:M.movie,H=(D=o==null?void 0:o.banner)==null?void 0:D.url,B=C(),b=30;p.useEffect(()=>{(async()=>{var t,r,i,n,s,u;try{const c=await W(k.PROFILE);U(c==null?void 0:c.data),z((i=(r=(t=c==null?void 0:c.data)==null?void 0:t.subscription)==null?void 0:r.subscriptionId)==null?void 0:i.addsIncluded),T((u=(s=(n=c==null?void 0:c.data)==null?void 0:n.subscription)==null?void 0:s.subscriptionId)==null?void 0:u.resolution)}catch(c){console.error("Error fetching profile data:",c)}})()},[]),p.useEffect(()=>{const e=document.querySelector(".plyr");if(e)return f?e.classList.add("hide-plyr-loading"):e.classList.remove("hide-plyr-loading"),()=>{e==null||e.classList.remove("hide-plyr-loading")}},[f]);const S={English:"en",Hindi:"hi",Spanish:"es",Portuguese:"pt",Arabic:"ar",Chinese:"zh",French:"fr",German:"de",Italian:"it",Japanese:"ja",Korean:"ko",Russian:"ru",Turkish:"tr",Polish:"pl",Dutch:"nl",Swedish:"sv",Norwegian:"no",Danish:"da",Finnish:"fi",Greek:"el"},_=(o==null?void 0:o.subtitlesFiles)||[],j=S[(R=_[0])==null?void 0:R.language];console.log({availableSubtitles:_,firstSubtitleLang:j});const A={controls:["restart","play-large","rewind","play","fast-forward","progress","current-time","duration","mute","volume","settings","captions","fullscreen"],captions:{active:!0,language:j},seekTime:10,...O&&{ads:{enabled:!0,tagUrl:"https://n1.smartyads.com/?c=v&m=api&res=xml&placementId=8998&host=theshortfilmshow.com&ip=[IP]&wPlayer=[WPLAYER]&hPlayer=[HPLAYER]&gdpr=[GDPR]&gdpr_consent=[GDPR_CONSENT_534]&gpp=$%7BGPP_STRING_534%7D&gpp_sid=$%7BGPP_SID%7D&coppa=[COPPA]&ua=[UA]&lmt=[LMT]&dnt=[DNT]&language=[LANGUAGE]&content_id=[CONTENT_ID]&content_title=[CONTENT_TITLE]&content_len=[CONTENT_LEN]&content_context=[CONTENT_CONTEXT]&keywords=[KEYWORDS]"}}};p.useEffect(()=>{(async()=>{if(!document.querySelector('link[href*="plyr"]')){const t=document.createElement("link");t.rel="stylesheet",t.href="https://cdn.plyr.io/3.7.8/plyr.css",document.head.appendChild(t)}if(!window.Plyr||!window.Hls){const t=r=>new Promise((i,n)=>{const s=document.createElement("script");s.src=r,s.onload=i,s.onerror=n,document.head.appendChild(s)});try{window.Plyr||await t("https://cdn.plyr.io/3.7.8/plyr.polyfilled.js"),window.Hls||await t("https://cdn.jsdelivr.net/npm/hls.js@latest"),I(!0)}catch(r){console.error("Failed to load Plyr or HLS:",r)}}else I(!0)})()},[]),p.useEffect(()=>{if(!w)return;const e=document.createElement("style");return e.id="plyr-custom-icons",e.textContent=`
       .plyr__control svg, .plyr__control use {
        display: none !important;
      }

      .plyr__control[data-plyr="play"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/play.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="play"][aria-pressed="true"]::after {
        background-image: url('/pause.svg');
      }

      .plyr__control[data-plyr="rewind"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/rewind.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="fast-forward"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/forward.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="mute"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/volume.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="mute"][aria-pressed="true"]::after {
        background-image: url('/mute.svg');
      }

      .plyr__control[data-plyr="captions"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/captions.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="captions"][aria-pressed="true"]::after {
        background-image: url('/captions-on.svg');
      }

      .plyr__control[data-plyr="settings"]:not(.plyr__menu__container *)::after {

        content: '';
        width: 40px;
        height: 40px;
        background: url('/settings.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="fullscreen"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/fullscreen.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="fullscreen"][aria-pressed="true"]::after {
        background-image: url('/exit-fullscreen.svg');
      }

      .plyr__progress--buffer,
        .plyr__spinner {
         display: none !important;
        }

      .plyr__progress--played,
      .plyr__volume--display {
        background: #ff6b6b !important;
      }

      .plyr__control--overlaid {
        background-color: transparent !important;
        box-shadow: none !important;
      }

      .plyr__control--overlaid svg {
        display: none !important;
      }

      .plyr__control--overlaid::after {
        content: '';
        display: block;
        width: 30px;
        height: 30px;
        background: url('/play.svg') no-repeat center;
        background-size: contain;
      }
      .plyr__control[data-plyr="restart"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/replay.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }
      .plyr__captions {
        display: block !important;
        position: absolute !important;
        bottom: 80px !important;
        left: 50% !important;
        transform: translateX(-50%) !important;
        z-index: 3 !important;
        pointer-events: none !important;
        max-width: 90% !important;
        text-align: center !important;
      }

      .plyr__caption {
        background: rgba(0, 0, 0, 0.8) !important;
        color: white !important;
        font-size: 18px !important;
        font-weight: 400 !important;
        line-height: 1.4 !important;
        padding: 10px 16px !important;
        border-radius: 6px !important;
        display: inline-block !important;
        margin: 0 auto !important;
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8) !important;
        white-space: pre-wrap !important;
        word-wrap: break-word !important;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3) !important;
      }

      /* Ensure captions are visible when active */
      .plyr--captions-active .plyr__captions {
        display: block !important;
        opacity: 1 !important;
        visibility: visible !important;
      }

      /* Hide captions when not active */
      .plyr:not(.plyr--captions-active) .plyr__captions {
        display: none !important;
      }

      /* Style the video container */
      .plyr {
        width: 100%;
        max-width: 100%;
        max-height: 100% !important;
      }

      .plyr__video-wrapper {
        background: #000;
      }
      .plyr__captions:empty,
      .plyr__caption:empty {
        display: none !important;
}
    `,document.getElementById("plyr-custom-icons")||document.head.appendChild(e),()=>{const t=document.getElementById("plyr-custom-icons");t&&t.remove()}},[w]),p.useEffect(()=>{if(!d||!y.current)return;const e=y.current,t=i=>{var n;d.watchTime>=b&&((n=d==null?void 0:d.subscription)!=null&&n.trial)&&(i.preventDefault(),e.pause(),x(!0))},r=i=>{var n;d.watchTime>=b&&((n=d==null?void 0:d.subscription)!=null&&n.trial)&&(i.preventDefault(),e.pause(),x(!0))};return e.addEventListener("timeupdate",t),e.addEventListener("play",r),()=>{e.removeEventListener("timeupdate",t),e.removeEventListener("play",r)}},[d,o]),p.useEffect(()=>{if(!d||!y.current)return;const e=y.current,t=()=>{var s;const i=e.currentTime/60,n=((o==null?void 0:o.minutesCovered)||0)+i;d.watchTime+n>=b&&((s=d==null?void 0:d.subscription)!=null&&s.trial)&&e.pause()},r=i=>{var s;const n=e.currentTime/60;((o==null?void 0:o.minutesCovered)||0)+n,d.watchTime>=b&&((s=d==null?void 0:d.subscription)!=null&&s.trial)&&(i.preventDefault(),e.pause(),x(!0))};return e.addEventListener("timeupdate",t),e.addEventListener("play",r),()=>{e.removeEventListener("timeupdate",t),e.removeEventListener("play",r)}},[d,o]),p.useEffect(()=>{const e=y.current;if(!e||!(o!=null&&o._id))return;const t=async()=>{try{const i=Math.floor(e.currentTime),n=Math.floor(e.duration);await N(k.UPDATE_MOVIE_TIME,{uploadId:o._id,timeStampInMin:Math.ceil(i/60),isComplete:i>=n-1})}catch(i){console.error("Error updating movie watch time:",i)}},r=async()=>{try{await N(k.UPDATE_MOVIE_TIME,{uploadId:o._id,timeStampInMin:Math.ceil(e.duration/60),isComplete:!0}),console.log("✅ Video completed — API updated successfully")}catch(i){console.error("Error updating movie completion:",i)}};return window.addEventListener("beforeunload",t),window.addEventListener("popstate",t),e.addEventListener("ended",r),()=>{window.removeEventListener("beforeunload",t),window.removeEventListener("popstate",t),e.removeEventListener("ended",r)}},[o]),p.useEffect(()=>(f?document.body.classList.add("hide-plyr-loading"):document.body.classList.remove("hide-plyr-loading"),()=>{document.body.classList.remove("hide-plyr-loading")}),[f]),p.useEffect(()=>{if(!h||!w)return;const e=y.current;if(!e)return;const t=decodeURIComponent(v),r=window.Hls,i=n=>{if(l.current)if(n===0)l.current.currentLevel=-1;else{const s=l.current.levels.findIndex(u=>u.height===n);s!==-1&&(l.current.currentLevel=s)}};return r.isSupported()?(l.current=new r,l.current.loadSource(t),l.current.attachMedia(e),l.current.on(r.Events.MANIFEST_PARSED,()=>{const n=(h||[]).map(u=>Number.parseInt(u.replace("p",""))),s={...A,quality:{default:n.includes(720)?720:0,options:n,forced:!0,onChange:i},i18n:{qualityLabel:{0:"Auto"}}};g.current=new window.Plyr(e,s),g.current.on("ready",()=>{setTimeout(()=>{const u=e.textTracks;if(console.log("[v0] Text tracks loaded:",u.length),u&&u.length>0)for(let c=0;c<u.length;c++){const m=u[c];console.log({track:m}),console.log("[v0] Track",c,"- Kind:",m.kind,"Label:",m.label,"Lang:",m.language),(m.kind==="captions"||m.kind==="subtitles")&&(m.mode=c===0?"showing":"hidden")}},500)}),e.addEventListener("loadeddata",async()=>{P(!1)}),l.current.on(r.Events.LEVEL_SWITCHED,(u,c)=>{const m=document.querySelector(".plyr__menu__container [data-plyr='quality'][value='0'] span");m&&l.current.autoLevelEnabled?m.innerHTML=`AUTO (${l.current.levels[c.level].height}p)`:m&&(m.innerHTML="AUTO")})}),l.current.on(r.Events.ERROR,(n,s)=>{var u,c,m;if(s.fatal)switch(s.type){case r.ErrorTypes.NETWORK_ERROR:(u=l.current)==null||u.destroy(),l.current=new r,l.current.loadSource(t),l.current.attachMedia(e);break;case r.ErrorTypes.MEDIA_ERROR:(c=l.current)==null||c.recoverMediaError();break;default:(m=l.current)==null||m.destroy();break}})):(e.src=t,g.current=new window.Plyr(e,A),g.current.play().catch(n=>{console.warn("Autoplay failed:",n)}),e.addEventListener("loadeddata",async()=>{P(!1)})),()=>{var n,s;(n=g.current)==null||n.destroy(),g.current=null,(s=l.current)==null||s.destroy(),l.current=null}},[v,h,w,o]);const G=()=>{try{B(-1),setTimeout(async()=>{const e=y.current;if(!e||!(o!=null&&o._id))return;const t=Math.floor(e.currentTime),r=Math.floor(e.duration);await N(k.UPDATE_MOVIE_TIME,{uploadId:o._id,timeStampInMin:Math.ceil(t/60),isComplete:t>=r-1})},0)}catch(e){console.error("Error updating movie watch time after navigation:",e)}};return a.jsxs("div",{className:"relative h-screen w-full bg-black",initial:{opacity:0,y:30,scale:.95},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:30,scale:.95},transition:{duration:.6,ease:"easeInOut"},style:{willChange:"transform, opacity"},children:[a.jsx("button",{onClick:G,className:"absolute top-4 left-4 z-50 text-[#f6ae1b] hover:bg-opacity-80 transition",children:a.jsx(Y,{size:40})}),f&&a.jsx("div",{className:"absolute inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70",children:a.jsx(K,{})}),a.jsxs("div",{className:"absolute inset-0 bg-black flex items-center justify-center",children:[a.jsx("video",{ref:y,controls:!0,crossOrigin:"anonymous",preload:"metadata",playsInline:!0,className:"w-full max-h-full object-contain",autoPlay:!0,poster:H,children:_&&_.map((e,t)=>{var i;const r=S[e==null?void 0:e.language]||((i=e.language)==null?void 0:i.slice(0,2).toLowerCase())||"en";return console.log("[v0] Subtitle track:",{language:e==null?void 0:e.language,langCode:r,url:e.url}),a.jsx("track",{kind:"subtitles",label:e.language,srclang:r,src:e.url,default:t===0},(e==null?void 0:e._id)||e.language+t)})}),a.jsx(X,{open:F,onClose:()=>x(!1)})]})]})}export{ne as default};
