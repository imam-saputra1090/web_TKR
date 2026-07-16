@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Space Grotesk", "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --color-brand-orange: #FF6B00;
  --color-brand-blue: #0052FF;
  --color-neon-cyan: #00F0FF;
  --color-neon-orange: #FF8A00;
  
  @keyframes pulse-glow {
    0%, 100% { opacity: 0.8; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.05); }
  }
  
  --animate-pulse-glow: pulse-glow 3s infinite ease-in-out;
}

@layer utilities {
  .text-glow-blue {
    text-shadow: 0 0 10px rgba(0, 82, 255, 0.5), 0 0 20px rgba(0, 240, 255, 0.3);
  }
  .text-glow-orange {
    text-shadow: 0 0 10px rgba(255, 107, 0, 0.5), 0 0 20px rgba(255, 138, 0, 0.3);
  }
  .bg-grid-pattern {
    background-size: 40px 40px;
    background-image: 
      linear-gradient(to right, rgba(0, 82, 255, 0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(0, 82, 255, 0.05) 1px, transparent 1px);
  }
  .bg-grid-pattern-dark {
    background-size: 40px 40px;
    background-image: 
      linear-gradient(to right, rgba(0, 240, 255, 0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(0, 240, 255, 0.03) 1px, transparent 1px);
  }
}

/* Base style smooth scroll */
html {
  scroll-behavior: smooth;
}

/* Custom scrollbars */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.05);
}

.dark ::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.02);
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 82, 255, 0.2);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 107, 0, 0.4);
}
