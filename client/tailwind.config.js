/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#070B14',
          surface: '#0B1326',
          card: '#0D172E',
          cardHover: '#132142',
          border: 'rgba(51, 65, 85, 0.45)',
          borderGlow: 'rgba(56, 189, 248, 0.3)',
          subtext: '#94A3B8',
          text: '#F8FAFC',
        },
        security: {
          blue: '#3B82F6',    // Information
          cyan: '#06B6D4',    // Live Monitoring
          green: '#10B981',   // Allowed / Safe
          orange: '#F59E0B',  // Warning / Medium Risk
          purple: '#8B5CF6',  // Human Approval Required
          red: '#EF4444',     // Critical / Blocked
        },
      },
      boxShadow: {
        'glow-blue': '0 0 20px -3px rgba(59, 130, 246, 0.35)',
        'glow-cyan': '0 0 20px -3px rgba(6, 182, 212, 0.35)',
        'glow-green': '0 0 20px -3px rgba(16, 185, 129, 0.35)',
        'glow-purple': '0 0 20px -3px rgba(139, 92, 246, 0.35)',
        'glow-orange': '0 0 20px -3px rgba(245, 158, 11, 0.35)',
        'glow-red': '0 0 20px -3px rgba(239, 68, 68, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
      }
    },
  },
  plugins: [],
}
