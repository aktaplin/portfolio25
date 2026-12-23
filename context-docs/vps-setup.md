# Moving the site to the VPS: handoff for Claude CLI

Adam: start Claude in this repository on a computer that can log in to the VPS, and say:

> Read context-docs/vps-setup.md and do step 1.

Everything below is for Claude.

## Where things stand (23 December 2026)

- Adam chose to move this site from GitHub Pages to their own Hostinger VPS, so that the
  server checks the case study password before it sends any file.
- The code is ready on the branch `claude/project-thread-fwb7ph`
  ([pull request 9](https://github.com/aktaplin/portfolio25/pull/9)). It builds one
  container that serves the homepage to everyone and `/case-studies/` only with a
  username and password. Read `DEPLOYMENT.md` for how it works and how it is set up.
- The container passed its tests locally. Nothing has been set up on the VPS yet, and
  the deployment to it is untested.
- Adam thinks at least one other application runs on the VPS. It must keep working.

## Rules

- **This repository is public until Adam makes it private.** Until then, don't commit or
  push server addresses, login names, the site's planned domain, or any new case study
  content.
- Never print or commit passwords, private keys or environment values. Adam types the
  case study password themselves.
- Don't merge pull request 9 before step 3 is done. Merging to `master` deploys.
- Step 1 is read-only. In later steps, show Adam the plan and get their go-ahead before
  you change the VPS, DNS, GitHub settings or the repository's visibility.
- Before you edit an existing proxy or web server configuration, back it up. Test the new
  configuration before you reload it, and check the other application afterwards.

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

- Reuse the proxy that already handles HTTPS, if there is one. Add the site beside the
  other application, and don't start a second proxy on ports 80 and 443.
- If port 8080 is taken, choose another with `PORT` in `~/portfolio/.env`.

## Step 3: try it before switching

1. Run the deploy workflow from this branch, not from `master`:
   `gh workflow run deploy.yml --ref claude/project-thread-fwb7ph`. GitHub may still list
   it under its old name, "Deploy to GitHub Pages".
2. On the server, check that the homepage opens on `127.0.0.1:8080`, and that a page and
   an image under `/case-studies/` answer 401 without the password and 200 with it. Let
   Adam enter the password.

## Step 4: switch over

Each of these is Adam's decision, in this order:

1. Point the domain at the VPS. Change only the website records (the domain itself and
   `www`). Leave nameservers, MX and other mail records alone, because email uses them.
2. Once HTTPS works, repeat the checks from step 3 on the public address, and check that
   plain `http://` redirects to `https://`.
3. Make the repository private. On GitHub's free plan this also takes down the old GitHub
   Pages site.
4. Merge pull request 9.
5. Decide whether the old GitHub Pages address needs a redirect to the new one.

Then tell the project thread that the repository is private and the password works. One
finished case study is waiting for both.
