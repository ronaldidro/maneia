<p align="center">
  <a href="http://nestjs.com/" target="blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
  </a>
</p>
<p align="center">
  Backend API built with <a href="https://nestjs.com/" target="_blank">NestJS</a>, TypeORM, PostgreSQL and BullMQ.
</p>
<p align="center">
  <a href="https://deepwiki.com/ronaldidro/maneia"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
</p>

## Environment Variables

Create a `.env` file in the root directory and configure the following services:

### Google Cloud

- [Get your Client ID and Secret](https://github.com/ivanvermeyen/laravel-google-drive-demo/blob/master/README/1-getting-your-dlient-id-and-secret.md) and save them to `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
- [Get your Refresh Token](https://github.com/ivanvermeyen/laravel-google-drive-demo/blob/master/README/2-getting-your-refresh-token.md) with the `gmail.send` and `drive.file` scopes, then save it to `GOOGLE_REFRESH_TOKEN`.
- Set `MAIL_SENDER` to your sender email address.
- Set `PAYMENTS_FOLDER_ID` to the target Google Drive folder ID.
- Generate a Gemini API key in Google Cloud and set `GEMINI_API_KEY` and `GEMINI_MODEL`.

### PostgreSQL

Set `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASS`, and `DATABASE_NAME`.

### Redis

Set `QUEUE_HOST`, `QUEUE_PORT`, `QUEUE_USER`, and `QUEUE_PASS`.

### Discord

Generate a Webhook URL and set `NOTIFIER_DISCORD_WEBHOOK` to receive error notifications.

### NestJS Observer

[Create an application](https://www.observe.nestjs.com/documentation/applications#creating-an-application), [generate API keys](https://www.observe.nestjs.com/documentation/applications#api-keys), and set `OBSERVE_APP_KEY`, `OBSERVE_APP_SECRET`, and `OBSERVE_SERVICE_ID`.

## Project setup

```bash
# install dependencies
$ npm install

# create db
$ npm run db:create

# run migrations
$ npm run migrate

# run seeds
$ npm run seed:run
```

## Database management

### TypeORM migrations

```bash
# generate from entities
$ npm run make:migration src/db/migrations/<name>

# run
$ npm run migrate

# status
$ npm run migrate:status

# rollback
$ npm run migrate:rollback

```

### TypeORM seeds

```bash
# create
$ npm run seed:create src/db/seeds/<name>

# run
$ npm run seed:run
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## API Documentation

Once the application is running, Swagger UI is available at:

```text
http://localhost:<PORT>/api
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

Set `RENDER_SERVICE_ID` in your `.env` file, then deploy using the Render CLI:

```bash
# install render cli
curl -fsSL https://raw.githubusercontent.com/render-oss/cli/refs/heads/main/bin/install.sh | sh

# login
$ render login

# deploy
$ npm run deploy
```

## Author

- [ronaldidro](https://ronaldidro.github.io/developerFolio)

## License

This project is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
