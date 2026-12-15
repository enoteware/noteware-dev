/* Paths from the old WordPress site at notewaredigital.com. That domain forwards
   here with the path kept, so each old address needs a home. */
const toHome = [
  "increase-sales-with-social-media",
  "improving-your-mobile-search-performance",
  "content-is-king",
  "boost-your-sites-seo-with-video",
  "5-ways-ensure-video-ad-delivers-healthy-conversion-rate",
  "what-is-react-js",
  "whats-new-with-wordpress-6-1",
  "what-do-local-business-websites-need-to-succeed",
  "dealing-negativity-online",
  "expense-tracker-react-js-project",
  "dojo-project-task-management",
  "dice-game-2-players-built-with-vanilla-javascript",
  "number-guessing-game-built-with-vanilla-javascript",
  "magic-match-react-js-game",
  "next-js",
  "how-to-start-a-wordpress-site-with-nexcess",
  "web-development-client-to-do-list",
  "why-wordpress-and-woocommerce-are-the-perfect-combo-for-your-online-business",
  "what-is-competitor-targeting-in-google-ads",
  "what-is-an-administrator-account-in-wordpress-and-why-is-it-important-not-to-share-it",
  "supercharging-your-wordpress-website-performance-lead-capture-and-expanding-your-reach",
  "testing-out-video-summarizer",
  "blog",
  "home-2019",
  "home-new",
  "welcome",
  "contact-us",
  "myai-account",
  "governors-cup-mockup",
  "elementor-8729",
  "elementor-8906",
  "coding",
  "coding-projects",
  "google-ads",
  "javascript",
  "react",
  "user-experience-ux",
  "user-interface-ui",
  "wordpress",
  "guess",
];

const pages = [
  { source: "/privacy-policy/:path*", destination: "/privacy" },
  { source: "/terms-of-service/:path*", destination: "/terms" },
  { source: "/e-commerce-business/:path*", destination: "/business-owners" },
  { source: "/services/ecommerce/:path*", destination: "/business-owners" },
  { source: "/services/:path*", destination: "/#services" },
  { source: "/project/:path*", destination: "/#portfolio" },
  { source: "/built-with/:path*", destination: "/#portfolio" },
  { source: "/category/:path*", destination: "/" },
  { source: "/tag/:path*", destination: "/" },
  ...toHome.map((slug) => ({ source: `/${slug}/:path*`, destination: "/" })),
].map((rule) => ({ ...rule, permanent: true }));

/* Old emails load images from the WordPress uploads folder. This is temporary:
   it works only while the old Nexcess hosting is on. */
const uploads = {
  source: "/wp-content/uploads/:path*",
  destination: "https://8e325796da.nxcli.net/wp-content/uploads/:path*",
  permanent: false,
};

export const oldSiteRedirects = [uploads, ...pages];
