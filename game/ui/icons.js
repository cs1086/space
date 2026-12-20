const glyphs={
  audio:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  silent:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m-5 0 5-5"/>',
  fullscreen:'<path d="M3 9V4h6m6 0h6v5M3 15v5h6m6 0h6v-5"/>',
  settings:'<path d="M4 7h6m4 0h6M4 17h10m4 0h2"/><circle cx="12" cy="7" r="2.4"/><circle cx="16" cy="17" r="2.4"/>',
  group:'<path d="M2 20v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2M15 5a3.5 3.5 0 1 1 0 7m2 2a5 5 0 0 1 5 5v1"/><circle cx="8.5" cy="7.5" r="3.5"/>',
  arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  prev:'<path d="m14 6-6 6 6 6"/>',next:'<path d="m10 6 6 6-6 6"/>',
  nav:'<path d="m4 20 8-17 8 17-8-4Z"/><path d="M12 11v5"/>',
  guide:'<path d="M3 4q6-1 9 2 3-3 9-2v15q-6-1-9 1-3-2-9-1ZM12 6v14"/>',
  map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6l3 1"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  fuel:'<path d="m12 2 6 9a7 7 0 1 1-12 0ZM9 14q0 3 3 3"/>',
  power:'<path d="M14 2 4 14h7l-1 8 10-13h-7z"/>',
  life:'<path d="M2 12h5l3-7 4 14 3-7h5"/><path d="M3 9a9.5 9.5 0 0 1 18 0M3 15a9.5 9.5 0 0 0 18 0" opacity=".54"/>',
  shield:'<path d="M12 2 4 5v6q.2 6.5 8 11 7.8-4.5 8-11V5ZM8 11l3 3 5-6"/>',
  radar:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 7-7"/><circle cx="12" cy="12" r="1.1"/>',
  warn:'<path d="M12 3 1 21h22ZM12 9v5m0 3v.5"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  hold:'<circle cx="12" cy="12" r="7"/><path d="M12 2v6m0 8v6M2 12h6m8 0h6"/>',
  car:'<path d="M4 19v-7l2-6h12l2 6v7M4 12h16M5 17h14M6 14h2m8 0h2 0"/>',
  boost:'<path d="m5 18 7-6 7 6M5 11l7-6 7 6"/>',
  tool:'<path d="m10 15 8-8 2-1 1-3a6 6 0 0 0-8 7l-9 8a2 2 0 0 0 3 3l8-8a6 6 0 0 0 7-6"/>',
  person:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2q.5-5.5 8-5.5t8 5.5Z"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/>',
  link:'<path d="M9 15l6-6M11 6l2-2a5 5 0 0 1 7 7l-2 2M6 11l-2 2a5 5 0 0 0 7 7l2-2"/>'
};
export function ico(key){
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[key]||''}</svg>`;
}
export const esc=value=>String(value??'').replace(/[&"'<>]/g,k=>({'&':'&amp;','"':'&quot;',"'":'&#39;','<':'&lt;','>':'&gt;'})[k]);
export function iconButton(id,key,title,extra=''){
  return `<button type="button" data-act="${id}" class="iconButton ${extra}" title="${title}" aria-label="${title}">${ico(key)}</button>`;
}
export const keycap=key=>`<kbd>${key}</kbd>`;
export const byId=id=>document.getElementById(id);
export const short=(str,n)=>Array.from(str).slice(0,n).join('');
export const num=n=>String(n).padStart(2,'0');
