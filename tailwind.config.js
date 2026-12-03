module.exports = {
  darkMode: 'class', // Enables dark mode class toggling if needed later
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./*.html",
    "./contact.html",
    "./privacy.html",
    "./about.html",
    "./js/**/*.js",
    "./components/**/*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Brand Signature Yellow (Buttons, CTAs, Key Highlights)
        primary: {
          DEFAULT: "#FACC15", // Vibrant Yellow (yellow-400)
          50: "#FEFCE8",
          100: "#FEF9C3",
          400: "#FACC15",
          500: "#EAB308", // Hover state yellow
          900: "#713F12",
        },
        // Secondary Colors - Elevated Dark Surfaces (Cards, Navbars, Sections)
        secondary: {
          DEFAULT: "#141414", // Deep Charcoal
          50: "#262626",      // Hover/Active dark surface
          100: "#1C1C1C",     // Slightly lighter dark card
          200: "#141414",     // Base dark container
        },
        // Accent Colors - Warm Gold/Yellow Glows & Borders
        accent: {
          DEFAULT: "#FDE047", // Bright Highlight Yellow (yellow-300)
          50: "#FEFCE8",
          100: "#FEF08A",
          200: "#FDE047",
          300: "#FACC15",
          400: "#EAB308",
          500: "#CA8A04",
          600: "#A16207",
        },
        // Background Colors - Deep Black Canvas
        background: "#09090B", // Rich Void Black (zinc-950)
        surface: "#101010",
        "surface-raised": "#171717",
        border: "#27272A",
        ink: "#F4F4F5",
        "muted-ink": "#8F8F99",
        
        // Text Colors - High-Contrast White & Grays for Dark Mode
        text: {
          primary: "#FFFFFF",   // Crisp White - Main Headings & Bold Text
          secondary: "#A1A1AA", // Soft Light Gray (zinc-400) - Body Paragraphs
          tertiary: "#71717A",  // Muted Gray (zinc-500) - Captions & Placeholders
        },
        // Status Colors - Brightened for Dark Background Visibility
        success: {
          DEFAULT: "#22C55E", // Bright Green (green-500)
          50: "#052E16",      // Dark green tint bg
          100: "#14532D",
          600: "#16A34A",
        },
        warning: {
          DEFAULT: "#F59E0B", // Bright Amber/Gold (amber-500)
          50: "#451A03",      // Dark amber tint bg
          100: "#78350F",
          600: "#D97706",
        },
        error: {
          DEFAULT: "#EF4444", // Bright Red (red-500)
          50: "#450A0A",      // Dark red tint bg
          100: "#7F1D1D",
          600: "#DC2626",
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'], // Headlines and hero text
        body: ['Inter', 'sans-serif'],                 // Body text, cards, and buttons
        sans: ['Inter', 'sans-serif'],                 // Default sans fallback
      },
      fontSize: {
        'hero': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-xl': ['3.75rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-lg': ['3rem', { lineHeight: '1.25' }],
        'display-md': ['2.25rem', { lineHeight: '1.3' }],
        'display-sm': ['1.875rem', { lineHeight: '1.35' }],
      },
      boxShadow: {
        // Updated shadows with deeper black & subtle yellow glow options for dark mode
        'card': '0 4px 20px rgba(0, 0, 0, 0.5)',
        'modal': '0 8px 40px rgba(0, 0, 0, 0.75)',
        'subtle': '0 2px 8px rgba(0, 0, 0, 0.4)',
        'warm': '0 4px 20px rgba(250, 204, 21, 0.08)',     // Subtle yellow ambient glow
        'warm-lg': '0 8px 30px rgba(250, 204, 21, 0.15)',  // Hover yellow glow
      },
      transitionDuration: {
        'base': '300ms',
      },
      transitionTimingFunction: {
        'base': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'fadeIn': 'fadeIn 300ms ease-out forwards',
        'slideUp': 'slideUp 300ms ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(2rem)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        sm: '6px',
        md: '8px',
      },
      letterSpacing: {
        'tighter': '-0.02em',
        'tight': '-0.01em',
      },
    },
  },
  plugins: [],
}
