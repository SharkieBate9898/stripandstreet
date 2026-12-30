// ─────────────────────────────────────────────────────────────
// Site settings. Edit this file to change site-wide details.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Strip and Street',
  url: 'https://stripandstreet.com',
  tagline: 'Car culture for people who actually wrench.',
  description:
    'Strip and Street covers project cars, buyer’s guides, mods and car culture — straight talk for enthusiasts building something of their own.',
  locale: 'en_US',
  founded: 2019,
  ogImage: '/og-default.png',
  facebook: 'https://www.facebook.com/stripandstreet',
  instagram: 'https://www.instagram.com/stripandstreet',
};

// Author shown on every post (byline, author box, author page and Google's article data).
// Add a photo by putting a square image in /public (e.g. /jake.jpg) and setting photo.
export const AUTHOR = {
  name: 'Jake Johnson',
  slug: 'jake-johnson',
  role: 'Founder & Editor',
  photo: '',
  short:
    'Jake Johnson founded Strip and Street in 2019 and grew it to more than 150,000 followers across Instagram and Facebook. He got into cars through his dad, who had a 1969 Mustang, and has done his own work on his Honda Civic. He writes the site’s buyer’s guides, cost breakdowns and how-tos, and checks every price against real listings and sales.',
  // Longer bio for the author page. Each string is a paragraph.
  bio: [
    'Jake Johnson grew up around cars. His dad was a car guy who had a 1969 Mustang, and that’s what got Jake hooked.',
    'He founded Strip and Street in 2019 as a place to celebrate the cars people actually build, from driveway projects to budget track cars. It grew into a community of more than 150,000 enthusiasts across Instagram and Facebook.',
    'Jake has owned a Honda Civic, which he did some of his own work on, and a Nissan Frontier. He’s a big JDM fan, Supras and GT-Rs especially, and you’ll sometimes find him at Cars and Coffee. The dream car? A black Lamborghini.',
    'On the site, Jake writes buyer’s guides, cost breakdowns and how-tos for people building something of their own. Every price in a Strip and Street guide is checked against real listings, sales results or published price guides, with the source and date named.',
    'He’s based in Virginia. Got a correction, a build to feature or a question? Use the contact page.',
  ],
};

// Kit (kit.com) signup form. This is the URL inside action="..." in the form's
// HTML embed code (Kit → Landing pages & forms → your form → Publish → HTML).
// When set, every newsletter box on the site sends signups to Kit.
export const KIT_FORM_ACTION = 'https://app.kit.com/forms/10206391/subscriptions';

// Paste your Mailchimp embedded-form action URL here
// (Mailchimp → Audience → Signup forms → Embedded forms → copy the
// URL inside action="..."). Only used if KIT_FORM_ACTION is empty. If both are
// empty, signups are collected by
// Netlify Forms instead (Netlify dashboard → Forms → newsletter).
export const MAILCHIMP_ACTION = '';

// Private visitor stats. Create a free Cloudflare account → Web Analytics →
// Add a site → stripandstreet.com → choose "Manual setup" (not "Automatic") →
// copy the token from the snippet and paste it here. Only you can see the dashboard.
export const CLOUDFLARE_ANALYTICS_TOKEN = '';

// Google Analytics 4 Measurement ID (starts with G-). Leave empty to turn GA off.
export const GA_MEASUREMENT_ID = 'G-2V43ETT5NN';

// Google Search Console HTML-tag verification code (just the content="..." value).
export const GSC_VERIFICATION = '';

// Pinterest website claim code (Pinterest → Settings → Link to Pinterest → Websites).
export const PINTEREST_VERIFICATION = '21d22b0e9719327dfb6accab99e5618f';

// AdSense. Set ADS_ENABLED to true and fill in your publisher ID
// (ca-pub-XXXXXXXXXXXXXXXX) and slot IDs once AdSense approves the site.
export const ADS = {
  enabled: false,
  client: '',
  slots: { inArticle: '', sidebar: '' },
};

export const CATEGORIES = [
  { slug: 'builds', name: 'Builds', blurb: 'Project cars from bare shell to street-ready.', color: '#f80000' },
  { slug: 'car-culture', name: 'Car Culture', blurb: 'Scenes, history and the people behind the wheel.', color: '#f8d858' },
  { slug: 'buyers-guides', name: 'Buyer’s Guides', blurb: 'What to buy, what to avoid and what to pay.', color: '#f7f7f7' },
  { slug: 'how-to', name: 'How-To', blurb: 'Garage-floor guides you can actually follow.', color: '#ff5c5c' },
  { slug: 'gear-and-parts', name: 'Gear & Parts', blurb: 'Parts, tools and gear worth your money.', color: '#c9a227' },
  { slug: 'news', name: 'News', blurb: 'What’s happening in the enthusiast world.', color: '#8a8a8a' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug)!;
