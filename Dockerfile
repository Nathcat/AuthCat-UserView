FROM fedora:44
RUN dnf install -y npm sqlite3 node

WORKDIR /srv
COPY src /srv/src
COPY static /srv/static
COPY db-init.sql /srv/db-init.sql
COPY package.json /srv/package.json
COPY tsconfig.json /srv/tsconfig.json
COPY vite.config.ts /srv/vite.config.ts
COPY .npmrc /srv/.npmrc
COPY .env.example /srv/.env

RUN npm install && npm run build
RUN sqlite3 auth.db < db-init.sql

CMD ["node", "build"]
