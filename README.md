:root {
  --bg: #f7f2ea;
  --text: #1d1b18;
  --muted: #686058;
  --card: #fffaf2;
  --accent: #0f6b4f;
  --accent-dark: #094532;
  --line: #eadfce;
  --danger: #9f2d20;
  --success: #176c44;
  --shadow: 0 24px 70px rgba(42, 33, 22, 0.12);
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: radial-gradient(circle at top left, #fff8e8 0, transparent 32rem), var(--bg);
  color: var(--text);
  font-family: Arial, 'Noto Sans Hebrew', sans-serif;
}

a { color: inherit; text-decoration: none; }

.page {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
  padding: 34px 0 48px;
}

.narrow { width: min(820px, calc(100% - 32px)); }

.hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 28px;
  align-items: center;
  min-height: 560px;
}

.eyebrow {
  margin: 0 0 10px;
  color: var(--accent);
  font-weight: 800;
  letter-spacing: 0.02em;
}

h1, h2 { margin: 0; line-height: 1.05; }
h1 { font-size: clamp(42px, 7vw, 82px); letter-spacing: -0.05em; }
h2 { font-size: clamp(28px, 4vw, 44px); letter-spacing: -0.035em; }

.subhead {
  color: var(--muted);
  font-size: 22px;
  line-height: 1.55;
  max-width: 720px;
  margin: 22px 0;
}

.heroActions { display: flex; gap: 12px; flex-wrap: wrap; }
.primaryButton, .secondaryButton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 20px;
  border-radius: 999px;
  font-weight: 800;
  border: 0;
  cursor: pointer;
  transition: transform .15s ease, background .15s ease;
}
.primaryButton { background: var(--accent); color: white; }
.primaryButton:hover { background: var(--accent-dark); transform: translateY(-1px); }
.secondaryButton { background: #efe3d1; color: var(--text); }
.full { width: 100%; font-size: 16px; }

.heroCard, .card {
  background: rgba(255, 250, 242, 0.92);
  border: 1px solid var(--line);
  border-radius: 28px;
  box-shadow: var(--shadow);
}

.heroCard { padding: 30px; }
.miniLabel { color: var(--muted); font-weight: 700; }
.bigNumber {
  font-size: clamp(42px, 5vw, 70px);
  font-weight: 900;
  margin: 16px 0 6px;
  color: var(--accent-dark);
  line-height: 1;
}
.heroCard p { color: var(--muted); }
.heroChecks { display: grid; gap: 10px; margin-top: 24px; }
.heroChecks span { display: flex; gap: 8px; align-items: center; font-weight: 700; }

.trustGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 0 0 28px;
}
.trustGrid > div {
  background: #fffaf2;
  border: 1px solid var(--line);
  border-radius: 22px;
  padding: 20px;
  display: grid;
  gap: 8px;
}
.trustGrid svg { color: var(--accent); }
.trustGrid span { color: var(--muted); line-height: 1.45; }

.card { padding: 28px; margin-bottom: 28px; }
.sectionHeader { margin-bottom: 24px; }
.formGrid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.field { display: grid; gap: 8px; font-weight: 800; }
input, select {
  width: 100%;
  min-height: 48px;
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 0 14px;
  background: white;
  color: var(--text);
  font-size: 16px;
}

.resultGrid {
  display: grid;
  grid-template-columns: 1fr 0.85fr;
  gap: 28px;
}
.resultNumber {
  margin: 18px 0 8px;
  font-size: clamp(42px, 6vw, 72px);
  font-weight: 950;
  color: var(--accent-dark);
}
.muted { color: var(--muted); line-height: 1.55; }
.savingRows { display: grid; gap: 10px; margin-top: 22px; }
.savingRow {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 14px;
  background: #fff;
}
.leadForm { display: grid; gap: 12px; align-content: start; }
.success { color: var(--success); font-weight: 700; }
.error { color: var(--danger); font-weight: 700; }
.offerCard {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  background: #123d31;
  color: white;
}
.offerCard .eyebrow, .offerCard p { color: #d8f1e5; }
.offerCard .primaryButton { background: white; color: #123d31; white-space: nowrap; }

footer {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  color: var(--muted);
  padding: 10px 0;
}
.backLink { display: inline-block; margin-bottom: 18px; color: var(--accent); font-weight: 800; }
.legalCard p { line-height: 1.75; color: var(--muted); }
.legalCard h2 { font-size: 24px; margin-top: 28px; }

@media (max-width: 860px) {
  .hero, .trustGrid, .formGrid, .resultGrid { grid-template-columns: 1fr; }
  .hero { min-height: auto; padding: 42px 0 24px; }
  .offerCard { align-items: flex-start; flex-direction: column; }
  h1 { font-size: 48px; }
}
