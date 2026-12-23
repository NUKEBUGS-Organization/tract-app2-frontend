import tailwindcssAnimate from 'tailwindcss-animate'

var module = { exports: {} };

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'tract-green':        '#174D34',
        'tract-green-dark':   '#0F3323',
        'tract-green-light':  '#EAF3DE',
        'tract-gold':         '#D4AF37',
        'tract-gold-light':   '#FFF8E7',
        'tract-obsidian':     '#0B0E11',
        'tract-graphite':     '#2C2C2E',
        'tract-alabaster':    '#F5F5F1',
        'tract-red':          '#C0392B',
        'tract-red-light':    '#FDECEA',
        'tract-orange':       '#E67E22',
        'tract-rose':         '#B76E79',
        'tract-burgundy':     '#6B1F2A',
        // App 1 design-token bridge colors
        'app1-primary':       'var(--color-primary)',
        'app1-primary-dark':  'var(--color-primary-dark)',
        'app1-secondary':     'var(--color-secondary)',
        'app1-bg-main':       'var(--color-bg-main)',
        'app1-bg-soft':       'var(--color-bg-soft)',
        'app1-bg-card':       'var(--color-bg-card)',
        'app1-text-main':     'var(--color-text-main)',
        'app1-text-muted':    'var(--color-text-muted)',
        'app1-border-light':  'var(--color-border-light)',
        'app1-success':       'var(--color-success)',
        'app1-warning':       'var(--color-warning)',
        'app1-danger':        'var(--color-danger)',
        'app1-info':          'var(--color-info)',
        // Theme-aware tokens — swap via CSS variables in .dark
        'theme-bg':          'var(--color-bg)',
        'theme-surface':     'var(--color-surface)',
        'theme-surface-2':   'var(--color-surface-2)',
        'theme-border':      'var(--color-border)',
        'theme-border-soft': 'var(--color-border-soft)',
        'theme-text':        'var(--color-text)',
        'theme-muted':       'var(--color-text-muted)',
        'theme-faint':       'var(--color-text-faint)',
        'theme-sidebar':     'var(--color-sidebar)',
        'theme-topbar':      'var(--color-topbar)',
        'theme-card':        'var(--color-card)',
        'theme-input':       'var(--color-input)',
        // shadcn tokens (keep these — shadcn components need them)
        border:      'hsl(var(--border))',
        input:       'hsl(var(--input))',
        ring:        'hsl(var(--ring))',
        background:  'hsl(var(--background))',
        foreground:  'hsl(var(--foreground))',
        primary: {
          DEFAULT:    'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT:    'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT:    'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT:    'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT:    'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT:    'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT:    'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      textColor: {
        'app1-primary': 'var(--color-primary-text)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        'app1-card':   'var(--radius-card)',
        'app1-button': 'var(--radius-button)',
        'app1-input':  'var(--radius-input)',
      },
      boxShadow: {
        'app1-card':    'var(--shadow-card)',
        'app1-premium': 'var(--shadow-premium)',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter:    ['Inter', 'sans-serif'],
        dancing:  ['"Dancing Script"', 'cursive'],
        cinzel:   ['Cinzel', 'serif'],
        poppins:  ['Poppins', 'sans-serif'],
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to:   { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to:   { height: '0' },
        },
        shake: {
          '0%,100%': { transform: 'translateX(0)' },
          '20%':     { transform: 'translateX(-6px)' },
          '40%':     { transform: 'translateX(6px)' },
          '60%':     { transform: 'translateX(-4px)' },
          '80%':     { transform: 'translateX(4px)' },
        },
        'slide-in': {
          '0%':    { opacity: '0', transform: 'translateY(-8px)' },
          '100%':  { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'ping-once': {
          '0%':       { transform: 'scale(1)',   opacity: '1' },
          '75%,100%': { transform: 'scale(1.5)', opacity: '0' },
        },
        'compliance-orbit': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'compliance-bar-flow': {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(300%)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up':   'accordion-up 0.2s ease-out',
        shake:            'shake 0.4s ease-in-out',
        'slide-in':       'slide-in 0.2s ease-out',
        'fade-in':        'fade-in 0.3s ease-out',
        'ping-once':      'ping-once 0.6s ease-out forwards',
        'compliance-orbit': 'compliance-orbit 10s linear infinite',
        'compliance-bar-flow': 'compliance-bar-flow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
