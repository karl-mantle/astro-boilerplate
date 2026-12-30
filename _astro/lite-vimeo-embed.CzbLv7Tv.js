const c=document.head.appendChild(document.createElement("style"));c.textContent=`

  lite-vimeo {
    aspect-ratio: 16 / 9;
    background-color: #000;
    position: relative;
    display: block;
    contain: content;
    background-position: center center;
    background-size: cover;
    cursor: pointer;
  }

  lite-vimeo > iframe {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    border: 0;
  }

  lite-vimeo > .ltv-playbtn {
    font-size: 10px;
    padding: 0;
    width: 6.5em;
    height: 4em;
    background: rgba(23, 35, 34, .75);
    z-index: 1;
    opacity: .8;
    border-radius: .5em;
    transition: opacity .2s ease-out, background .2s ease-out;
    outline: 0;
    border: 0;
    cursor: pointer;
  }

  lite-vimeo:hover > .ltv-playbtn {
    background-color: rgb(0, 173, 239);
    opacity: 1;
  }

  /* play button triangle */
  lite-vimeo > .ltv-playbtn::before {
    content: '';
    border-style: solid;
    border-width: 10px 0 10px 20px;
    border-color: transparent transparent transparent #fff;
  }

  lite-vimeo > .ltv-playbtn,
  lite-vimeo > .ltv-playbtn::before {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate3d(-50%, -50%, 0);
  }

  /* Post-click styles */
  lite-vimeo.ltv-activated {
    cursor: unset;
  }

  lite-vimeo.ltv-activated::before,
  lite-vimeo.ltv-activated > .ltv-playbtn {
    opacity: 0;
    pointer-events: none;
  }
`;class a extends(globalThis.HTMLElement??class{}){static _warmConnections(){a.preconnected||(a.preconnected=!0,l("preconnect","https://player.vimeo.com"),l("preconnect","https://i.vimeocdn.com"),l("preconnect","https://f.vimeocdn.com"),l("preconnect","https://fresnel.vimeocdn.com"))}connectedCallback(){this.videoId=this.getAttribute("videoid");let{width:i,height:t}=d(this.getBoundingClientRect()),e=window.devicePixelRatio||1;e>=2&&(e*=.75),i=Math.round(i*e),t=Math.round(t*e),fetch(`https://vimeo.com/api/v2/video/${this.videoId}.json`).then(r=>r.json()).then(r=>{let s=r[0].thumbnail_large;s=s.replace(/-d_[\dx]+$/i,`-d_${i}x${t}`),this.style.backgroundImage=`url("${s}")`});let o=this.querySelector(".ltv-playbtn");this.playLabel=o&&o.textContent.trim()||this.getAttribute("playlabel")||"Play video",o||(o=document.createElement("button"),o.type="button",o.setAttribute("aria-label",this.playLabel),o.classList.add("ltv-playbtn"),this.append(o)),o.removeAttribute("href"),this.addEventListener("pointerover",a._warmConnections,{once:!0}),this.addEventListener("click",this.addIframe)}addIframe(){const i=new URLSearchParams(this.getAttribute("params")||[]);if(i.append("autoplay","1"),this.classList.contains("ltv-activated"))return;this.classList.add("ltv-activated");const t=document.createElement("iframe");t.width=640,t.height=360,t.title=this.playLabel,t.allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture",t.src=`https://player.vimeo.com/video/${encodeURIComponent(this.videoId)}?${i.toString()}`,this.append(t),t.addEventListener("load",t.focus,{once:!0})}}globalThis.customElements&&!globalThis.customElements.get("lite-vimeo")&&globalThis.customElements.define("lite-vimeo",a);function l(n,i,t){const e=document.createElement("link");e.rel=n,e.href=i,e.crossorigin=!0,document.head.append(e)}function d({width:n,height:i}){let t=n,e=i;return t%320!==0&&(t=Math.ceil(n/100)*100,e=Math.round(t/n*i)),{width:t,height:e}}
