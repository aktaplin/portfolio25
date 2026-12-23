# The whole site in one container: homepage, case studies and web server.
# The case study password is not in here; compose.yml supplies it from the server.

FROM node:22-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM httpd:2.4-alpine
LABEL site=portfolio
COPY server/site.conf conf/extra/site.conf
RUN echo "Include conf/extra/site.conf" >> conf/httpd.conf && rm htdocs/index.html
COPY --from=build /site/dist/ htdocs/
