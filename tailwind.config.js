/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base:     '#0A0A0F',
          surface:  '#111118',
          card:     '#17171F',
          elevated: '#1E1E2A',
          border:   'rgba(255,255,255,0.07)',
        },
        accent: {
          violet:  '#8B5CF6',
          violet2: '#6366F1',
          cyan:    '#22D3EE',
          emerald: '#10B981',
          amber:   '#F59E0B',
          rose:    '#F43F5E',
          orange:  '#F97316',
        },
        txt: {
          primary:   '#F1F5F9',
          secondary: '#94A3B8',
          muted:     '#475569',
          disabled:  '#334155',
        }
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"SF Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'monospace',
        ],
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '14px', letterSpacing: '0.05em' }],
        xs:    ['12px', { lineHeight: '16px' }],
        sm:    ['14px', { lineHeight: '20px' }],
        base:  ['16px', { lineHeight: '24px' }],
        lg:    ['18px', { lineHeight: '28px' }],
        xl:    ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['30px', { lineHeight: '36px' }],
        '4xl': ['36px', { lineHeight: '40px' }],
        '5xl': ['48px', { lineHeight: '52px', letterSpacing: '-0.02em' }],
        '6xl': ['60px', { lineHeight: '64px', letterSpacing: '-0.03em' }],
        '7xl': ['72px', { lineHeight: '76px', letterSpacing: '-0.04em' }],
      },
      borderRadius: {
        '2xl':  '1rem',
        '3xl':  '1.25rem',
        '4xl':  '1.5rem',
        '5xl':  '2rem',
      },
      boxShadow: {
        'glow-violet': '0 0 20px rgba(139,92,246,0.3)',
        'glow-cyan':   '0 0 20px rgba(34,211,238,0.25)',
        'glow-emerald':'0 0 20px rgba(16,185,129,0.25)',
        'card':        '0 4px 24px rgba(0,0,0,0.4)',
        'card-lg':     '0 8px 40px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'gradient-violet': 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)',
        'gradient-energy': 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
        'gradient-cool':   'linear-gradient(135deg, #22D3EE 0%, #3B82F6 100%)',
        'gradient-fresh':  'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)',
        'gradient-dark':   'linear-gradient(180deg, #0A0A0F 0%, #111118 100%)',
        'gradient-card':   'linear-gradient(145deg, #1E1E2A 0%, #17171F 100%)',
      },
      animation: {
        'pulse-slow':  'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'bounce-soft': 'bounceSoft 1s ease-in-out infinite',
        'glow':        'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        bounceSoft: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-4px)' },
        },
        glow: {
          '0%':   { boxShadow: '0 0 10px rgba(139,92,246,0.2)' },
          '100%': { boxShadow: '0 0 30px rgba(139,92,246,0.5)' },
        },
      },
    },
  },
  plugins: [],
}
