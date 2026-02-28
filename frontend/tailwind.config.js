import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['index.html', 'src/**/*.{js,ts,jsx,tsx,html,css}'],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px'
            }
        },
        extend: {
            fontFamily: {
                heading: ['Oswald', 'Rajdhani', 'sans-serif'],
                body: ['Inter', 'sans-serif'],
                display: ['Rajdhani', 'Oswald', 'sans-serif'],
            },
            colors: {
                border: 'oklch(var(--border))',
                input: 'oklch(var(--input))',
                ring: 'oklch(var(--ring) / <alpha-value>)',
                background: 'oklch(var(--background))',
                foreground: 'oklch(var(--foreground))',
                primary: {
                    DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
                    foreground: 'oklch(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
                    foreground: 'oklch(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
                    foreground: 'oklch(var(--destructive-foreground))'
                },
                muted: {
                    DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
                    foreground: 'oklch(var(--muted-foreground) / <alpha-value>)'
                },
                accent: {
                    DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
                    foreground: 'oklch(var(--accent-foreground))'
                },
                popover: {
                    DEFAULT: 'oklch(var(--popover))',
                    foreground: 'oklch(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'oklch(var(--card))',
                    foreground: 'oklch(var(--card-foreground))'
                },
                chart: {
                    1: 'oklch(var(--chart-1))',
                    2: 'oklch(var(--chart-2))',
                    3: 'oklch(var(--chart-3))',
                    4: 'oklch(var(--chart-4))',
                    5: 'oklch(var(--chart-5))'
                },
                sidebar: {
                    DEFAULT: 'oklch(var(--sidebar))',
                    foreground: 'oklch(var(--sidebar-foreground))',
                    primary: 'oklch(var(--sidebar-primary))',
                    'primary-foreground': 'oklch(var(--sidebar-primary-foreground))',
                    accent: 'oklch(var(--sidebar-accent))',
                    'accent-foreground': 'oklch(var(--sidebar-accent-foreground))',
                    border: 'oklch(var(--sidebar-border))',
                    ring: 'oklch(var(--sidebar-ring))'
                },
                // === Betting Raja Custom Tokens ===
                gold: {
                    DEFAULT: 'oklch(0.82 0.18 85)',
                    light: 'oklch(0.90 0.16 88)',
                    dark: 'oklch(0.65 0.16 80)',
                },
                crimson: {
                    DEFAULT: 'oklch(0.42 0.20 22)',
                    light: 'oklch(0.60 0.22 24)',
                    dark: 'oklch(0.28 0.16 20)',
                },
                'near-black': 'oklch(0.10 0.01 260)',
                'card-dark': 'oklch(0.14 0.01 260)',
                nav: 'oklch(0.08 0.01 260)',
                footer: 'oklch(0.07 0.01 260)',
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
                xl: '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            boxShadow: {
                xs: '0 1px 2px 0 rgba(0,0,0,0.05)',
                glow: '0 0 20px oklch(0.82 0.18 85 / 25%), 0 8px 32px oklch(0.10 0.01 260 / 60%)',
                'glow-lg': '0 0 40px oklch(0.82 0.18 85 / 35%), 0 16px 48px oklch(0.10 0.01 260 / 80%)',
                nav: '0 2px 20px oklch(0.10 0.01 260 / 80%), 0 1px 0 oklch(0.82 0.18 85 / 10%)',
            },
            backgroundImage: {
                'gradient-gold': 'linear-gradient(135deg, oklch(0.90 0.16 88) 0%, oklch(0.82 0.18 85) 50%, oklch(0.65 0.16 80) 100%)',
                'gradient-crimson': 'linear-gradient(135deg, oklch(0.60 0.22 24) 0%, oklch(0.42 0.20 22) 50%, oklch(0.28 0.16 20) 100%)',
                'gradient-hero': 'linear-gradient(135deg, oklch(0.10 0.01 260) 0%, oklch(0.14 0.01 260) 100%)',
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                },
                'glow-pulse': {
                    '0%, 100%': { boxShadow: '0 0 20px oklch(0.82 0.18 85 / 30%)' },
                    '50%': { boxShadow: '0 0 40px oklch(0.82 0.18 85 / 60%)' },
                },
                'shimmer': {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
                'shimmer': 'shimmer 3s linear infinite',
            }
        }
    },
    plugins: [typography, containerQueries, animate]
};
