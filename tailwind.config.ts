import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: 'class', // Allow manual control if needed, but we will style for dark theme by default
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          dark: '#030712', // deep gray-black
          card: 'rgba(17, 24, 39, 0.7)', // translucent dark card
          primary: '#6366f1', // Indigo 500
          secondary: '#06b6d4', // Cyan 500
          accent: '#8b5cf6', // Violet 500
          gold: '#fbbf24', // Amber 400
          success: '#10b981', // Emerald 500
          warning: '#f59e0b', // Amber 500
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
        'glass-premium': 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.05) 50%, rgba(6, 182, 212, 0.05) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-glow': '0 8px 32px 0 rgba(99, 102, 241, 0.15)',
        'neon-primary': '0 0 15px rgba(99, 102, 241, 0.5)',
        'neon-secondary': '0 0 15px rgba(6, 182, 212, 0.5)',
      },
      backdropBlur: {
        'glass': '12px',
      }
    },
  },
  plugins: [],
} satisfies Config;
