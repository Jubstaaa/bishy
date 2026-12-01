export const THEME_COOKIE = 'bishy_theme'
export const LEGACY_THEME_KEY = 'bishy.theme'
export const DARK_QUERY = '(prefers-color-scheme: dark)'

export const THEME_BOOT_SCRIPT = `(function(){var d=document.documentElement,m=document.cookie.match(/(?:^|; )${THEME_COOKIE}=(dark|light|system)(?:;|$)/),p=m?m[1]:null;if(!p)try{p=localStorage.getItem("${LEGACY_THEME_KEY}")}catch(e){}var t=p==="dark"||p==="light"?p:matchMedia("${DARK_QUERY}").matches?"dark":"light";d.classList.add(t);d.dataset.theme=t;d.style.colorScheme=t})()`
