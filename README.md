# VigorTech

The company website for [VigorTech](https://vigortech.org/), which I founded to build software products and support technology education. Visitors can explore our work, meet the team, discover training opportunities and contact us.

**Next.js 16 · React 19 · TypeScript · Tailwind CSS 4**

## Where to make a change

| Task | Start here |
| --- | --- |
| Change the homepage layout | [Home route](src/app/%28Home%29/page.tsx) |
| Update navigation or footer links | [Shared components](src/app/Component/General) |
| Edit the team presentation | [About us](src/app/%28Home%29/about-us/page.tsx) |
| Review careers and enquiries | [Careers](src/app/%28Home%29/career/page.tsx) and [contact form](src/app/Component/ContactUsPage/Form.tsx) |
| Replace illustrations or photography | [Public assets](public) |

The [root layout](src/app/layout.tsx) wraps the site. The App Router groups the main pages under `(Home)`, so the public paths stay short, including `/about-us`, `/institute` and `/focus-area`.

## Run locally

Use Node.js 22 and npm from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Check the navigation, team cards and form layout at phone and desktop widths.

## Check a production build

Stop the development server first.

```sh
npm run lint
npm run build
npm start
```

Use test data for contact-form checks and confirm the destination before sending anything.

[Harold Osuji](https://github.com/Haroldkess) · [Engineering portfolio](https://portfolio-ef18c.web.app/)

### Enquiries
Set server-only RESEND_API_KEY and ENQUIRY_FROM (a verified sender address) in the hosting environment for direct delivery. Keep credentials out of version control. The destination is configured in src/app/contact.ts. With no credentials the form offers email and copy options. A successful response means the provider accepted the request. Newsletter changes, consultations, applications and free course interest need manual follow-up. The rate limit is per server instance and assumes a trusted proxy sets x-real-ip.

Course content lives in src/app/(Home)/institute/courses.ts. Registration of interest does not reserve a place.
