import{a as W,j as d,d as N,B as M,r as u,p as ae,c as ne,o as oe,S as ie}from"./index-B3-IckpS.js";import{g as se,a as R}from"./services-W6bHU52w.js";import{A as I}from"./endPoints-DV74UE5n.js";import{e as le}from"./index-jKjN6221.js";import{g as B,c as ce}from"./hlsMetadata-BBhJogWn.js";import{a as de}from"./dynamicMetaTags-ng0PGkis.js";import{o as ue}from"./index-BA8a3SKF.js";import"./iconBase-c-xuliB8.js";const pe=({open:v,onClose:y})=>{const p=W(),_=()=>{y(),p("/upgrade-plan")},k=()=>{y()},P=()=>{window.location.reload()};return d.jsxs(N.Dialog,{open:v,handler:y,size:"sm",className:"bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl shadow-2xl border border-gray-700",children:[d.jsxs(N.DialogHeader,{className:"flex items-center gap-3 text-white border-b border-gray-700",children:[d.jsx("div",{className:"bg-red-500 p-2 rounded-full flex items-center justify-center",children:d.jsx(ue,{className:"w-6 h-6 text-white"})}),d.jsx("span",{className:"text-xl font-semibold tracking-wide",children:"Keep Watching Without Limits"})]}),d.jsxs(N.DialogBody,{className:"text-gray-300 text-sm leading-relaxed px-5 py-4",children:[d.jsx("p",{className:"mb-2 text-base font-medium text-white",children:"You’ve reached your 30-minute monthly limit on a free account."}),d.jsx("p",{className:"text-gray-400 mb-4",children:"Upgrade to the Ad-Free Tier for:"}),d.jsxs("ul",{className:"list-disc list-inside text-gray-300 space-y-1 mb-4",children:[d.jsx("li",{children:"Unlimited viewing"}),d.jsx("li",{children:"HD/4K where available"}),d.jsx("li",{children:"No ads"}),d.jsx("li",{children:"Behind-the-scenes content and more"})]})]}),d.jsxs(N.DialogFooter,{className:"flex flex-col sm:flex-row gap-3 px-5 pb-5",children:[d.jsx(M,{variant:"primary",className:"w-full",onClick:_,children:"Upgrade to Ad-Free"}),d.jsx(M,{variant:"secondary",className:"w-full",onClick:k,children:"Not now"}),d.jsx(M,{variant:"tertiary",className:"w-full",onClick:P,children:"Already Ad-Free? Refresh access"})]})]})};function xe(){var $,V,q;const v=u.useRef(null),y=u.useRef(null),p=u.useRef(null),{videoId:_}=ae(),[k,P]=u.useState(null),[E,O]=u.useState(!0),[L,U]=u.useState(!1),[G,K]=u.useState(null),[m,Y]=u.useState(null),[h,X]=u.useState(null),[T,j]=u.useState(null),[J,A]=u.useState(!1),t=($=ne().state)==null?void 0:$.movie,D=(V=t==null?void 0:t.banner)==null?void 0:V.url,Q=W(),S=30,{updateMovie:z,clearMovie:C}=oe();de({movie:t}),u.useEffect(()=>(t?z(t):C(),()=>{C()}),[t,z,C]),u.useEffect(()=>{(async()=>{var n,s,l,i,c,o;try{const a=await se(I.PROFILE);Y(a==null?void 0:a.data),K((l=(s=(n=a==null?void 0:a.data)==null?void 0:n.subscription)==null?void 0:s.subscriptionId)==null?void 0:l.addsIncluded),P((o=(c=(i=a==null?void 0:a.data)==null?void 0:i.subscription)==null?void 0:c.subscriptionId)==null?void 0:o.resolution)}catch(a){console.error("Error fetching profile data:",a)}})()},[]),u.useEffect(()=>{(async()=>{if(!t&&_)try{const n=await ce(_,t);X(n),n.thumbnail&&j(n.thumbnail)}catch(n){console.error("Error extracting metadata:",n)}})()},[t,_]),u.useEffect(()=>{const r=document.querySelector(".plyr");if(r)return E?r.classList.add("hide-plyr-loading"):r.classList.remove("hide-plyr-loading"),()=>{r==null||r.classList.remove("hide-plyr-loading")}},[E]);const Z={English:"en",Hindi:"hi",Spanish:"es",Portuguese:"pt",Arabic:"ar",Chinese:"zh"},F=(t==null?void 0:t.subtitlesFiles)||[],ee=F.length>0&&Z[(q=F[0])==null?void 0:q.language],H={controls:["restart","play-large","rewind","play","fast-forward","progress","current-time","duration","mute","volume","settings","fullscreen"],captions:{active:!0,language:ee},seekTime:10,...G&&{ads:{enabled:!0,tagUrl:"https://n1.smartyads.com/?c=v&m=api&res=xml&placementId=8998&host=theshortfilmshow.com&ip=[IP]&wPlayer=[WPLAYER]&hPlayer=[HPLAYER]&gdpr=[GDPR]&gdpr_consent=[GDPR_CONSENT_534]&gpp=$%7BGPP_STRING_534%7D&gpp_sid=$%7BGPP_SID%7D&coppa=[COPPA]&ua=[UA]&lmt=[LMT]&dnt=[DNT]&language=[LANGUAGE]&content_id=[CONTENT_ID]&content_title=[CONTENT_TITLE]&content_len=[CONTENT_LEN]&content_context=[CONTENT_CONTEXT]&keywords=[KEYWORDS]"}}};u.useEffect(()=>{(async()=>{if(!document.querySelector('link[href*="plyr"]')){const n=document.createElement("link");n.rel="stylesheet",n.href="https://cdn.plyr.io/3.7.8/plyr.css",document.head.appendChild(n)}if(!window.Plyr||!window.Hls){const n=s=>new Promise((l,i)=>{const c=document.createElement("script");c.src=s,c.onload=l,c.onerror=i,document.head.appendChild(c)});try{window.Plyr||await n("https://cdn.plyr.io/3.7.8/plyr.polyfilled.js"),window.Hls||await n("https://cdn.jsdelivr.net/npm/hls.js@latest"),U(!0)}catch(s){console.error("Failed to load Plyr or HLS:",s)}}else U(!0)})()},[]),u.useEffect(()=>{if(!L)return;const r=document.createElement("style");return r.id="plyr-custom-icons",r.textContent=`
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
    `,document.getElementById("plyr-custom-icons")||document.head.appendChild(r),()=>{const n=document.getElementById("plyr-custom-icons");n&&n.remove()}},[L]),u.useEffect(()=>{if(!m||!v.current)return;const r=v.current,n=l=>{var i;m.watchTime>=S&&((i=m==null?void 0:m.subscription)!=null&&i.trial)&&(l.preventDefault(),r.pause(),A(!0))},s=l=>{var i;m.watchTime>=S&&((i=m==null?void 0:m.subscription)!=null&&i.trial)&&(l.preventDefault(),r.pause(),A(!0))};return r.addEventListener("timeupdate",n),r.addEventListener("play",s),()=>{r.removeEventListener("timeupdate",n),r.removeEventListener("play",s)}},[m,t]),u.useEffect(()=>{if(!m||!v.current)return;const r=v.current,n=()=>{var c;const l=r.currentTime/60,i=((t==null?void 0:t.minutesCovered)||0)+l;m.watchTime+i>=S&&((c=m==null?void 0:m.subscription)!=null&&c.trial)&&(e.preventDefault(),r.pause())},s=l=>{var c;const i=r.currentTime/60;((t==null?void 0:t.minutesCovered)||0)+i,m.watchTime>=S&&((c=m==null?void 0:m.subscription)!=null&&c.trial)&&(l.preventDefault(),r.pause())};return r.addEventListener("timeupdate",n),r.addEventListener("play",s),()=>{r.removeEventListener("timeupdate",n),r.removeEventListener("play",s)}},[m,t]),u.useEffect(()=>{const r=v.current;if(!r||!(t!=null&&t._id))return;const n=async()=>{try{const l=Math.floor(r.currentTime),i=Math.floor(r.duration);await R(I.UPDATE_MOVIE_TIME,{uploadId:t._id,timeStampInMin:Math.ceil(l/60),isComplete:l>=i-1})}catch(l){console.error("Error updating movie watch time:",l)}},s=async()=>{try{await R(I.UPDATE_MOVIE_TIME,{uploadId:t._id,timeStampInMin:Math.ceil(r.duration/60),isComplete:!0}),console.log("✅ Video completed — API updated successfully")}catch(l){console.error("Error updating movie completion:",l)}};return window.addEventListener("beforeunload",n),window.addEventListener("popstate",n),r.addEventListener("ended",s),()=>{window.removeEventListener("beforeunload",n),window.removeEventListener("popstate",n),r.removeEventListener("ended",s)}},[t]),u.useEffect(()=>(E?document.body.classList.add("hide-plyr-loading"):document.body.classList.remove("hide-plyr-loading"),()=>{document.body.classList.remove("hide-plyr-loading")}),[E]),u.useEffect(()=>{if(!k||!L)return;const r=v.current;if(!r)return;const n=decodeURIComponent(_),s=window.Hls,l=i=>{if(p.current)if(i===0)p.current.currentLevel=-1;else{const c=p.current.levels.findIndex(o=>o.height===i);c!==-1&&(p.current.currentLevel=c)}};return s.isSupported()?(p.current=new s,p.current.loadSource(n),p.current.attachMedia(r),p.current.on(s.Events.MANIFEST_PARSED,()=>{const i=(k||[]).map(a=>Number.parseInt(a.replace("p",""))),c={...H,quality:{default:i.includes(720)?720:0,options:i,forced:!0,onChange:l},i18n:{qualityLabel:{0:"Auto"}}};y.current=new window.Plyr(r,c),y.current.on("ready",()=>{const a=r.textTracks;if(a&&a.length>0)for(let g=0;g<a.length;g++){const f=a[g];(f.kind==="subtitles"||f.kind==="captions")&&(f.mode="showing")}});const o=((t==null?void 0:t.minutesCovered)||0)*60;r.addEventListener("loadedmetadata",()=>{o>0&&o<r.duration&&(r.currentTime=o),y.current.play().catch(a=>{console.warn("Autoplay failed:",a)})}),r.addEventListener("loadeddata",async()=>{if(O(!1),!t&&!T&&r.videoWidth>0)try{const a=await B(r,{width:320,height:180,quality:.8,timeOffset:5});j(a)}catch(a){console.error("Error generating thumbnail:",a)}}),p.current.on(s.Events.LEVEL_SWITCHED,(a,g)=>{const f=document.querySelector(".plyr__menu__container [data-plyr='quality'][value='0'] span");f&&p.current.autoLevelEnabled?f.innerHTML=`AUTO (${p.current.levels[g.level].height}p)`:f&&(f.innerHTML="AUTO")})}),p.current.on(s.Events.ERROR,(i,c)=>{var o,a,g;if(c.fatal)switch(c.type){case s.ErrorTypes.NETWORK_ERROR:(o=p.current)==null||o.destroy(),p.current=new s,p.current.loadSource(n),p.current.attachMedia(r);break;case s.ErrorTypes.MEDIA_ERROR:(a=p.current)==null||a.recoverMediaError();break;default:(g=p.current)==null||g.destroy();break}})):(r.src=n,y.current=new window.Plyr(r,H),y.current.play().catch(i=>{console.warn("Autoplay failed:",i)}),r.addEventListener("loadeddata",async()=>{if(O(!1),!t&&!T&&r.videoWidth>0)try{const i=await B(r,{width:320,height:180,quality:.8,timeOffset:5});j(i)}catch(i){console.error("Error generating thumbnail:",i)}})),()=>{var i,c;(i=y.current)==null||i.destroy(),y.current=null,(c=p.current)==null||c.destroy(),p.current=null}},[_,k,L,t]),u.useEffect(()=>{var g,f;const r=window.location.href,n=(t==null?void 0:t.title)||(h==null?void 0:h.title)||"Exclusive Short Film",s=(t==null?void 0:t.description)||(h==null?void 0:h.description)||"Watch this exclusive short film on The Short Film Showcase.",l=D||((g=t==null?void 0:t.thumbnail)==null?void 0:g.url)||((f=t==null?void 0:t.bannerImage)==null?void 0:f.url)||(h==null?void 0:h.thumbnail)||T||"",i=(h==null?void 0:h.siteName)||"The Short Film Showcase",c=(h==null?void 0:h.videoId)||(t==null?void 0:t._id)||"unknown",o=({attr:b,key:w,value:re})=>{let x=document.head.querySelector(`meta[${b}="${w}"]`);return x||(x=document.createElement("meta"),x.setAttribute(b,w),document.head.appendChild(x)),x.setAttribute("content",re),x},a=[];try{document.title=`${n} | ${i}`,a.push(o({attr:"property",key:"og:title",value:n})),a.push(o({attr:"property",key:"og:description",value:s})),a.push(o({attr:"property",key:"og:type",value:"video.other"})),a.push(o({attr:"property",key:"og:url",value:r})),a.push(o({attr:"property",key:"og:site_name",value:i})),a.push(o({attr:"property",key:"og:locale",value:"en_US"})),a.push(o({attr:"property",key:"video:duration",value:(t==null?void 0:t.duration)||""})),a.push(o({attr:"property",key:"video:release_date",value:(t==null?void 0:t.createdAt)||""})),a.push(o({attr:"property",key:"video:tag",value:(t==null?void 0:t.genre)||"short film"})),l&&(a.push(o({attr:"property",key:"og:image",value:l})),a.push(o({attr:"property",key:"og:image:width",value:"1200"})),a.push(o({attr:"property",key:"og:image:height",value:"630"})),a.push(o({attr:"property",key:"og:image:type",value:"image/jpeg"})),a.push(o({attr:"property",key:"og:image:alt",value:`${n} - Thumbnail`})),a.push(o({attr:"name",key:"twitter:image",value:l})),a.push(o({attr:"name",key:"twitter:image:alt",value:`${n} - Thumbnail`})),a.push(o({attr:"name",key:"thumbnail",value:l})),a.push(o({attr:"name",key:"image",value:l}))),a.push(o({attr:"name",key:"twitter:card",value:l?"summary_large_image":"summary"})),a.push(o({attr:"name",key:"twitter:title",value:n})),a.push(o({attr:"name",key:"twitter:description",value:s})),a.push(o({attr:"name",key:"twitter:site",value:"@shortfilmshow"})),a.push(o({attr:"name",key:"twitter:creator",value:"@shortfilmshow"})),a.push(o({attr:"name",key:"description",value:s})),a.push(o({attr:"name",key:"keywords",value:`short film, ${(t==null?void 0:t.genre)||"cinema"}, ${c}, streaming, ${i}`})),a.push(o({attr:"name",key:"author",value:i})),a.push(o({attr:"name",key:"robots",value:"index, follow"})),a.push(o({attr:"name",key:"video-id",value:c})),a.push(o({attr:"name",key:"content-type",value:"video"})),a.push(o({attr:"name",key:"streaming-url",value:r}));const b={"@context":"https://schema.org","@type":"VideoObject",name:n,description:s,thumbnailUrl:l,uploadDate:(t==null?void 0:t.createdAt)||new Date().toISOString(),contentUrl:r,embedUrl:r,publisher:{"@type":"Organization",name:i,url:"https://theshortfilmshowcase.com"}};let w=document.head.querySelector('script[type="application/ld+json"]');w||(w=document.createElement("script"),w.type="application/ld+json",document.head.appendChild(w),a.push(w)),w.textContent=JSON.stringify(b)}catch(b){console.error("Error setting meta tags:",b)}return()=>{a.forEach(b=>{b&&b.parentNode&&b.parentNode.removeChild(b)})}},[D,t,h,T]);const te=()=>{try{Q(-1),setTimeout(async()=>{const r=v.current;if(!r||!(t!=null&&t._id))return;const n=Math.floor(r.currentTime),s=Math.floor(r.duration);await R(I.UPDATE_MOVIE_TIME,{uploadId:t._id,timeStampInMin:Math.ceil(n/60),isComplete:n>=s-1})},0)}catch(r){console.error("Error updating movie watch time after navigation:",r)}};return d.jsxs("div",{className:"relative h-screen w-full bg-black",initial:{opacity:0,y:30,scale:.95},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:30,scale:.95},transition:{duration:.6,ease:"easeInOut"},style:{willChange:"transform, opacity"},children:[d.jsx("button",{onClick:te,className:"absolute top-4 left-4 z-50 text-[#f6ae1b] hover:bg-opacity-80 transition",children:d.jsx(le,{size:40})}),E&&d.jsx("div",{className:"absolute inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70",children:d.jsx(ie,{})}),d.jsxs("div",{className:"absolute inset-0 bg-black flex items-center justify-center",children:[d.jsx("video",{ref:v,controls:!0,crossOrigin:"anonymous",preload:"metadata",playsInline:!0,className:"w-full max-h-full object-contain",autoPlay:!0,poster:D||T,children:d.jsx("track",{src:"https://theshortfilmshowcase-website.b-cdn.net/uploads/FL-0009_Lieutenant_at_Arms_1.vtt",kind:"subtitles",srclang:"en",label:"English"})}),d.jsx(pe,{open:J,onClose:()=>A(!1)})]})]})}export{xe as default};
