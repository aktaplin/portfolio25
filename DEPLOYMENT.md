# Deployment and case study protection

The site runs on a VPS as one container, built from this repository by the `Dockerfile`.
It holds the web server and two separate builds:

| | Address | Who can read it |
|---|---|---|
| Homepage | `/` | Everyone |
| Case studies | `/case-studies/` | People with the username and password |

The server checks the password before it sends anything from `/case-studies/`: pages,
scripts and images. The rules are in `server/site.conf`. The password itself is never in
this repository or in the container; it stays in a file on the server.

This only protects the published site. **The repository must be private too**, because it
contains every case study in full, including older versions.

## What goes where

- `src/case-studies/` holds everything confidential: page text, images, and the
  `hiddenEngagements` list. The homepage build stops with an error if it imports
  anything from this folder.
- `src/content/profile.js` and `src/assets/` are public. An engagement listed in
  `profile.js` shows its card, card image and six fields to everyone.

To add a case study: create the page and its images in `src/case-studies/`, add a route
in `CaseStudiesApp.jsx`, and add its entry to `profile.js`, or to `hiddenEngagements`
until it may be public.

## One-time setup

The server needs Docker, and Traefik as its HTTPS proxy with the Docker provider on.
Traefik finds the site through the labels in `compose.yml`, so its own configuration
doesn't change and it isn't restarted. HTTPS is required: without it the password travels
unencrypted.

1. On the server, in the deployment user's home folder, create `portfolio/` and the
   password file. The command asks for the password; `guest` is the username.

   ```bash
   mkdir -p ~/portfolio
   docker run --rm -it -v ~/portfolio:/work httpd:2.4-alpine htpasswd -cB /work/htpasswd guest
   ls -l ~/portfolio/htpasswd   # must be readable by everyone: -rw-r--r--
   ```

2. Create `~/portfolio/.env` with the site's settings:

| Name | Value |
|---|---|
| `SITE_DOMAIN` | The domain without `www`. Visitors to `www` are sent to it. |
| `TRAEFIK_ENTRYPOINT` | Traefik's name for port 443, if it isn't `websecure` |
| `TRAEFIK_CERTRESOLVER` | Traefik's name for its certificate resolver, if it isn't `letsencrypt` |
| `PORT` | A free port for checks on the server itself, if 8080 is taken |
| `PUBLIC` | `true` once the domain and `www` both point at the server. Until then leave it out: the site runs, but only the server itself can open it. |

   After a change, run `docker compose up -d` in `~/portfolio`.

3. Create an SSH key used only for deployment, for a user that may run Docker. That user
   has full control of the server through Docker, so keep the key only in GitHub.
4. In GitHub, under Settings > Secrets and variables > Actions, add these secrets:

| Name | Value |
|---|---|
| `SSH_HOST`, `SSH_USER` | The server's address and the deployment user |
| `SSH_PORT` | Only if it isn't 22 |
| `SSH_KEY` | The private half of the key |
| `SSH_KNOWN_HOSTS` | Output of `ssh-keyscan HOST` (add `-p PORT` if it isn't 22) |

## Deploying

Pushing to `master` runs `.github/workflows/deploy.yml`. It builds the container, checks
with `scripts/check-container.sh` that every case study file is refused without the
password, and only then sends the container to the server and restarts the site.

## Changing the password

Repeat the `docker run` command from step 1 on the server, then run
`docker compose restart` in `~/portfolio`.

## Working locally

- `npm run dev` for the homepage. Run `npm run dev:case-studies` beside it to open the
  case studies as well (no password).
- `npm run build && npm run preview` for the finished site with a password
  (`preview` / `preview`).
- `docker build -t portfolio . && scripts/check-container.sh` for the real container.
