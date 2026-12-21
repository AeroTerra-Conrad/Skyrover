const paths={
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2.5 12h19"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 play:'<path stroke="none" fill="currentColor" d="M7 4.8c0-1 1-1.5 1.8-1l11 7.2c.8.5.8 1.5 0 2l-11 7.2c-.8.5-1.8 0-1.8-1z"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="3.5"/>',
 replay:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',
 expand:'<path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 spin:'<path d="M9 6.5C4 7.2 1.5 9 1.5 11.6c0 2.1 2 3.5 5.5 4.5M15 6.5c4.5.7 7.5 2.5 7.5 5.1 0 3.2-5.1 5.5-12.5 5.1m3-3.1-3.6 3.1 3.6 3.1"/><path d="M12 3.5v6.2"/>',
 menu:'<path d="M2 8h20M2 16h20"/>',
 check:'<path d="M4 12l5 5L20 6"/>',
 scroll:'<rect x="6" y="1.5" width="12" height="21" rx="6"/><path d="M12 6v4"/>',
 left:'<path d="M16 4l-8 8 8 8"/>',right:'<path d="M8 4l8 8-8 8"/>',
 download:'<path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>'
}
export const icon=(name,size=22)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'
export const logo='<svg aria-hidden="true" viewBox="0 0 44 33" fill="currentColor"><path d="M0 32 22 1h8L10 32zM28 8l16 24h-9L24 15zM14 32l8-12h5l4 6h-8l-4 6z"/></svg><span>AeroTerra</span>'
