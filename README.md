# Blog

A small blog built with [Golara](https://github.com/samehelhawary/golara-framework),
a Go web framework modelled on Laravel, on its **React starter kit**. Writers
sign up, verify their email, and write posts. A post is saved at once and
published a moment later by a queued job, while React renders every page
from Go.

![The blog running: register, write a post, the worker publishes it](.github/assets/preview.gif)

**Watch it being built.** Every character was typed live in VS Code, from
an empty folder to the running app:

- [The whole build](https://github.com/samehelhawary/golara-demo-blog/releases/download/video/blog.mp4) (27 min, MP4). Waits for installs are trimmed.
- [A 90-second cut](https://github.com/samehelhawary/golara-demo-blog/releases/download/video/blog-build-and-run.mp4): the build at 60× speed, then the app running.

Built with **golara v1.6.1** (see `go.mod`). You need Go 1.27 or later and Node.js 22 or later.

## What it shows

| Feature | Where |
|---|---|
| A Strata model and a typed query: the latest posts with their author | `app/models/post.go`, `app/http/controllers/post_controller.go` |
| Validation with a form request (title and body rules, inline errors) | `app/http/requests/post_request.go`, `resources/js/Pages/Posts/Create.jsx` |
| Golara Bridge: React pages that Go controllers render with `bridge.Render` | `resources/js/Pages/Posts/*.jsx` |
| A queued job that publishes the post a moment later | `app/jobs/publish_post.go` |
| Registration with email verification, from the starter kit | `routes/auth.go`, `resources/js/Pages/Auth` |
| A migration, a factory and a seeder with three writers | `database/` |
| Feature tests that fake the job bus and assert the job was dispatched | `tests/feature/post_test.go` |

## Run it

```sh
cp .env.example .env
go run ./cmd/app key:generate
npm install && npm run build
go run ./cmd/app migrate --seed   # three writers and their posts
go run ./cmd/app serve            # http://localhost:8000
go run ./cmd/app queue:work       # in a second terminal: publishes new posts
go test ./...
```

Sign in as `maya@example.com` with the password `password`, or register.
Mail goes to the log, so the verification link appears in the server's
output.

---

The rest of this README is the starter kit's own.

## Getting started

```sh
go run ./cmd/app migrate        # create the SQLite database tables
golara serve ./cmd/app --watch  # serve on http://localhost:8000, rebuilding on changes
go test ./...                   # run the tests
```

`go run ./cmd/app <command>` runs a console command (`list` shows them all);
`go run ./cmd/app` alone serves HTTP.

### With Docker

```sh
golara dock:install             # compose.yaml with PostgreSQL, Redis and Mailpit
golara dock up -d               # serve on http://localhost:8000, rebuilding on changes
golara dock app migrate         # console commands run in the container
golara dock test
```

## Layout

| Path | What |
|---|---|
| `cmd/app` | the binary: serves HTTP or runs console commands |
| `bootstrap` | `App()` configures the application; `providers.go` lists the service providers |
| `app/http/controllers` | HTTP controllers |
| `app/models` | Strata models (`golara gen models app/models` after editing them) |
| `app/providers` | service providers |
| `config` | configuration that `.env` cannot express |
| `database/migrations`, `factories`, `seeders` | schema and test data |
| `resources/views` | Katana templates (`golara gen views` compiles them) |
| `routes` | web, API and console routes |
| `tests/feature`, `tests/unit` | tests |

Generate code with `golara make:*` (`golara make:model Post -mfc`,
`golara make:controller PostController --resource`, …).

## Authentication

Registration, login, password reset, email verification, password
confirmation and profile management live in `app/http/controllers/auth`,
`app/http/controllers/profile_controller.go`, `routes/auth.go` and
`resources/views/{auth,profile,layouts}`. They are yours to change.
In development, mail goes to the log (`MAIL_MAILER=log`).
