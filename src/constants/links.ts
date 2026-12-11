/**
 * Public pages required by the stores, deployed from site/ on Vercel (project root: site).
 * If the Vercel URL or a custom domain changes, change SITE_URL only.
 */
const SITE_URL = 'https://lyova.vercel.app';

export const Links = {
  site: `${SITE_URL}/`,
  privacy: `${SITE_URL}/privacy`,
  terms: `${SITE_URL}/terms`,
  support: `${SITE_URL}/support`,
  supportEmail: 'jasleenkaur12112001@gmail.com',
} as const;
