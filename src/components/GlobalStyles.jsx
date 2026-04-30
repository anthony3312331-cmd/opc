export const GlobalStyles = () => (
  <style>{`
    :root {
      --paper-bg: #ece9e2;
      --paper-grad-a: #f6f4ef;
      --paper-grad-b: #ddd8cf;
      --ink-900: #171612;
      --ink-700: #353227;
      --ink-500: #737063;
      --line-soft: rgba(23, 22, 18, 0.14);
      --line-strong: rgba(23, 22, 18, 0.3);
      --font-display: 'Bahnschrift', 'Oswald', 'Arial Narrow', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
      --font-mono: 'Consolas', 'Lucida Console', monospace;
      --font-poetic: 'STKaiti', 'KaiTi', 'Kaiti SC', 'Noto Serif SC', serif;
      --font-ui: 'Segoe UI', 'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
      --accent-gold: #c99232;
      --accent-ink: #1f2933;
    }

    body {
      background:
        radial-gradient(circle at 14% 16%, rgba(201, 146, 50, 0.11), transparent 33%),
        radial-gradient(circle at 86% 18%, rgba(31, 41, 51, 0.08), transparent 34%),
        linear-gradient(180deg, var(--paper-bg) 0%, var(--paper-grad-a) 58%, var(--paper-grad-b) 100%);
      color: var(--ink-900);
      margin: 0;
      overflow-x: hidden;
      font-family: var(--font-ui);
      letter-spacing: 0.01em;
    }

    .font-poetic {
      font-family: var(--font-poetic);
      font-weight: 500;
    }

    .ice-card {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.72));
      border: 1px solid var(--line-soft);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.08);
      backdrop-filter: blur(6px);
      transition: transform 320ms ease, box-shadow 320ms ease, border-color 320ms ease;
    }

    .ice-card:hover {
      transform: translateY(-2px);
      border-color: var(--line-strong);
      box-shadow: 0 32px 72px rgba(0, 0, 0, 0.12);
    }

    .text-stellar,
    .text-tide-grand {
      color: var(--ink-900);
      background: none;
      -webkit-text-fill-color: var(--ink-900);
    }

    .ink-line {
      background: linear-gradient(90deg, transparent, rgba(16, 17, 20, 0.55), transparent);
    }

    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }

    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(16, 17, 20, 0.35);
      border-radius: 10px;
    }

    .custom-scrollbar::-webkit-scrollbar-track {
      background: rgba(16, 17, 20, 0.06);
    }

    input,
    select,
    textarea {
      background: rgba(255, 255, 255, 0.9) !important;
      border: 1px solid rgba(16, 17, 20, 0.18) !important;
      color: var(--ink-900) !important;
      transition: border-color 0.28s ease, box-shadow 0.28s ease, background-color 0.28s ease;
    }

    input:focus,
    select:focus,
    textarea:focus {
      border-color: rgba(16, 17, 20, 0.55) !important;
      box-shadow: 0 0 0 3px rgba(16, 17, 20, 0.08) !important;
      outline: none;
    }

    input::placeholder,
    textarea::placeholder {
      color: var(--ink-500) !important;
    }
  `}</style>
);
