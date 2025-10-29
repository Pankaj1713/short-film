import{a as G,j as d,d as I,B as R,r as p,p as ae,c as ne,o as oe,S as ie}from"./index-DNxgY2hM.js";import{g as se,a as O}from"./services-BBKhGSVx.js";import{A as P}from"./endPoints-DV74UE5n.js";import{e as le}from"./index-Bn4rTgaG.js";import{g as B,c as ce}from"./hlsMetadata-BBhJogWn.js";import{a as de}from"./dynamicMetaTags-DCKt2cbM.js";import{n as pe}from"./index-BsBbDnub.js";import"./iconBase-B55qTxOz.js";const ue=({open:w,onClose:y})=>{const u=G(),_=()=>{y(),u("/upgrade-plan")},k=()=>{y()},j=()=>{window.location.reload()};return d.jsxs(I.Dialog,{open:w,handler:y,size:"sm",className:"bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl shadow-2xl border border-gray-700",children:[d.jsxs(I.DialogHeader,{className:"flex items-center gap-3 text-white border-b border-gray-700",children:[d.jsx("div",{className:"bg-red-500 p-2 rounded-full flex items-center justify-center",children:d.jsx(pe,{className:"w-6 h-6 text-white"})}),d.jsx("span",{className:"text-xl font-semibold tracking-wide",children:"Keep Watching Without Limits"})]}),d.jsxs(I.DialogBody,{className:"text-gray-300 text-sm leading-relaxed px-5 py-4",children:[d.jsx("p",{className:"mb-2 text-base font-medium text-white",children:"You’ve reached your 30-minute monthly limit on a free account."}),d.jsx("p",{className:"text-gray-400 mb-4",children:"Upgrade to the Ad-Free Tier for:"}),d.jsxs("ul",{className:"list-disc list-inside text-gray-300 space-y-1 mb-4",children:[d.jsx("li",{children:"Unlimited viewing"}),d.jsx("li",{children:"HD/4K where available"}),d.jsx("li",{children:"No ads"}),d.jsx("li",{children:"Behind-the-scenes content and more"})]})]}),d.jsxs(I.DialogFooter,{className:"flex flex-col sm:flex-row gap-3 px-5 pb-5",children:[d.jsx(R,{variant:"primary",className:"w-full",onClick:_,children:"Upgrade to Ad-Free"}),d.jsx(R,{variant:"secondary",className:"w-full",onClick:k,children:"Not now"}),d.jsx(R,{variant:"tertiary",className:"w-full",onClick:j,children:"Already Ad-Free? Refresh access"})]})]})};function xe(){var V,q,W;const w=p.useRef(null),y=p.useRef(null),u=p.useRef(null),{videoId:_}=ae(),[k,j]=p.useState(null),[E,U]=p.useState(!0),[L,z]=p.useState(!1),[K,Y]=p.useState(null),[m,X]=p.useState(null),[h,J]=p.useState(null),[T,A]=p.useState(null),[Q,C]=p.useState(!1),r=(V=ne().state)==null?void 0:V.movie,D=(q=r==null?void 0:r.banner)==null?void 0:q.url,Z=G(),S=30,{updateMovie:F,clearMovie:M}=oe();de({movie:r}),p.useEffect(()=>(r?F(r):M(),()=>{M()}),[r,F,M]),p.useEffect(()=>{(async()=>{var n,s,l,i,c,o;try{const a=await se(P.PROFILE);X(a==null?void 0:a.data),Y((l=(s=(n=a==null?void 0:a.data)==null?void 0:n.subscription)==null?void 0:s.subscriptionId)==null?void 0:l.addsIncluded),j((o=(c=(i=a==null?void 0:a.data)==null?void 0:i.subscription)==null?void 0:c.subscriptionId)==null?void 0:o.resolution)}catch(a){console.error("Error fetching profile data:",a)}})()},[]),p.useEffect(()=>{(async()=>{if(!r&&_)try{const n=await ce(_,r);J(n),n.thumbnail&&A(n.thumbnail)}catch(n){console.error("Error extracting metadata:",n)}})()},[r,_]),p.useEffect(()=>{const t=document.querySelector(".plyr");if(t)return E?t.classList.add("hide-plyr-loading"):t.classList.remove("hide-plyr-loading"),()=>{t==null||t.classList.remove("hide-plyr-loading")}},[E]);const H={English:"en",Hindi:"hi",Spanish:"es",Portuguese:"pt",Arabic:"ar",Chinese:"zh"},N=(r==null?void 0:r.subtitlesFiles)||[],ee=N.length>0&&H[(W=N[0])==null?void 0:W.language],$={controls:["restart","play-large","rewind","play","fast-forward","progress","current-time","duration","mute","volume","settings","fullscreen"],captions:{active:!0,language:ee},seekTime:10,...K&&{ads:{enabled:!0,tagUrl:"https://n1.smartyads.com/?c=v&m=api&res=xml&placementId=8657&host=theshortfilmshowcase.com&ip=[IP]&wPlayer=[WPLAYER]&hPlayer=[HPLAYER]&gdpr=[GDPR]&gdpr_consent=[GDPR_CONSENT_534]&gpp=${GPP_STRING_534}&gpp_sid=${GPP_SID}&coppa=[COPPA]&ua=[UA]&lmt=[LMT]&dnt=[DNT]&language=[LANGUAGE]&content_id=[CONTENT_ID]&content_title=[CONTENT_TITLE]&content_len=[CONTENT_LEN]&content_context=[CONTENT_CONTEXT]&keywords=[KEYWORDS]"}}};p.useEffect(()=>{(async()=>{if(!document.querySelector('link[href*="plyr"]')){const n=document.createElement("link");n.rel="stylesheet",n.href="https://cdn.plyr.io/3.7.8/plyr.css",document.head.appendChild(n)}if(!window.Plyr||!window.Hls){const n=s=>new Promise((l,i)=>{const c=document.createElement("script");c.src=s,c.onload=l,c.onerror=i,document.head.appendChild(c)});try{window.Plyr||await n("https://cdn.plyr.io/3.7.8/plyr.polyfilled.js"),window.Hls||await n("https://cdn.jsdelivr.net/npm/hls.js@latest"),z(!0)}catch(s){console.error("Failed to load Plyr or HLS:",s)}}else z(!0)})()},[]),p.useEffect(()=>{if(!L)return;const t=document.createElement("style");return t.id="plyr-custom-icons",t.textContent=`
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
    `,document.getElementById("plyr-custom-icons")||document.head.appendChild(t),()=>{const n=document.getElementById("plyr-custom-icons");n&&n.remove()}},[L]),p.useEffect(()=>{if(!m||!w.current)return;const t=w.current,n=l=>{var i;m.watchTime>=S&&((i=m==null?void 0:m.subscription)!=null&&i.trial)&&(l.preventDefault(),t.pause(),C(!0))},s=l=>{var i;m.watchTime>=S&&((i=m==null?void 0:m.subscription)!=null&&i.trial)&&(l.preventDefault(),t.pause(),C(!0))};return t.addEventListener("timeupdate",n),t.addEventListener("play",s),()=>{t.removeEventListener("timeupdate",n),t.removeEventListener("play",s)}},[m,r]),p.useEffect(()=>{if(!m||!w.current)return;const t=w.current,n=()=>{var c;const l=t.currentTime/60,i=((r==null?void 0:r.minutesCovered)||0)+l;m.watchTime+i>=S&&((c=m==null?void 0:m.subscription)!=null&&c.trial)&&(e.preventDefault(),t.pause())},s=l=>{var c;const i=t.currentTime/60;((r==null?void 0:r.minutesCovered)||0)+i,m.watchTime>=S&&((c=m==null?void 0:m.subscription)!=null&&c.trial)&&(l.preventDefault(),t.pause())};return t.addEventListener("timeupdate",n),t.addEventListener("play",s),()=>{t.removeEventListener("timeupdate",n),t.removeEventListener("play",s)}},[m,r]),p.useEffect(()=>{const t=w.current;if(!t||!(r!=null&&r._id))return;const n=async()=>{try{const l=Math.floor(t.currentTime),i=Math.floor(t.duration);console.log({currentTime:l,totalDuration:i}),await O(P.UPDATE_MOVIE_TIME,{uploadId:r._id,timeStampInMin:Math.ceil(l/60),isComplete:l>=i-1})}catch(l){console.error("Error updating movie watch time:",l)}},s=async()=>{try{await O(P.UPDATE_MOVIE_TIME,{uploadId:r._id,timeStampInMin:Math.ceil(t.duration/60),isComplete:!0}),console.log("✅ Video completed — API updated successfully")}catch(l){console.error("Error updating movie completion:",l)}};return window.addEventListener("beforeunload",n),window.addEventListener("popstate",n),t.addEventListener("ended",s),()=>{window.removeEventListener("beforeunload",n),window.removeEventListener("popstate",n),t.removeEventListener("ended",s)}},[r]),p.useEffect(()=>(E?document.body.classList.add("hide-plyr-loading"):document.body.classList.remove("hide-plyr-loading"),()=>{document.body.classList.remove("hide-plyr-loading")}),[E]),p.useEffect(()=>{if(!k||!L)return;const t=w.current;if(!t)return;const n=decodeURIComponent(_),s=window.Hls,l=i=>{if(u.current)if(i===0)u.current.currentLevel=-1;else{const c=u.current.levels.findIndex(o=>o.height===i);c!==-1&&(u.current.currentLevel=c)}};return s.isSupported()?(u.current=new s,u.current.loadSource(n),u.current.attachMedia(t),u.current.on(s.Events.MANIFEST_PARSED,()=>{const i=(k||[]).map(a=>Number.parseInt(a.replace("p",""))),c={...$,quality:{default:i.includes(720)?720:0,options:i,forced:!0,onChange:l},i18n:{qualityLabel:{0:"Auto"}}};y.current=new window.Plyr(t,c),y.current.on("ready",()=>{const a=t.textTracks;if(a&&a.length>0)for(let g=0;g<a.length;g++){const f=a[g];(f.kind==="subtitles"||f.kind==="captions")&&(f.mode="showing")}});const o=((r==null?void 0:r.minutesCovered)||0)*60;t.addEventListener("loadedmetadata",()=>{o>0&&o<t.duration&&(t.currentTime=o),y.current.play().catch(a=>{console.warn("Autoplay failed:",a)})}),t.addEventListener("loadeddata",async()=>{if(U(!1),!r&&!T&&t.videoWidth>0)try{const a=await B(t,{width:320,height:180,quality:.8,timeOffset:5});A(a)}catch(a){console.error("Error generating thumbnail:",a)}}),u.current.on(s.Events.LEVEL_SWITCHED,(a,g)=>{const f=document.querySelector(".plyr__menu__container [data-plyr='quality'][value='0'] span");f&&u.current.autoLevelEnabled?f.innerHTML=`AUTO (${u.current.levels[g.level].height}p)`:f&&(f.innerHTML="AUTO")})}),u.current.on(s.Events.ERROR,(i,c)=>{var o,a,g;if(c.fatal)switch(c.type){case s.ErrorTypes.NETWORK_ERROR:(o=u.current)==null||o.destroy(),u.current=new s,u.current.loadSource(n),u.current.attachMedia(t);break;case s.ErrorTypes.MEDIA_ERROR:(a=u.current)==null||a.recoverMediaError();break;default:(g=u.current)==null||g.destroy();break}})):(t.src=n,y.current=new window.Plyr(t,$),y.current.play().catch(i=>{console.warn("Autoplay failed:",i)}),t.addEventListener("loadeddata",async()=>{if(U(!1),!r&&!T&&t.videoWidth>0)try{const i=await B(t,{width:320,height:180,quality:.8,timeOffset:5});A(i)}catch(i){console.error("Error generating thumbnail:",i)}})),()=>{var i,c;(i=y.current)==null||i.destroy(),y.current=null,(c=u.current)==null||c.destroy(),u.current=null}},[_,k,L,r]),p.useEffect(()=>{var g,f;const t=window.location.href,n=(r==null?void 0:r.title)||(h==null?void 0:h.title)||"Exclusive Short Film",s=(r==null?void 0:r.description)||(h==null?void 0:h.description)||"Watch this exclusive short film on The Short Film Showcase.",l=D||((g=r==null?void 0:r.thumbnail)==null?void 0:g.url)||((f=r==null?void 0:r.bannerImage)==null?void 0:f.url)||(h==null?void 0:h.thumbnail)||T||"",i=(h==null?void 0:h.siteName)||"The Short Film Showcase",c=(h==null?void 0:h.videoId)||(r==null?void 0:r._id)||"unknown",o=({attr:v,key:b,value:re})=>{let x=document.head.querySelector(`meta[${v}="${b}"]`);return x||(x=document.createElement("meta"),x.setAttribute(v,b),document.head.appendChild(x)),x.setAttribute("content",re),x},a=[];try{document.title=`${n} | ${i}`,a.push(o({attr:"property",key:"og:title",value:n})),a.push(o({attr:"property",key:"og:description",value:s})),a.push(o({attr:"property",key:"og:type",value:"video.other"})),a.push(o({attr:"property",key:"og:url",value:t})),a.push(o({attr:"property",key:"og:site_name",value:i})),a.push(o({attr:"property",key:"og:locale",value:"en_US"})),a.push(o({attr:"property",key:"video:duration",value:(r==null?void 0:r.duration)||""})),a.push(o({attr:"property",key:"video:release_date",value:(r==null?void 0:r.createdAt)||""})),a.push(o({attr:"property",key:"video:tag",value:(r==null?void 0:r.genre)||"short film"})),l&&(a.push(o({attr:"property",key:"og:image",value:l})),a.push(o({attr:"property",key:"og:image:width",value:"1200"})),a.push(o({attr:"property",key:"og:image:height",value:"630"})),a.push(o({attr:"property",key:"og:image:type",value:"image/jpeg"})),a.push(o({attr:"property",key:"og:image:alt",value:`${n} - Thumbnail`})),a.push(o({attr:"name",key:"twitter:image",value:l})),a.push(o({attr:"name",key:"twitter:image:alt",value:`${n} - Thumbnail`})),a.push(o({attr:"name",key:"thumbnail",value:l})),a.push(o({attr:"name",key:"image",value:l}))),a.push(o({attr:"name",key:"twitter:card",value:l?"summary_large_image":"summary"})),a.push(o({attr:"name",key:"twitter:title",value:n})),a.push(o({attr:"name",key:"twitter:description",value:s})),a.push(o({attr:"name",key:"twitter:site",value:"@shortfilmshow"})),a.push(o({attr:"name",key:"twitter:creator",value:"@shortfilmshow"})),a.push(o({attr:"name",key:"description",value:s})),a.push(o({attr:"name",key:"keywords",value:`short film, ${(r==null?void 0:r.genre)||"cinema"}, ${c}, streaming, ${i}`})),a.push(o({attr:"name",key:"author",value:i})),a.push(o({attr:"name",key:"robots",value:"index, follow"})),a.push(o({attr:"name",key:"video-id",value:c})),a.push(o({attr:"name",key:"content-type",value:"video"})),a.push(o({attr:"name",key:"streaming-url",value:t}));const v={"@context":"https://schema.org","@type":"VideoObject",name:n,description:s,thumbnailUrl:l,uploadDate:(r==null?void 0:r.createdAt)||new Date().toISOString(),contentUrl:t,embedUrl:t,publisher:{"@type":"Organization",name:i,url:"https://theshortfilmshowcase.com"}};let b=document.head.querySelector('script[type="application/ld+json"]');b||(b=document.createElement("script"),b.type="application/ld+json",document.head.appendChild(b),a.push(b)),b.textContent=JSON.stringify(v)}catch(v){console.error("Error setting meta tags:",v)}return()=>{a.forEach(v=>{v&&v.parentNode&&v.parentNode.removeChild(v)})}},[D,r,h,T]);const te=()=>{try{Z(-1),setTimeout(async()=>{const t=w.current;if(!t||!(r!=null&&r._id))return;const n=Math.floor(t.currentTime),s=Math.floor(t.duration);await O(P.UPDATE_MOVIE_TIME,{uploadId:r._id,timeStampInMin:Math.ceil(n/60),isComplete:n>=s-1})},0)}catch(t){console.error("Error updating movie watch time after navigation:",t)}};return d.jsxs("div",{className:"relative h-screen w-full bg-black",initial:{opacity:0,y:30,scale:.95},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:30,scale:.95},transition:{duration:.6,ease:"easeInOut"},style:{willChange:"transform, opacity"},children:[d.jsx("button",{onClick:te,className:"absolute top-4 left-4 z-50 text-[#f6ae1b] hover:bg-opacity-80 transition",children:d.jsx(le,{size:40})}),E&&d.jsx("div",{className:"absolute inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70",children:d.jsx(ie,{})}),d.jsxs("div",{className:"absolute inset-0 bg-black flex items-center justify-center",children:[d.jsx("video",{ref:w,controls:!0,crossOrigin:"anonymous",preload:"metadata",playsInline:!0,className:"w-full max-h-full object-contain",autoPlay:!0,poster:D||T,children:N&&N.map((t,n)=>{var s;return d.jsx("track",{kind:"captions",label:t==null?void 0:t.language,srcLang:H[t==null?void 0:t.language]||((s=t.language)==null?void 0:s.slice(0,2).toLowerCase()),src:t.url,default:n===0},(t==null?void 0:t.language)+n)})}),d.jsx(ue,{open:Q,onClose:()=>C(!1)})]})]})}export{xe as default};
