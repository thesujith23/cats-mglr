# R.N Technologies & Services

Responsive, multi-page website for laptop, PC and printer sales, repairs, parts and cartridge refills in Mangalore.

## Run locally

~~~sh
npm ci
npm run dev
npm test
npm run build
npm run preview
~~~

## Deploy

Deploy the `dist` output from `npm run build`. Vercel routing is configured in `vercel.json` and Netlify routing in `public/_redirects`.

Set `SITE_URL` to the actual public origin in the build environment. This enables canonical URLs, the sitemap and the sitemap entry in `robots.txt`. See [local SEO setup](docs/local-seo.md).

The contact form opens an email draft in the visitor’s email app. It requires no server and does not send messages automatically. Call and WhatsApp links are also available.

Before launch, confirm the business contact details, opening hours, service and pickup terms, and rights to use catalog imagery. Product examples and specifications should be checked against current stock. Image sources are documented in `docs/`.
