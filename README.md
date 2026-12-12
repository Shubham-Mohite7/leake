# Leake

Open-source matchmaking for startups, investors, and in-kind contributors.

Leake connects startup needs with capital, equipment, workspace, software development, professional services, and mentorship.

[Join the waitlist](https://github.com/Yonas143/leake/issues/new?template=waitlist.yml) · [Join the team](https://github.com/Yonas143/leake/issues/new?template=join-team.yml)

Both forms use public GitHub issues and require a GitHub account. Share public handles only. Waitlist entries record interest; team submissions do not promise employment, compensation, equity, or access. Follow your issue for replies and updates.

## Website

**Live site: https://leake.vercel.app/**

Hosting: Vercel. The tracked `vercel.json` builds the static site into `dist/`. No runtime secrets or database are required.

The `site/` directory contains Leake’s responsive landing page with a matching demo and links to the public waitlist and team forms. Build with `npm run build`; serve `dist/` with a static HTTP server.

The visual direction is inspired by [Ethiack](https://ethiack.com/), with original Leake content and graphics. No Ethiack source code, brand assets, or claims are included.

## Current status

Early starter: a working, explainable matching engine and fictional example profiles. The public landing page and GitHub signup forms are available in source. Platform registration, persistent profiles, and in-app collaboration are planned and are not implemented yet.

## Run locally

Requires Node.js 20 or newer. No dependencies are required.

```sh
npm run demo
npm test
```

## Product roadmap

- Registration and startup, investor, and contributor profiles.
- Search and matches based on needs, sector, stage, and contribution type.
- In-kind offers with quantities, availability, location, indicative value, and proposed terms.
- Introduction requests with consent from both participants.
- Startup issue boards for needs, tasks, and proposed features.
- Pull requests for proposed contributions, with discussion and owner review.
- GitHub integration as a separate option; platform proposals must not imply merged code or committed investment.

Match scores currently measure tag coverage only. They do not assess investment suitability or create agreements. Examples are fictional.

## Contribute

[Open an issue](https://github.com/Yonas143/leake/issues) to propose a feature or report a bug. Fork the repository and submit a pull request to contribute code. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).

## Community and progress

- [Product timeline](https://leake.vercel.app/#timeline)
- [Report an issue](https://github.com/Yonas143/leake/issues/new?template=bug-report.yml)
- [Request a feature](https://github.com/Yonas143/leake/issues/new?template=feature-request.yml)
- [Become a partner](https://github.com/Yonas143/leake/issues/new?template=partner.yml)

GitHub issues are public. Partnership interest creates no agreement or commitment. Timeline entries are maintained in `site/index.html`; link shipped milestones to commits and keep planned items separate. Vercel is connected to this repository's `main` branch.
