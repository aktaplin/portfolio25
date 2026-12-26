# Moving the site to the VPS: handoff for Claude CLI

Adam: start Claude in this repository on a computer that can log in to the VPS, and say:

> Read context-docs/vps-setup.md and do the next step.

Everything below is for Claude.

## Where things stand (23 December 2026)

- Adam chose to move this site from GitHub Pages to their own Hostinger VPS, so that the
  server checks the case study password before it sends any file.
- The code is ready on the branch `claude/project-thread-fwb7ph`
  ([pull request 9](https://github.com/aktaplin/portfolio25/pull/9)). It builds one
  container that serves the homepage to everyone and `/case-studies/` only with a
  username and password. Read `DEPLOYMENT.md` for how it works and how it is set up.
- The container passed its tests locally, including behind Traefik. Nothing has been set
  up on the VPS yet, and the deployment to it is untested.
- Step 1 is done, including the DNS check. Step 2 is next.
- Another application already runs on the VPS behind Traefik. It must keep working.

## Rules

- **This repository is public until Adam makes it private.** Until then, don't commit or
  push server addresses, login names, the site's planned domain, or any new case study
  content.
- Never print or commit passwords, private keys or environment values. Adam types the
  case study password themselves.
- Don't merge pull request 9 before step 3 is done. Merging to `master` deploys.
- Step 1 is read-only. In later steps, show Adam the plan and get their go-ahead before
  you change the VPS, DNS, GitHub settings or the repository's visibility.
- After every change on the VPS, check that the other application still works.

## Step 1: look at the server, change nothing

Connect over SSH. Look for the server in the SSH config, and ask Adam for the address or
login if it isn't there. Ask Adam which domain the site will use. Then report:

1. Operating system, free memory and free disk space
2. Whether Docker and Docker Compose are installed, and their versions
3. Running containers and other running web applications
4. What is listening on ports 80, 443 and 8080
5. Which web server or proxy handles HTTPS, for which domains, and where its settings are
   kept
6. The domain's public DNS records, with and without `www`: A, AAAA, CNAME, NS and MX

End with a short summary, without passwords or keys, that Adam can paste into the project
thread "Move site to Hostinger with real password". The next steps depend on it.

## Step 2: prepare the server

Follow "One-time setup" in `DEPLOYMENT.md`, adapted to what step 1 found:

- Traefik already handles HTTPS on the server. Use the labels in `compose.yml`; they are
  settled, so don't add a file route. This also works with Traefik on the host network,
  because the host can reach the container's own address. It was tested that way.
- Don't edit or restart Traefik or the other application.
- Read the existing application's labels to find Traefik's entrypoint name for port 443
  and its certificate resolver name. Put them in `~/portfolio/.env` if they differ from
  the defaults in `DEPLOYMENT.md`.
- `SSH_HOST` must be an address GitHub can reach: the server's public one, not a
  Tailscale address from the SSH config. SSH has to accept connections from outside too.
- Leave `PUBLIC` out of `.env` for now. The site then stays invisible to Traefik and
  requests no certificate, which would fail before the domain points at the server.

Show Adam the plan first, including which user the deployment will log in as. Stop after
this step and report what was set up, without passwords or keys.

## Step 3: try it before switching

1. Run the deploy workflow from this branch, not from `master`:
   `gh workflow run deploy.yml --ref claude/project-thread-fwb7ph`. GitHub may still list
   it under its old name, "Deploy to GitHub Pages".
2. On the server, check that the homepage opens on `127.0.0.1:8080`, and that a page and
   an image under `/case-studies/` answer 401 without the password and 200 with it. Let
   Adam enter the password.

## Step 4: switch over

Each of these is Adam's decision, in this order:

1. Point the domain at the VPS. Adam makes these changes in Squarespace's DNS settings;
   the project thread has the current values, for going back.
   - Before changing anything, list every record at the domain and `www`, including the
     `HTTPS` type. An `HTTPS` record can carry the old site's addresses, and browsers
     follow it.
   - Remove the old website records only: A, AAAA and `HTTPS` at the domain itself, and
     the CNAME at `www`.
   - Add an A record for the domain (`@`) and one for `www`, both with the server's public
     IPv4 address and a TTL of 5 minutes. An address starting with 100.64 to 100.127 is
     Tailscale's and doesn't work for visitors.
   - Leave nameservers, MX, TXT and any other records alone, because email uses them.
   - Keep the old website running until the new one is confirmed. Some visitors still
     reach it for a few hours, and going back depends on it.
2. When both names resolve to the server, set `PUBLIC=true` in `~/portfolio/.env` and run
   `docker compose up -d` in `~/portfolio`. Traefik then gets the certificate. Check that
   the other application still opens.
3. Once HTTPS works, repeat the checks from step 3 on the public address, and check that
   plain `http://` redirects to `https://`.
4. Make the repository private. On GitHub's free plan this also takes down the old GitHub
   Pages site.
5. Merge pull request 9.
6. Decide whether the old GitHub Pages address needs a redirect to the new one.

Then tell the project thread that the repository is private and the password works. One
finished case study is waiting for both.
