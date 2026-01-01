/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				void: '#050A14',
				abyss: '#020408',
				neon: '#00F0FF',
				platinum: '#E0E0E0',
				surface: 'rgba(255, 255, 255, 0.03)',
				danger: '#FF3333',
				success: '#00FF94',
			},
			fontFamily: {
				sans: ['Clash Display', 'sans-serif'],
				mono: ['JetBrains Mono', 'monospace'],
			},
			animation: {
				'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
				'float': 'float 6s ease-in-out infinite',
				'scan': 'scan 3s linear infinite',
				'glow': 'glow 2s ease-in-out infinite alternate',
			},
			keyframes: {
				float: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' },
				},
				scan: {
					'0%': { transform: 'translateY(-100%)' },
					'100%': { transform: 'translateY(100%)' },
				},
				glow: {
					'0%': { boxShadow: '0 0 5px #00F0FF, 0 0 10px #00F0FF' },
					'100%': { boxShadow: '0 0 20px #00F0FF, 0 0 40px #00F0FF' },
				},
			},
		},
	},
	plugins: [],
}
