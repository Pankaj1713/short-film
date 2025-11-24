import{u as z,j as a,d as k,B as N,r as p,p as K,b as Y,S as $}from"./index-C5lTSGV0.js";import{g as X,a as P}from"./services-jVR3S26O.js";import{A as T}from"./endPoints-DV74UE5n.js";import{e as Q}from"./index-DpIWt1KS.js";import{p as J}from"./index-DeVtftm1.js";const Z=({open:y,onClose:h})=>{const s=z(),w=()=>{h(),s("/upgrade-plan")},f=()=>{h()},L=()=>{window.location.reload()};return a.jsxs(k.Dialog,{open:y,handler:h,size:"sm",className:"bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl shadow-2xl border border-gray-700",children:[a.jsxs(k.DialogHeader,{className:"flex items-center gap-3 text-white border-b border-gray-700",children:[a.jsx("div",{className:"bg-red-500 p-2 rounded-full flex items-center justify-center",children:a.jsx(J,{className:"w-6 h-6 text-white"})}),a.jsx("span",{className:"text-xl font-semibold tracking-wide",children:"Keep Watching Without Limits"})]}),a.jsxs(k.DialogBody,{className:"text-gray-300 text-sm leading-relaxed px-5 py-4",children:[a.jsx("p",{className:"mb-2 text-base font-medium text-white",children:"You’ve reached your 30-minute monthly limit on a free account."}),a.jsx("p",{className:"text-gray-400 mb-4",children:"Upgrade to the Ad-Free Tier for:"}),a.jsxs("ul",{className:"list-disc list-inside text-gray-300 space-y-1 mb-4",children:[a.jsx("li",{children:"Unlimited viewing"}),a.jsx("li",{children:"HD/4K where available"}),a.jsx("li",{children:"No ads"}),a.jsx("li",{children:"Behind-the-scenes content and more"})]})]}),a.jsxs(k.DialogFooter,{className:"flex flex-col sm:flex-row gap-3 px-5 pb-5",children:[a.jsx(N,{variant:"primary",className:"w-full",onClick:w,children:"Upgrade to Ad-Free"}),a.jsx(N,{variant:"secondary",className:"w-full",onClick:f,children:"Not now"}),a.jsx(N,{variant:"tertiary",className:"w-full",onClick:L,children:"Already Ad-Free? Refresh access"})]})]})};function ie(){var R,C,D,O;const y=p.useRef(null),h=p.useRef(null),s=p.useRef(null),{videoId:w}=K(),[f,L]=p.useState(null),[b,I]=p.useState(!0),[x,j]=p.useState(!1),[U,H]=p.useState(null),[d,F]=p.useState(null),[B,v]=p.useState(!1),o=(R=Y().state)==null?void 0:R.movie,G=(C=o==null?void 0:o.banner)==null?void 0:C.url,V=z(),_=30;p.useEffect(()=>{(async()=>{var t,n,l,r,i,u;try{const c=await X(T.PROFILE);F(c==null?void 0:c.data),H((l=(n=(t=c==null?void 0:c.data)==null?void 0:t.subscription)==null?void 0:n.subscriptionId)==null?void 0:l.addsIncluded),L((u=(i=(r=c==null?void 0:c.data)==null?void 0:r.subscription)==null?void 0:i.subscriptionId)==null?void 0:u.resolution)}catch(c){console.error("Error fetching profile data:",c)}})()},[]),p.useEffect(()=>{const e=document.querySelector(".plyr");if(e)return b?e.classList.add("hide-plyr-loading"):e.classList.remove("hide-plyr-loading"),()=>{e==null||e.classList.remove("hide-plyr-loading")}},[b]);const S={English:"en",Hindi:"hi",Spanish:"es",Portuguese:"pt",Arabic:"ar",Chinese:"zh"},E=(o==null?void 0:o.subtitlesFiles)||[],q=S[(D=E[0])==null?void 0:D.language],M={controls:["restart","play-large","rewind","play","fast-forward","progress","current-time","duration","mute","volume","settings","fullscreen"],captions:{active:!0,language:q},seekTime:10,...U&&{ads:{enabled:!0,tagUrl:"https://n1.smartyads.com/?c=v&m=api&res=xml&placementId=8998&host=theshortfilmshow.com&ip=[IP]&wPlayer=[WPLAYER]&hPlayer=[HPLAYER]&gdpr=[GDPR]&gdpr_consent=[GDPR_CONSENT_534]&gpp=$%7BGPP_STRING_534%7D&gpp_sid=$%7BGPP_SID%7D&coppa=[COPPA]&ua=[UA]&lmt=[LMT]&dnt=[DNT]&language=[LANGUAGE]&content_id=[CONTENT_ID]&content_title=[CONTENT_TITLE]&content_len=[CONTENT_LEN]&content_context=[CONTENT_CONTEXT]&keywords=[KEYWORDS]"}}};p.useEffect(()=>{(async()=>{if(!document.querySelector('link[href*="plyr"]')){const t=document.createElement("link");t.rel="stylesheet",t.href="https://cdn.plyr.io/3.7.8/plyr.css",document.head.appendChild(t)}if(!window.Plyr||!window.Hls){const t=n=>new Promise((l,r)=>{const i=document.createElement("script");i.src=n,i.onload=l,i.onerror=r,document.head.appendChild(i)});try{window.Plyr||await t("https://cdn.plyr.io/3.7.8/plyr.polyfilled.js"),window.Hls||await t("https://cdn.jsdelivr.net/npm/hls.js@latest"),j(!0)}catch(n){console.error("Failed to load Plyr or HLS:",n)}}else j(!0)})()},[]),p.useEffect(()=>{if(!x)return;const e=document.createElement("style");return e.id="plyr-custom-icons",e.textContent=`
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
    `,document.getElementById("plyr-custom-icons")||document.head.appendChild(e),()=>{const t=document.getElementById("plyr-custom-icons");t&&t.remove()}},[x]),p.useEffect(()=>{if(!d||!y.current)return;const e=y.current,t=l=>{var r;d.watchTime>=_&&((r=d==null?void 0:d.subscription)!=null&&r.trial)&&(l.preventDefault(),e.pause(),v(!0))},n=l=>{var r;d.watchTime>=_&&((r=d==null?void 0:d.subscription)!=null&&r.trial)&&(l.preventDefault(),e.pause(),v(!0))};return e.addEventListener("timeupdate",t),e.addEventListener("play",n),()=>{e.removeEventListener("timeupdate",t),e.removeEventListener("play",n)}},[d,o]),p.useEffect(()=>{if(!d||!y.current)return;const e=y.current,t=()=>{var i;const l=e.currentTime/60,r=((o==null?void 0:o.minutesCovered)||0)+l;d.watchTime+r>=_&&((i=d==null?void 0:d.subscription)!=null&&i.trial)&&e.pause()},n=l=>{var i;const r=e.currentTime/60;((o==null?void 0:o.minutesCovered)||0)+r,d.watchTime>=_&&((i=d==null?void 0:d.subscription)!=null&&i.trial)&&(l.preventDefault(),e.pause(),v(!0))};return e.addEventListener("timeupdate",t),e.addEventListener("play",n),()=>{e.removeEventListener("timeupdate",t),e.removeEventListener("play",n)}},[d,o]),p.useEffect(()=>{const e=y.current;if(!e||!(o!=null&&o._id))return;const t=async()=>{try{const l=Math.floor(e.currentTime),r=Math.floor(e.duration);await P(T.UPDATE_MOVIE_TIME,{uploadId:o._id,timeStampInMin:Math.ceil(l/60),isComplete:l>=r-1})}catch(l){console.error("Error updating movie watch time:",l)}},n=async()=>{try{await P(T.UPDATE_MOVIE_TIME,{uploadId:o._id,timeStampInMin:Math.ceil(e.duration/60),isComplete:!0})}catch(l){console.error("Error updating movie completion:",l)}};return window.addEventListener("beforeunload",t),window.addEventListener("popstate",t),e.addEventListener("ended",n),()=>{window.removeEventListener("beforeunload",t),window.removeEventListener("popstate",t),e.removeEventListener("ended",n)}},[o]),p.useEffect(()=>(b?document.body.classList.add("hide-plyr-loading"):document.body.classList.remove("hide-plyr-loading"),()=>{document.body.classList.remove("hide-plyr-loading")}),[b]),p.useEffect(()=>{if(!f||!x)return;const e=y.current;if(!e)return;const t=decodeURIComponent(w),n=window.Hls,l=r=>{if(s.current)if(r===0)s.current.currentLevel=-1;else{const i=s.current.levels.findIndex(u=>u.height===r);i!==-1&&(s.current.currentLevel=i)}};return n.isSupported()?(s.current=new n,s.current.loadSource(t),s.current.attachMedia(e),s.current.on(n.Events.MANIFEST_PARSED,()=>{const r=(f||[]).map(u=>Number.parseInt(u.replace("p",""))),i={...M,quality:{default:r.includes(720)?720:0,options:r,forced:!0,onChange:l},i18n:{qualityLabel:{0:"Auto"}}};h.current=new window.Plyr(e,i),h.current.on("ready",()=>{setTimeout(()=>{const u=e.textTracks;if(u&&u.length>0)for(let c=0;c<u.length;c++){const m=u[c];(m.kind==="captions"||m.kind==="subtitles")&&(m.mode=c===0?"showing":"hidden")}},500)}),e.addEventListener("loadeddata",async()=>{I(!1)}),s.current.on(n.Events.LEVEL_SWITCHED,(u,c)=>{const m=document.querySelector(".plyr__menu__container [data-plyr='quality'][value='0'] span");m&&s.current.autoLevelEnabled?m.innerHTML=`AUTO (${s.current.levels[c.level].height}p)`:m&&(m.innerHTML="AUTO")})}),s.current.on(n.Events.ERROR,(r,i)=>{var u,c,m;if(i.fatal)switch(i.type){case n.ErrorTypes.NETWORK_ERROR:(u=s.current)==null||u.destroy(),s.current=new n,s.current.loadSource(t),s.current.attachMedia(e);break;case n.ErrorTypes.MEDIA_ERROR:(c=s.current)==null||c.recoverMediaError();break;default:(m=s.current)==null||m.destroy();break}})):(e.src=t,h.current=new window.Plyr(e,M),h.current.play().catch(r=>{console.warn("Autoplay failed:",r)}),e.addEventListener("loadeddata",async()=>{I(!1)})),()=>{var r,i;(r=h.current)==null||r.destroy(),h.current=null,(i=s.current)==null||i.destroy(),s.current=null}},[w,f,x,o]);const W=()=>{try{V(-1),setTimeout(async()=>{const e=y.current;if(!e||!(o!=null&&o._id))return;const t=Math.floor(e.currentTime),n=Math.floor(e.duration);await P(T.UPDATE_MOVIE_TIME,{uploadId:o._id,timeStampInMin:Math.ceil(t/60),isComplete:t>=n-1})},0)}catch(e){console.error("Error updating movie watch time after navigation:",e)}},g=(E==null?void 0:E[0])||null,A=g?S[g.language]||((O=g.language)==null?void 0:O.slice(0,2).toLowerCase()):null;return a.jsxs("div",{className:"relative h-screen w-full bg-black",initial:{opacity:0,y:30,scale:.95},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:30,scale:.95},transition:{duration:.6,ease:"easeInOut"},style:{willChange:"transform, opacity"},children:[a.jsx("button",{onClick:W,className:"absolute top-4 left-4 z-50 text-[#f6ae1b] hover:bg-opacity-80 transition",children:a.jsx(Q,{size:40})}),b&&a.jsx("div",{className:"absolute inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70",children:a.jsx($,{})}),a.jsxs("div",{className:"absolute inset-0 bg-black flex items-center justify-center",children:[a.jsx("video",{ref:y,controls:!0,crossOrigin:"anonymous",preload:"metadata",playsInline:!0,className:"w-full max-h-full object-contain",autoPlay:!0,poster:G,children:g&&A&&a.jsx("track",{kind:"subtitles",label:g.language,srclang:A,src:g.url})}),a.jsx(Z,{open:B,onClose:()=>v(!1)})]})]})}export{ie as default};
