> [!NOTE]
> Want to learn more about Mastodon?
> Click below to find out more in a video.

<p align="center">
  <a style="text-decoration:none" href="https://www.youtube.com/watch?v=IPSbNdBmWKE">
    <img alt="Mastodon hero image" src="./docs/hero-nodes.gif" />
  </a>
</p>

<p align="center">
  <a style="text-decoration:none" href="https://github.com/mastodon/mastodon/releases">
    <img src="https://img.shields.io/github/release/mastodon/mastodon.svg" alt="Release" /></a>
  <a style="text-decoration:none" href="https://github.com/mastodon/mastodon/actions/workflows/test-ruby.yml">
    <img src="https://github.com/mastodon/mastodon/actions/workflows/test-ruby.yml/badge.svg" alt="Ruby Testing" /></a>
  <a style="text-decoration:none" href="https://crowdin.com/project/mastodon">
    <img src="https://d322cqt584bo4o.cloudfront.net/mastodon/localized.svg" alt="Crowdin" /></a>
  <a href="https://digitalpublicgoods.net/r/mastodon"><img src="https://img.shields.io/badge/Verified-DPG-3333AB?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iMzEiIGhlaWdodD0iMzMiIHZpZXdCb3g9IjAgMCAzMSAzMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE0LjIwMDggMjEuMzY3OEwxMC4xNzM2IDE4LjAxMjRMMTEuNTIxOSAxNi40MDAzTDEzLjk5MjggMTguNDU5TDE5LjYyNjkgMTIuMjExMUwyMS4xOTA5IDEzLjYxNkwxNC4yMDA4IDIxLjM2NzhaTTI0LjYyNDEgOS4zNTEyN0wyNC44MDcxIDMuMDcyOTdMMTguODgxIDUuMTg2NjJMMTUuMzMxNCAtMi4zMzA4MmUtMDVMMTEuNzgyMSA1LjE4NjYyTDUuODU2MDEgMy4wNzI5N0w2LjAzOTA2IDkuMzUxMjdMMCAxMS4xMTc3TDMuODQ1MjEgMTYuMDg5NUwwIDIxLjA2MTJMNi4wMzkwNiAyMi44Mjc3TDUuODU2MDEgMjkuMTA2TDExLjc4MjEgMjYuOTkyM0wxNS4zMzE0IDMyLjE3OUwxOC44ODEgMjYuOTkyM0wyNC44MDcxIDI5LjEwNkwyNC42MjQxIDIyLjgyNzdMMzAuNjYzMSAyMS4wNjEyTDI2LjgxNzYgMTYuMDg5NUwzMC42NjMxIDExLjExNzdMMjQuNjI0MSA5LjM1MTI3WiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cg==" alt="DPG Badge"/></a>
</p>

Mastodon is a **free, open-source social network server** based on [ActivityPub](https://www.w3.org/TR/activitypub/) where users can follow friends and discover new ones. On Mastodon, users can publish anything they want: links, pictures, text, and video. All Mastodon servers are interoperable as a federated network (users on one server can seamlessly communicate with users from another one, including non-Mastodon software that implements ActivityPub!)

## Navigation

- [Project homepage 🐘](https://joinmastodon.org)
- [Donate to support development 🎁](https://joinmastodon.org/sponsors#donate)
  - [View sponsors](https://joinmastodon.org/sponsors)
- [Blog 📰](https://blog.joinmastodon.org)
- [Documentation 📚](https://docs.joinmastodon.org)
- [Official container image 🚢](https://github.com/mastodon/mastodon/pkgs/container/mastodon)

## Features

<img src="./app/javascript/images/elephant_ui_working.svg?raw=true" align="right" width="30%" />

**Part of the Fediverse. Based on open standards, with no vendor lock-in.** - the network goes beyond just Mastodon; anything that implements ActivityPub is part of a broader social network known as [the Fediverse](https://jointhefediverse.net/). You can follow and interact with users on other servers (including those running different software), and they can follow you back.

**Real-time, chronological timeline updates** - updates of people you're following appear in real-time in the UI.

**Media attachments** - upload and view images and videos attached to the updates. Videos with no audio track are treated like animated GIFs; normal videos loop continuously.

**Safety and moderation tools** - Mastodon includes private posts, locked accounts, phrase filtering, muting, blocking, and many other features, along with a reporting and moderation system.

**OAuth2 and a straightforward REST API** - Mastodon acts as an OAuth2 provider, and third party apps can use the REST and Streaming APIs. This results in a [rich app ecosystem](https://joinmastodon.org/apps) with a variety of choices!

## Fork Features

This repository is a customized fork of Mastodon with additional features and local deployment tooling.

### Local Docker build

- `docker-compose.yml` builds only the application images (`web` and `streaming`); PostgreSQL and Redis are not built or pulled.
- `docker-compose.local.yml` provides local PostgreSQL and Redis services for development.
- `build.sh` builds the local images and can start the stack with `./build.sh --up`.
- Local HTTP configuration (`LOCAL_HTTPS=false`) allows running on `http://localhost:3001` from Windows/WSL and the browser.
- The Dockerfile uses the built-in BuildKit frontend (no external `docker/dockerfile` pull).

### About page & privacy

- Redesigned About/landing page with the server name, **Create an account** and **Log in** buttons, a centered hero image, three tabs (**About**, **Server rules**, **Moderated servers**), and the license disclaimer.
- Logged-out visitors no longer see account/admin details: **Administered by** and **Contact** were removed.
- The **Explore** button and search link were removed from the About page navigation.
- All footer links (Mastodon, About, Privacy, Directory, Source Code, Apps, Help, Feedback, version, etc.) were removed across all pages, while the license disclaimer is kept.
- Active users count remains visible.

### Emoji reactions

- Users can react to posts with emoji (similar to Telegram/Discord).
- Reactions are toggled via `POST /api/v1/statuses/:status_id/reactions` and exposed through the status API/serializer.

### Account badges

- Admins can assign colored badges to accounts:
  - Blue — verified accounts
  - Green — admins and staff
  - Yellow — organizations, media, news agencies, etc.
  - Gray — owners
  - Dark green — security team
- Badges are shown next to display names and managed from the admin account panel.

### Secret Feeds

- Posts can be marked as **Secret** from the composer.
- Secret posts are excluded from Public Feeds, search, trends, and the home timeline.
- A dedicated **Secret Feeds** page (`/secret`) is available only to accounts explicitly granted **Secret Feeds access**.
- Access must be granted per account by an admin; even admins/owners cannot view Secret Feeds without the permission.
- The composer's Secret option is only shown to users with Secret Feeds access.
- Secret UI elements use the project's purple accent style.

### Admin panel & account changes

- Badge selector and Secret Feeds access toggle are rendered in a single, consistent table in the account admin page.
- **Most recent IP** was fully removed (database view dropped, model, admin UI, and mailer).
- **Email** was removed from the admin panel and account flows.
- Account status is shown as **Status** (Approved/Pending/Frozen) based on username.
- Registration and login use **username + password** only; no email is required.
- New accounts are approved by admins by username.
- Removed email fields from sign-up/edit forms and removed email-related links (confirmation, password reset).
- Added a pending-approval screen for accounts awaiting admin approval.

## Deploying on aaPanel

This fork can run on an aaPanel server where PostgreSQL and Redis are managed by aaPanel on the host (outside Docker). Only the Mastodon application images are built and run in Docker.

Two network modes are available:

| Mode | Compose file | Command | DB / Redis host | Web / Streaming |
| --- | --- | --- | --- | --- |
| Bridge (default) | `docker-compose.yml` | `bash build.sh --up-external` | `host.docker.internal` | `127.0.0.1:3001` / `127.0.0.1:4001` |
| Host network | `docker-compose.aapanel.yml` | `bash build.sh --up-aapanel` | `localhost` | `127.0.0.1:3000` / `127.0.0.1:4000` |

- Do **not** use `--up` on aaPanel: `--up` also starts the local `db` and `redis` containers from `docker-compose.local.yml` (intended for local development).

### Mode A: Bridge network (`--up-external`)

Containers keep their own network and reach host services through `host.docker.internal` (mapped to the Docker gateway, usually `172.17.0.1`).

1. Create a database (for example `mastodon_production`) and a user (for example `mastodon`) with a password in aaPanel.
2. Make PostgreSQL and Redis listen on the Docker gateway address:
   - **PostgreSQL:** set `listen_addresses = 'localhost,172.17.0.1'` (or `'*'`) in `postgresql.conf`, add `host all all 172.16.0.0/12 md5` to `pg_hba.conf`, then restart PostgreSQL.
   - **Redis:** set `bind 127.0.0.1 172.17.0.1` in `redis.conf`; optionally set `requirepass` and use `REDIS_PASSWORD` in `.env.production`, then restart Redis.
3. In `.env.production`:
   ```env
   LOCAL_DOMAIN=localhost:3001
   LOCAL_HTTPS=false
   STREAMING_API_BASE_URL=ws://localhost:4001
   REDIS_HOST=host.docker.internal
   REDIS_PORT=6379
   DB_HOST=host.docker.internal
   DB_PORT=5432
   ```
4. Start:
   ```bash
   bash build.sh --up-external
   ```

### Mode B: Host network (`--up-aapanel`)

Containers share the host network namespace, so `localhost` inside the container is the aaPanel host itself. No changes to PostgreSQL/Redis bind addresses are needed; they can keep listening on `127.0.0.1`.

1. Create a database and user in aaPanel.
2. In `.env.production`:
   ```env
   LOCAL_DOMAIN=localhost:3000
   LOCAL_HTTPS=false
   STREAMING_API_BASE_URL=ws://localhost:4000
   REDIS_HOST=localhost
   REDIS_PORT=6379
   DB_HOST=localhost
   DB_PORT=5432
   ```
3. Start:
   ```bash
   bash build.sh --up-aapanel
   ```
   The `web` container runs `rails db:prepare` automatically before starting Puma, and `streaming`/`sidekiq` wait until `web` is healthy.

### Notes for both modes

- Web and streaming bind to `127.0.0.1` on the host, so use an aaPanel reverse proxy (or SSH tunnel) to access them remotely.
- If you access the site from another machine, replace `localhost` in `LOCAL_DOMAIN` and `STREAMING_API_BASE_URL` with the server IP or domain.
- Keep the secret, encryption and VAPID values unchanged after the first run.
- Example `.env.production`:

```env
LOCAL_DOMAIN=localhost:3000
LOCAL_HTTPS=false
STREAMING_API_BASE_URL=ws://localhost:4000

REDIS_HOST=localhost
REDIS_PORT=6379
# REDIS_PASSWORD=

DB_HOST=localhost
DB_PORT=5432
DB_USER=mastodon
DB_NAME=mastodon_production
DB_PASS=change-me

ES_ENABLED=false
S3_ENABLED=false

SECRET_KEY_BASE=<generate-with-openssl-rand-hex-64>
ACTIVE_RECORD_ENCRYPTION_DETERMINISTIC_KEY=<generate-with-openssl-rand-hex-32>
ACTIVE_RECORD_ENCRYPTION_KEY_DERIVATION_SALT=<generate-with-openssl-rand-hex-32>
ACTIVE_RECORD_ENCRYPTION_PRIMARY_KEY=<generate-with-openssl-rand-hex-32>
VAPID_PRIVATE_KEY=<generate>
VAPID_PUBLIC_KEY=<generate>

SMTP_SERVER=
SMTP_PORT=587
SMTP_LOGIN=
SMTP_PASSWORD=
SMTP_FROM_ADDRESS=notifications@example.com

IP_RETENTION_PERIOD=31556952
SESSION_RETENTION_PERIOD=31556952
```

### Building on another machine and transferring images

If the aaPanel server cannot reach the package mirrors during `docker build` (for example `apt-get` timeouts), build the images on a machine with good connectivity and transfer them:

```bash
# On the build machine (Windows/WSL, linux/amd64)
docker build -t mastodon:local .
docker build -t mastodon-streaming:local -f streaming/Dockerfile .
docker save mastodon:local mastodon-streaming:local | gzip > mastodon-images.tar.gz
```

Copy `mastodon-images.tar.gz` to the server, then load it:

```bash
gunzip -c mastodon-images.tar.gz | docker load
docker images   # should show mastodon:local and mastodon-streaming:local
```

Then start without rebuilding:

```bash
bash build.sh --up-external --no-build   # bridge mode
bash build.sh --up-aapanel --no-build    # host-network mode
```

Make sure the build machine architecture matches the server (`uname -m` should be `x86_64` for `linux/amd64` images).

### Create an admin account

Bridge mode:

```bash
docker compose -f docker-compose.yml exec web bundle exec tootctl accounts create admin --email=admin@example.com --confirmed --role=Admin
```

Host-network mode:

```bash
docker compose -f docker-compose.aapanel.yml exec web bundle exec tootctl accounts create admin --email=admin@example.com --confirmed --role=Admin
```

> Note: email is not used for registration or login in this fork, but the `tootctl accounts create` command still requires an `--email` argument.

## Deployment

### Tech stack

- [Ruby on Rails](https://github.com/rails/rails) powers the REST API and other web pages.
- [PostgreSQL](https://www.postgresql.org/) is the main database.
- [Redis](https://redis.io/) and [Sidekiq](https://sidekiq.org/) are used for caching and queueing.
- [Node.js](https://nodejs.org/) powers the streaming API.
- [React.js](https://reactjs.org/) and [Redux](https://redux.js.org/) are used for the dynamic parts of the interface.
- [BrowserStack](https://www.browserstack.com/) supports testing on real devices and browsers. (This project is tested with BrowserStack)
- [Chromatic](https://www.chromatic.com/) provides visual regression testing. (This project is tested with Chromatic)

### Requirements

- **Ruby** 4.0
- **PostgreSQL** 14+
- **Redis** 7.2+
- **Node.js** 24+
- **FFmpeg** 5.1+

This repository includes deployment configurations for **Docker and docker-compose**, as well as for other environments like Heroku and Scalingo. For Helm charts, reference the [mastodon/chart repository](https://github.com/mastodon/chart). A [**standalone** installation guide](https://docs.joinmastodon.org/admin/install/) is available in the main documentation.

## Contributing

Mastodon is **free, open-source software** licensed under **AGPLv3**. We welcome contributions and help from anyone who wants to improve the project.

You should read the overall [CONTRIBUTING](https://github.com/mastodon/.github/blob/main/CONTRIBUTING.md) guide, which covers our development processes.

You should also read and understand the [CODE OF CONDUCT](https://github.com/mastodon/.github/blob/main/CODE_OF_CONDUCT.md) that enables us to maintain a welcoming and inclusive community. Collaboration begins with mutual respect and understanding.

You can learn about setting up a development environment in the [DEVELOPMENT](docs/DEVELOPMENT.md) documentation.

If you would like to help with translations 🌐 you can do so on [Crowdin](https://crowdin.com/project/mastodon).

## LICENSE

Copyright (c) 2016-2026 Eugen Rochko (+ [`mastodon authors`](AUTHORS.md))

Licensed under GNU Affero General Public License as stated in the [LICENSE](LICENSE):

```text
Copyright (c) 2016-2026 Eugen Rochko & other Mastodon contributors

This program is free software: you can redistribute it and/or modify it under
the terms of the GNU Affero General Public License as published by the Free
Software Foundation, either version 3 of the License, or (at your option) any
later version.

This program is distributed in the hope that it will be useful, but WITHOUT
ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS
FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more
details.

You should have received a copy of the GNU Affero General Public License along
with this program. If not, see https://www.gnu.org/licenses/
```
