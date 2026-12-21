# Security policy

## Scope

This policy covers vulnerabilities in the portfolio-next repository and deployed portfolio, including the Next.js App Router, middleware, client interaction code, and the existing API route under `src/app/api/`.

The redesigned portfolio uses local content and captured project evidence. Public contact links and résumé downloads do not require server-side credentials. The repository retains an existing `/api/live-embed-check` endpoint that inspects external framing headers using outbound HTTP requests. Its checks include protocol and host validation, manual redirect validation, a timeout, and a redirect limit.

Report vulnerabilities in external project deployments, hosting platforms, or third-party services through the relevant provider's security process. If a dependency issue affects this application, include the package and affected version in the report.

## Reporting

Use [GitHub private vulnerability reporting](https://github.com/azizbekdevuz/portfolio-next/security/advisories/new) when enabled, or email the maintainer at **azizbek.dev.ac@gmail.com** with `[security]` in the subject line.

Please include:

- Affected route, component, dependency, or commit.
- Reproduction steps and expected versus observed behavior.
- Potential impact and relevant environment.
- A suggested remediation, if available.

Keep exploitable details private until coordinated disclosure. Avoid publishing credentials, personal information, or sensitive reproduction material in a public issue.

## Response

The repository is maintained on a best-effort basis. The maintainer will review valid reports and prioritize issues based on impact and available remediation. Response and fix timelines are not guaranteed.

## Safe harbor

If you make a good-faith effort to avoid privacy violations, data destruction, and service disruption, the maintainer will not pursue legal action for research that follows this process.
