import { createClient } from 'contentful';

const space = import.meta.env.VITE_CONTENTFUL_SPACE_ID;
const accessToken = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN;

export const isContentfulConfigured = Boolean(space && accessToken);

if (!isContentfulConfigured) {
  // createClient throws without these, which would blank the whole site.
  // Fall back to placeholders so only blog requests fail.
  console.warn('Contentful is not configured (VITE_CONTENTFUL_SPACE_ID / VITE_CONTENTFUL_ACCESS_TOKEN). Blog posts will not load.');
}

const contentfulClient = createClient({
  space: space || 'not-configured',
  accessToken: accessToken || 'not-configured',
  environment: 'master',
});

export default contentfulClient;
