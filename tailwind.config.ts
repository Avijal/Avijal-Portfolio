import type { Config } from 'tailwindcss';
export default {content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],theme:{extend:{colors:{ink:'var(--bg)',paper:'var(--fg)',accent:'var(--accent)'},fontFamily:{display:['Arial','Helvetica','sans-serif'],serif:['Georgia','serif']}}},plugins:[]} satisfies Config;
