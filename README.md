# VigorTech

The company website for [VigorTech](https://vigortech.org/), which I founded to build software products and support technology education. Visitors can explore our work, meet the team, discover training opportunities and contact us.

**Next.js 16 · React 19 · TypeScript · Tailwind CSS 4**

## Where to make a change

| Task | Start here |
| --- | --- |
| Change the homepage layout | [Home route](src/app/%28Home%29/page.tsx) |
| Update navigation or footer links | [Shared components](src/app/Component/General) |
| Edit the team presentation | [Team](src/app/Component/AboutUsPage/Team.tsx) and [individual cards](src/app/Component/AboutUsPage/TeamCard.tsx) |
| Review careers and enquiries | [Job board](src/app/Component/CareerPage/JobBoard.tsx) and [contact form](src/app/Component/ContactUsPage/Form.tsx) |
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
npx --no-install eslint src
npm run build
npm start
```

Use test data for contact-form checks and confirm the destination before sending anything.

[Harold Osuji](https://github.com/Haroldkess) · [Engineering portfolio](https://portfolio-ef18c.web.app/)
