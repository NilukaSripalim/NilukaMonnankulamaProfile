export interface Article {
  title: string
  url: string
  /** Shown on the card front, e.g. 'Nov 2026'. */
  date: string
  summary: string
  topics: string
  /** Square cover thumbnail in /public/images/articles. */
  image: string
}

/** The Medium publication; the "All articles" link points here. */
export const mediumUrl = 'https://medium.com/tech-learn-share'

// Newest first. Taken from the publication's feed (https://medium.com/feed/tech-learn-share).
export const articles: Article[] = [
  {
    title: 'Maths for JavaScript & Coding',
    url: 'https://medium.com/tech-learn-share/maths-for-javascript-coding-9449488ed332',
    date: 'Nov 2026',
    summary: 'Easy-to-follow study notes on the maths behind coding — HCF, LCM and sum formulas — with worked examples.',
    topics: 'JavaScript · Maths',
    image: '/images/articles/maths-for-javascript.jpg',
  },
  {
    title: 'Mastering JavaScript Operators: Concepts, Coercion, and Pitfalls',
    url: 'https://medium.com/tech-learn-share/mastering-javascript-operators-concepts-coercion-and-pitfalls-41fb7f3f7e5b',
    date: 'Oct 2026',
    summary: 'Operands and operators, type coercion, and the logical-operator pitfalls that trip up JavaScript developers.',
    topics: 'JavaScript · Coercion',
    image: '/images/articles/javascript-operators.jpg',
  },
  {
    title: 'How the Browser Renders a Webpage: From URL to Pixels',
    url: 'https://medium.com/tech-learn-share/how-the-browser-renders-a-webpage-from-url-to-pixels-24a27c815538',
    date: 'Oct 2026',
    summary: 'What happens between pressing Enter and seeing pixels — the critical rendering path, the DOM and the CSSOM.',
    topics: 'Browser · DOM · CSSOM',
    image: '/images/articles/browser-rendering.jpg',
  },
  {
    title: 'Unlocking JavaScript Variables: Containers, Syntax, and Core Use Cases',
    url: 'https://medium.com/tech-learn-share/unlocking-javascript-variables-containers-syntax-and-core-use-cases-37ae04c49e0e',
    date: 'Oct 2026',
    summary: 'Variables as labelled containers — how to declare them, keywords and scope, and why they matter in real code.',
    topics: 'JavaScript · Variables · Scope',
    image: '/images/articles/javascript-variables.jpg',
  },
  {
    title: 'Starting the JavaScript Series — Fundamentals, Compilers, and Interpreters',
    url: 'https://medium.com/tech-learn-share/starting-the-javascript-series-fundamentals-compilers-and-interpreters-7d708816e524',
    date: 'Oct 2026',
    summary: 'The start of a JavaScript series: what JavaScript is, a brief history, and how compilers and interpreters run code.',
    topics: 'JavaScript · Compilers',
    image: '/images/articles/javascript-series.jpg',
  },
  {
    title: 'Internet and Networking Fundamentals — From Network to Internet Access',
    url: 'https://medium.com/tech-learn-share/internet-and-networking-fundamentals-from-network-to-internet-access-087f31856eeb',
    date: 'Oct 2026',
    summary: 'From a single network to internet access — what a network is and how devices connect to the Internet.',
    topics: 'Networking · Internet',
    image: '/images/articles/networking-fundamentals.jpg',
  },
  {
    title: 'Solving Cypress Test Failures: When Elements Disappear During Execution',
    url: 'https://medium.com/tech-learn-share/solving-cypress-test-failures-when-elements-disappear-during-execution-a097796856e6',
    date: 'Jun 2025',
    summary: 'Fixing flaky Cypress tests when elements detach from the DOM mid-test, and how to make those steps reliable.',
    topics: 'Cypress · Flaky tests',
    image: '/images/articles/cypress-detached-elements.jpg',
  },
  {
    title: 'How Open Banking is Powering Smarter Fintech Apps — And Why Dynamic Registration Matters',
    url: 'https://medium.com/tech-learn-share/how-open-banking-is-powering-smarter-fintech-apps-and-why-dynamic-registration-matters-be4817528ded',
    date: 'May 2025',
    summary: 'How open banking powers connected fintech apps, and why OAuth 2 Dynamic Client Registration matters.',
    topics: 'Open banking · OAuth 2 · DCR',
    image: '/images/articles/open-banking-dcr.jpg',
  },
  {
    title: 'Simple Explanation: Mobile Apps as Confidential Clients Using DCR',
    url: 'https://medium.com/tech-learn-share/simple-explanation-mobile-apps-as-confidential-clients-using-dcr-44f05d65f16d',
    date: 'May 2025',
    summary: 'A plain-language guide to OAuth 2 Dynamic Client Registration for mobile apps acting as confidential clients.',
    topics: 'OAuth · DCR · Mobile',
    image: '/images/articles/mobile-apps-dcr.jpg',
  },
  {
    title: 'What Does “Decompiling an App” Mean?',
    url: 'https://medium.com/tech-learn-share/what-does-decompiling-an-app-mean-b22d81b9c05c',
    date: 'May 2025',
    summary: 'What decompiling APKs and IPAs means, and why it matters for how mobile apps keep their secrets.',
    topics: 'Mobile · Security',
    image: '/images/articles/decompiling-an-app.jpg',
  },
]
