// Small, stroke-based marks for the interface.
const art={
share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/>',
pen:'<path d="M3 21l4.5-1L21 6.5c.5-.5.5-1.5 0-2L19 2.6c-.5-.5-1.5-.5-2 0L3.9 16.1 3 21Zm11-15 4 4M4 16l4 4"/>',
search:'<circle cx="10" cy="10" r="6.8"/><path d="M15 15l6 6"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="1.6"/><path d="m3 17 5-4 4 3 5-6 4 5"/>',
today:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5"/>',
meditate:'<path d="M12 19C7 14 6.2 9.7 12 3c5.8 6.7 5 11 0 16Zm0 0C6.5 19 2.3 15.2 2 8c2.2.2 4.5 1.1 6.1 2.5M12 19c5.5 0 9.7-3.8 10-11-2.2.2-4.5 1.1-6.1 2.5M2 17c1.7 2.5 5.5 4 10 3m10-3c-1.7 2.5-5.5 4-10 3"/>',
mindfulness:'<path d="M20 3c-3 3-9 1.5-13 5-3 2.6-3.8 7.4.1 10.2 3.2 2.3 8.2.9 10.9-2.7C20.8 11.7 20 7 20 3ZM3 21c2-4 6-8 11-11"/>',
history:'<path d="M3 5v5h5M3.4 9.9a9 9 0 1 1 .7 6.5M12 7v5l3 2"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h1m3 0h1"/>',
settings:'<path d="m9.7 2-.6 2.5-2 1.1-2.4-.7-2.2 3.8 1.9 1.8v2.9l-1.9 1.9 2.2 3.8 2.4-.7 2 1.1.6 2.5h4.6l.6-2.5 2-1.1 2.4.7 2.2-3.8-1.9-1.9v-2.9l1.9-1.8-2.2-3.8-2.4.7-2-1.1-.6-2.5Z"/><circle cx="12" cy="12" r="3.4"/>',
bell:'<path d="M5.8 9a6.2 6.2 0 0 1 12.4 0c0 5 2.4 6.5 2.4 8H3.4c0-1.5 2.4-3 2.4-8ZM10 20a2.3 2.3 0 0 0 4 0M12 2v1"/>',
bowl:'<path d="M2 10h20c0 6-4 9-10 9S2 16 2 10Zm6 11h8M7 7l11-5"/>',
moon:'<path d="M20.6 14.5A9 9 0 0 1 9.5 3.4a9 9 0 1 0 11.1 11.1Z"/>',
play:'<path fill="currentColor" stroke="none" d="M6.2 4.7a1.6 1.6 0 0 1 2.4-1.4l12 7.3a1.6 1.6 0 0 1 0 2.8l-12 7.3a1.6 1.6 0 0 1-2.4-1.4Z"/>',
pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
stop:'<rect fill="currentColor" x="5" y="5" width="14" height="14" rx="2"/>',
clock:'<circle cx="12" cy="12" r="9.2"/><path d="M12 6.5V12l3.4 2.1"/>',
sliders:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
book:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14"/>',
save:'<path d="M5.5 21V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16L12 16.8Z"/>',
saved:'<path fill="currentColor" d="M5.5 21V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16L12 16.8Z"/>',
wind:'<path d="M2 8h10a2.7 2.7 0 1 0-2.7-2.7M4 12h14a3 3 0 1 0-3-3M2 16h10a2.7 2.7 0 1 1-2.7 2.7"/>',
walk:'<path d="M4 12C1 7.4 4.6 1.8 7.5 2.3c2.7.5 2.3 6.5 1.4 9.3L4 12Zm1 3 4-.4c.7 5.1-4.3 5.2-4 .4Zm15 1c3-4.6-.6-10.2-3.5-9.7-2.7.5-2.3 6.5-1.4 9.3l4.9.4Zm-1 3-4-.4c-.7 5.1 4.3 5.2 4 .4Z"/>',
cup:'<path d="M3 10h14v4c0 4-3 6-7 6s-7-2-7-6v-4Zm14 1h2a2.5 2.5 0 1 1 0 5h-2M6 3v3m4-4v4m4-3v3"/>',
ear:'<path d="M5.4 10c0-4.3 2.6-7 6.6-7 3.9 0 6.5 2.5 6.5 6.3 0 4.6-4.8 5.1-5.3 9.1-.5 4.1-6.9 3.1-6.9-.8M9 10c0-5.8 7.2-4.4 5.3.3-.8 1.9-3.5 2-3.5 4.7"/>',
heart:'<path d="M12 20.5 4.3 13C-2.6 5.8 7.6.2 12 7c4.4-6.8 14.6-1.2 7.7 6Z"/>',
eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
focus:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
cloud:'<path d="M8 18a5 5 0 1 1-1.6-9.7 6 6 0 0 1 11.8 1.1 4.4 4.4 0 0 1-.6 8.7Z"/>',
wave:'<path d="M2 8q3-4 7 0t7 0 6 0M2 13q3-4 7 0t7 0 6 0M2 18q3-4 7 0t7 0 6 0"/>',
check:'<path d="m4 12 5 5L20 6"/>',x:'<path d="m5 5 14 14M5 19 19 5"/>',next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',plus:'<path d="M4 12h16M12 4v16"/>',
voice:'<path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4"/>',
trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
};
export function icon(name,size=22) {
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65">'+art[name]+'</svg>';
}
export const enso = `<svg viewBox="0 0 100 100" class="enso" fill="currentColor" aria-hidden="true">
<path d="M81 18C60-3 26 6 13 29-4 58 16 94 48 94c25 0 44-17 45-40 1-11-3-21-9-26-2-1-3 0-3 0 4 7 7 14 6 23-1 19-15 33-35 34C22 86 7 58 21 33 32 14 55 6 75 17L65 11Z"/>
<path d="M81 21C65 10 42 13 28 29 15 44 18 65 30 75 17 61 18 43 30 30 43 15 63 14 81 21ZM3 55C0 23 31 0 54 4 25 4 5 29 3 55Zm80-32c9 11 12 29 5 45l5-7c4-14-1-32-10-38ZM19 84C43 109 83 96 94 63 84 93 44 104 19 84Z"/>
<path opacity=".86" d="M85 29C90 69 56 97 27 75 51 98 88 78 91 49L90 37ZM79 21c-7-8-25-11-36-6 18-3 24 3 36 6Z"/>
</svg>`;
