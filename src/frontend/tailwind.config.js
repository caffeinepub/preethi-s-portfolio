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
                sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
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
                    foreground: 'oklch(var(--accent-foreground))',
                    1: 'oklch(var(--accent-1))',
                    2: 'oklch(var(--accent-2))',
                },
                popover: {
                    DEFAULT: 'oklch(var(--popover))',
                    foreground: 'oklch(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'oklch(var(--card))',
                    foreground: 'oklch(var(--card-foreground))',
                    border: 'oklch(var(--card-border))',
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
                'section-bg': 'oklch(var(--section-bg))',
                'section-title': 'oklch(var(--section-title))',
                'hero-start': 'oklch(var(--hero-start))',
                'hero-mid': 'oklch(var(--hero-mid))',
                'hero-end': 'oklch(var(--hero-end))',
                'hero-text': 'oklch(var(--hero-text))',
                'hero-subtitle': 'oklch(var(--hero-subtitle))',
                'hero-tagline': 'oklch(var(--hero-tagline))',
                'cta-primary': 'oklch(var(--cta-primary))',
                'cta-primary-hover': 'oklch(var(--cta-primary-hover))',
                'cta-secondary': 'oklch(var(--cta-secondary))',
                'cta-accent': 'oklch(var(--cta-accent))',
                'profile-ring-1': 'oklch(var(--profile-ring-1))',
                'profile-ring-2': 'oklch(var(--profile-ring-2))',
                'skill-prog-1': 'oklch(var(--skill-prog-1))',
                'skill-prog-2': 'oklch(var(--skill-prog-2))',
                'skill-db-1': 'oklch(var(--skill-db-1))',
                'skill-db-2': 'oklch(var(--skill-db-2))',
                'skill-design-1': 'oklch(var(--skill-design-1))',
                'skill-design-2': 'oklch(var(--skill-design-2))',
                'project-1-start': 'oklch(var(--project-1-start))',
                'project-1-end': 'oklch(var(--project-1-end))',
                'project-2-start': 'oklch(var(--project-2-start))',
                'project-2-end': 'oklch(var(--project-2-end))',
                'project-3-start': 'oklch(var(--project-3-start))',
                'project-3-end': 'oklch(var(--project-3-end))',
                'achievement-1-start': 'oklch(var(--achievement-1-start))',
                'achievement-1-end': 'oklch(var(--achievement-1-end))',
                'achievement-2-start': 'oklch(var(--achievement-2-start))',
                'achievement-2-end': 'oklch(var(--achievement-2-end))',
                'achievement-3-start': 'oklch(var(--achievement-3-start))',
                'achievement-3-end': 'oklch(var(--achievement-3-end))',
                'achievement-4-start': 'oklch(var(--achievement-4-start))',
                'achievement-4-end': 'oklch(var(--achievement-4-end))',
                'internship-1-start': 'oklch(var(--internship-1-start))',
                'internship-1-end': 'oklch(var(--internship-1-end))',
                'internship-2-start': 'oklch(var(--internship-2-start))',
                'internship-2-end': 'oklch(var(--internship-2-end))',
                'internship-3-start': 'oklch(var(--internship-3-start))',
                'internship-3-end': 'oklch(var(--internship-3-end))',
                'leadership-start': 'oklch(var(--leadership-start))',
                'leadership-end': 'oklch(var(--leadership-end))',
                'contact-email-start': 'oklch(var(--contact-email-start))',
                'contact-email-end': 'oklch(var(--contact-email-end))',
                'contact-linkedin-start': 'oklch(var(--contact-linkedin-start))',
                'contact-linkedin-end': 'oklch(var(--contact-linkedin-end))',
                'contact-github-start': 'oklch(var(--contact-github-start))',
                'contact-github-end': 'oklch(var(--contact-github-end))',
                'footer-bg': 'oklch(var(--footer-bg))',
                'footer-border': 'oklch(var(--footer-border))',
                'footer-text': 'oklch(var(--footer-text))',
                'footer-heart': 'oklch(var(--footer-heart))',
                'scroll-bg': 'oklch(var(--scroll-bg))',
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            boxShadow: {
                xs: '0 1px 2px 0 rgba(0,0,0,0.05)'
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out'
            }
        }
    },
    plugins: [typography, containerQueries, animate]
};
