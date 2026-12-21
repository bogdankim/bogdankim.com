import { readFileSync } from "node:fs";

const file = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const wordmarkPath = file("./wordmark.svg").match(/ d="([^"]+)"/)[1];

const EMAIL = "hello@bogdankim.com";
const GITHUB = "https://github.com/bogdankim";
const SITE = "https://www.bogdankim.com";

const news = [
  ["2026-11-04", "November 4", "encore 0.7.1 is out", `${GITHUB}/encore/releases/tag/v0.7.1`],
  ["2026-10-30", "October 30", "encore 0.6.0 is out", `${GITHUB}/encore/releases/tag/v0.6.0`],
  ["2026-10-21", "October 21", "encore is on GitHub", `${GITHUB}/encore`],
];

const menu = [
  ["index", "/", "Home"],
  ["projects", "/#projects", "Projects"],
  ["garage", "/garage", "Garage"],
  ["contact", "/contact", "Contact"],
];

const picture = (name, attrs) => `<picture>
  <source srcset="{{img:${name}.avif}}" type="image/avif">
  <img src="{{img:${name}.webp}}" ${attrs}>
</picture>`;

// Everyone is the millionth visitor. Each drum holds the digit before the rollover and the one after.
const drums = [..."0999999"].map((digit, i) => `<span class="drum"><span>${digit}\n${"1000000"[i]}</span></span>`).join("");

const copy = (text, label) => `<button class="button" type="button" data-copy="${text}" aria-label="${label}" aria-live="polite" hidden>Copy</button>`;

const cone = (id) => `<svg width="44" height="51" viewBox="0 0 44 51" aria-hidden="true"><linearGradient id="${id}"><stop stop-color="#e8621c"/><stop offset=".4" stop-color="#ff8a3c"/><stop offset="1" stop-color="#b8420e"/></linearGradient><path fill="url(#${id})" d="M19 1h6l11 44H8zM2 45h40q2 0 2 2v4H0v-4q0-2 2-2z"/><path fill="#fff" d="M15.5 15h13l3.1 12H12.4z"/></svg>`;

const settings = [
  ["notifications", "Notifications", "On", "#c98a00"],
  ["volume_up", "Sounds", "On", "#1f7a3d"],
  ["language", "Language", "English", "#1d5fbf"],
  ["palette", "Theme", "Light", "#b5338a"],
  ["download", "Downloads", "Ask me", "#c93c1d"],
  ["sync", "Updates", "Automatic", "#0e7c86"],
];
const icon = (name, color) => file(`./icons/${name}.svg`).replace(/ xmlns="[^"]+"| width="\d+"| height="\d+"/g, "").replace("<svg", `<svg fill="${color}"`).trim();

const index = {
  title: "Bogdan Kim, software engineer in Toronto",
  description: "I'm a software engineer who cares a lot about how software feels to use. I made encore, a fast Apple Music player for the terminal.",
  body: `
<section>
  <h1>Welcome to my homepage</h1>
  <div class="welcome">
    <div class="intro">
      <p>Hi, I'm Bogdan. I'm a software engineer, and I care a lot about how software feels to use. It should be polished, intuitive and not annoying.</p>
      <p>I love UI/UX. I can spot what's wrong with a design, improve it, and tell you why it's better.</p>
      <p>I work remotely for a US startup. In my own time I make small Mac apps. The newest is encore, which plays Apple Music from the terminal.</p>
      <p class="quick">
        <a href="#projects">My projects</a>
        <a href="/garage">My car</a>
        <a href="mailto:${EMAIL}">Email me</a>
        <a href="${GITHUB}">GitHub</a>
      </p>
    </div>
    <table class="grid about">
      <thead><tr><th class="title" colspan="2" scope="colgroup">Bogdan Kim</th></tr></thead>
      <tbody>
        <tr><th scope="row">Lives in</th><td>Toronto, Ontario</td></tr>
        <tr><th scope="row">Loves</th><td>Slow cars and UI/UX design</td></tr>
        <tr><th scope="row">Dislikes</th><td>Slow apps and cramped screens</td></tr>
        <tr><th scope="row">Speaks</th><td>English, Russian, learning Spanish</td></tr>
        <tr><th scope="row">Drives</th><td>2017 Mazda 3 GT</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section>
  <h2 class="bar">Spot the mistake</h2>
  <div class="compare">
    <figure>
      <h3>Before</h3>
      <div class="window" role="img" aria-label="A cramped settings window with six settings, each with its own coloured icon">
        <div class="titlebar">${icon("settings", "#fff")} Settings <i></i></div>
        <div class="crammed">
          ${settings.map(([name, label, value, color]) => `<p>${icon(name, color)} ${label}: ${value}</p>`).join("\n")}
          <p class="keys"><span class="key main">${icon("check", "#1f7a3d")} Save</span><span class="key">${icon("close", "#c93c1d")} Cancel</span></p>
        </div>
      </div>
      <figcaption>Everything is crammed together, and every row has an icon that only repeats the word next to it.</figcaption>
    </figure>
    <figure>
      <h3>After</h3>
      <div class="window" role="img" aria-label="The same settings window with more space, aligned columns and no icons">
        <div class="titlebar">Settings <i></i></div>
        <div class="roomy">
          ${settings.map(([, label, value]) => `<p>${label} <b>${value}</b></p>`).join("\n")}
          <p class="keys"><span class="key main">Save</span><span class="key">Cancel</span></p>
        </div>
      </div>
      <figcaption>The same six settings with room to breathe. The words are clear enough without icons.</figcaption>
    </figure>
  </div>
</section>

<section id="projects">
  <h2 class="bar">Projects</h2>
  <h3 class="name"><a href="${GITHUB}/encore">encore</a>
    <svg width="46" height="30" viewBox="0 0 46 30" aria-hidden="true"><path fill="#ffd93b" stroke="#1d1929" transform="scale(.46 .3)" vector-effect="non-scaling-stroke" d="M100 50l-13.9 8.2 8.9 13.5-16.1 1.4 2.3 16-15.1-5.8-5 15.4-11.1-11.7-11.1 11.7-5-15.4-15.1 5.8 2.3-16-16.1-1.4 8.9-13.5-13.9-8.2 13.9-8.2-8.9-13.5 16.1-1.4-2.3-16 15.1 5.8 5-15.4 11.1 11.7 11.1-11.7 5 15.4 15.1-5.8-2.3 16 16.1 1.4-8.9 13.5z"/><text x="23" y="18.7" text-anchor="middle" font-size="10" font-weight="bold" fill="#1d1929">New</text></svg>
  </h3>
  <p>A music player for the terminal that plays Apple Music on a Mac.</p>
  <p>Apple Music is slow, and its search is annoying. I wanted a really fast way to find a song using just my keyboard, so I made encore. I still use it every day, and I can find whatever I want in seconds.</p>
  <p>It has Vim bindings, so <kbd>j</kbd> and <kbd>k</kbd> move, <kbd>gg</kbd> jumps to the top and <kbd>/</kbd> filters a list. You can change any of them or just use your mouse.</p>
  <figure class="shot">
    <picture>
      <source media="(max-width: 759px)" srcset="{{img:encore-search-narrow.avif}}" type="image/avif" width="1147" height="764">
      <source media="(max-width: 759px)" srcset="{{img:encore-search-narrow.webp}}" type="image/webp" width="1147" height="764">
      <source srcset="{{img:encore-search.avif}}" type="image/avif">
      <img src="{{img:encore-search.webp}}" width="1677" height="764" loading="lazy" alt="encore's search. Typing love lists matching songs, albums and artists.">
    </picture>
    <figcaption class="note">Searching for "love" in encore</figcaption>
  </figure>
  <p>It also fixes a HomePod bug. My Mac used to reconnect to my HomePod every time I opened it, but that broke with macOS Tahoe. encore checks that the sound is really playing through the speaker I picked. If it isn't, encore reconnects it.</p>
  <div class="install">
    <div class="command"><code>brew install bogdankim/tap/encore</code>${copy("brew install bogdankim/tap/encore", "Copy install command")}</div>
    <p class="note">Made with Go and Swift. Needs macOS 14 or later.</p>
  </div>
</section>

<section>
  <h2 class="bar">More Mac apps</h2>
  <table class="grid apps">
    <thead><tr><th scope="col">Name</th><th scope="col">What it does</th></tr></thead>
    <tbody>
      <tr><td><a href="${GITHUB}/clickraise">ClickRaise</a></td><td>Makes the first click on a background window count</td></tr>
      <tr><td><a href="${GITHUB}/pomodoro">Pomodoro</a></td><td>Timer for the menu bar, with a task list</td></tr>
    </tbody>
  </table>
</section>

<div class="ad">
  <p class="note">Advertisement</p>
  <div class="offer">
    <p class="pitch">Did your AI agent gain consciousness and start blackmailing you?</p>
    <p class="call">Call us! <span>1-800-555-0199</span></p>
    <p class="firm">Pull, Plug &amp; Partners, attorneys at law</p>
  </div>
</div>

<section>
  <h2 class="bar">Recent work</h2>
  <p>Some pages at work took 90 seconds to load. I fixed the slow SQL queries that caused it.</p>
  <div class="meters">
    <p class="meter"><b>Before</b> <span class="track"></span> <span>90 seconds</span></p>
    <p class="meter"><b>After</b> <span class="track done"></span> <span>under 1 second</span></p>
  </div>
  <p>I also rewrote the whole frontend from a new Figma design, and built a Python service that updates sales appointment statuses automatically.</p>
</section>`,
};

const garage = {
  title: "My garage | Bogdan Kim",
  description: "My 2017 Mazda 3 GT, and what I do outside work.",
  header: `<div class="cones">${cone("c1")}${cone("c2")}</div>`,
  body: `
<section>
  <h1>My garage</h1>
  <p>I drive a 2017 Mazda 3 GT hatchback with a manual gearbox.</p>
  <div class="grid photo"><div class="scene">
    ${picture("mazda", 'width="908" height="573" fetchpriority="high" alt="My white Mazda 3 hatchback with a roof box, parked in a garage with a checkered floor"')}
  </div></div>
</section>

<section>
  <h2 class="bar">The car</h2>
  <dl class="grid specs">
    <div><dt>Model</dt><dd>2017 Mazda 3 GT hatchback</dd></div>
    <div><dt>Colour</dt><dd>White</dd></div>
    <div><dt>Gearbox</dt><dd>Six-speed manual</dd></div>
    <div><dt>Engine</dt><dd>2.5 L four-cylinder</dd></div>
    <div><dt>Power</dt><dd>184 hp</dd></div>
    <div><dt>Tires</dt><dd>215/45R18</dd></div>
  </dl>
</section>

<section>
  <h2 class="bar">Outside work</h2>
  <table class="grid hobbies">
    <tbody>
      <tr><th scope="row">Muay Thai</th><td>Twice a week</td></tr>
      <tr><th scope="row">Guitar</th><td>Learning to improvise</td></tr>
      <tr><th scope="row">Coffee</th><td>Coffee nerd. I make pour-over in a V60.</td></tr>
      <tr><th scope="row">Fitness</th><td>Addicted to the gym and nutrition</td></tr>
    </tbody>
  </table>
</section>`,
};

const contact = {
  title: "Contact | Bogdan Kim",
  description: "Email Bogdan Kim or find the code on GitHub.",
  body: `
<section>
  <h1>Contact</h1>
  <p>Send me an email, or have a look at my code on GitHub.</p>
  <table class="grid links">
    <tbody>
      <tr><th scope="row">Email</th><td><div class="row"><a href="mailto:${EMAIL}">${EMAIL}</a>${copy(EMAIL, "Copy email address")}</div></td></tr>
      <tr><th scope="row">GitHub</th><td><a href="${GITHUB}">github.com/bogdankim</a></td></tr>
    </tbody>
  </table>
</section>`,
};

const notFound = {
  title: "Page not found | Bogdan Kim",
  description: "There is no page at this address.",
  body: `
<section>
  <h1>Page not found</h1>
  <p>There is no page at this address. It may have moved, or the link may be wrong.</p>
  <p><a href="/">Go to the homepage</a></p>
</section>`,
};

export const all = { index, garage, contact, 404: notFound };

export function layout(name, page, { css, js, updated }) {
  const position = menu.findIndex(([id]) => id === name);
  const url = SITE + (name === "index" ? "/" : `/${name}`);
  const edge = position === 0 ? "first" : position === menu.length - 1 ? "last" : "";
  const links = (current) => menu.map(([id, href, label]) => `<a href="${href}"${current && id === name ? ' aria-current="page"' : ""}>${label}</a>`);

  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${page.title}</title>
<meta name="description" content="${page.description}">
${position < 0 ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`}
<meta name="theme-color" content="#5a3e9e">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<style>${css}</style>
</head>
<body${edge ? ` class="${edge}"` : ""}>
<a class="skip" href="#main">Skip to content</a>
<div class="sheet">
  <header>
    <a class="wordmark" href="/" aria-label="bogdankim, home">
      <svg width="524" height="108" viewBox="0 0 1426 294" aria-hidden="true">
        <linearGradient id="chrome" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".52" stop-color="#e6e4ee"/><stop offset=".53" stop-color="#b9b5c9"/><stop offset=".9" stop-color="#efedf5"/></linearGradient>
        <defs><path id="mark" fill-rule="evenodd" d="${wordmarkPath}"/></defs>
        <use href="#mark" x="11" y="11" fill="#1b0d3a" stroke="#1b0d3a" stroke-width="11"/>
        <use href="#mark" fill="url(#chrome)" stroke="#1b0d3a" stroke-width="4"/>
      </svg>
    </a>
    <p class="tagline">Software engineer <br>in Toronto, Ontario</p>
    ${page.header ?? picture("mazda-small", 'class="car" width="546" height="344" fetchpriority="high" alt="My white Mazda 3 hatchback with a roof box"')}
  </header>
  <div class="body">
    <nav class="menu" aria-label="Main">
      ${links(true).join("\n")}
    </nav>
    <main id="main"${position < 0 ? "" : ` style="--tab:${position}"`}>${page.body}
    </main>
    <aside aria-label="Site news">
      <div class="news">
        <h2>News</h2>
        <ul>
          ${news.map(([date, label, text, href]) => `<li><time datetime="${date}">${label}</time> <a href="${href}">${text}</a></li>`).join("\n")}
        </ul>
      </div>
      <div class="visitors">Congratulations!<br>You are visitor <div class="odometer" role="img" aria-label="1,000,000">${drums}</div></div>
      <div class="badges">
        <a class="badge encore" href="${GITHUB}/encore"><b aria-hidden="true">e</b><span>Get<br>encore</span></a>
        <a class="badge html" href="https://validator.w3.org/nu/?doc=${encodeURIComponent(url)}"><b aria-hidden="true">&lt;/&gt;</b><span>Valid<br>HTML</span></a>
        <div class="badge any"><b aria-hidden="true">✓</b><span>Any<br>browser</span></div>
      </div>
    </aside>
  </div>
  <footer>
    <nav aria-label="Footer">${links(false).join("|")}</nav>
    <p>Last updated ${updated}. <span class="best">Best viewed at 1024 × 768.</span></p>
  </footer>
  <div class="checkers"></div>
</div>
<script>${js}</script>
</body>
</html>
`;
}
