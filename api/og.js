import { ImageResponse } from '@vercel/og';

export const config = { runtime: 'edge' };

async function font(family) {
  const css = await (await fetch('https://fonts.googleapis.com/css2?family=' + family, { headers: { 'User-Agent': 'Mozilla/4.0' } })).text();
  const m = css.match(/src: url\((.+?)\)/);
  return (await fetch(m[1])).arrayBuffer();
}

const el = (type, style, children) => ({ type, props: { style, children } });

export default async function handler() {
  const [script, serif] = await Promise.all([font('Pinyon+Script'), font('Cormorant+Garamond:wght@500')]);
  const ink = '#3a2a2e', gold = '#c8a564';
  const root = el('div', { width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'radial-gradient(circle at 50% 45%, #6a1f33, #2f0d17)' }, [
    el('div', { position: 'absolute', left: 28, top: 28, right: 28, bottom: 28, display: 'flex', border: '1px solid rgba(214,190,150,0.45)' }),
    el('div', { position: 'absolute', left: 38, top: 38, right: 38, bottom: 38, display: 'flex', border: '1px solid rgba(214,190,150,0.22)' }),
    el('div', { width: 640, height: 500, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#f6f2ec', boxShadow: '0 24px 60px rgba(0,0,0,0.5)', border: '8px solid #ebe3d6' }, [
      el('div', { width: 596, height: 456, borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1.5px solid ' + gold }, [
        el('div', { fontFamily: 'Serif', fontSize: 22, color: '#6a5a5e', display: 'flex' }, 'With all our love, we invite you'),
        el('div', { fontFamily: 'Pinyon', fontSize: 78, color: ink, display: 'flex', whiteSpace: 'nowrap', marginTop: 14, lineHeight: 1.15 }, 'Ahmed & Mai'),
        el('div', { width: 56, height: 1.5, background: gold, display: 'flex', marginTop: 18, marginBottom: 20 }),
        el('div', { fontFamily: 'Serif', fontSize: 19, letterSpacing: 5, color: ink, display: 'flex' }, 'SATURDAY · 9 JANUARY 2027'),
        el('div', { fontFamily: 'Serif', fontSize: 15, letterSpacing: 5, color: '#8a7a7e', display: 'flex', marginTop: 10 }, 'WHITE PLAZA VENUE')
      ])
    ])
  ]);
  return new ImageResponse(root, { width: 1200, height: 630,
    fonts: [{ name: 'Pinyon', data: script, style: 'normal' }, { name: 'Serif', data: serif, style: 'normal' }] });
}
