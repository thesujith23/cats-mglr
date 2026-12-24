# Local search setup

The home page includes LocalBusiness structured data for the address, phone, email and opening hours shown on the site. Page titles and descriptions identify the services and Mangalore location.

Before building for production, set `SITE_URL` to the actual public origin in a local `.env.production` file or in the build environment. For example, `SITE_URL=https://your-domain.example` is a placeholder and must be replaced with the real domain.

Running `npm run build` with this value adds canonical and Open Graph URLs, the business website and logo URLs, and generates `sitemap.xml` and an updated `robots.txt` in `dist`. Without it, the site builds normally and no domain is assumed.

After deployment, verify the business details in Google Business Profile, submit the sitemap in Search Console, and keep the name, address and phone consistent with the profile. Confirm the hours and appointment policy with the business before publishing.
