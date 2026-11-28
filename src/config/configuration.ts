export default () => ({
  port: process.env.PORT,
  secret: process.env.SECRET,
  encryption_key: process.env.ENCRYPTION_KEY,
  env: {
    name: process.env.NODE_ENV,
    is_dev: process.env.NODE_ENV === 'dev',
    is_prd: process.env.NODE_ENV === 'prd',
  },
  app: {
    name: process.env.APP_NAME,
  },
  client: {
    url: process.env.CLIENT_URL,
  },
  database: {
    host: process.env.DATABASE_HOST,
    port: process.env.DATABASE_PORT,
    user: process.env.DATABASE_USER,
    pass: process.env.DATABASE_PASS,
    name: process.env.DATABASE_NAME,
  },
  queue: {
    host: process.env.QUEUE_HOST,
    port: process.env.QUEUE_PORT,
    user: process.env.QUEUE_USER,
    pass: process.env.QUEUE_PASS,
  },
  google: {
    client_id: process.env.GOOGLE_CLIENT_ID,
    client_secret: process.env.GOOGLE_CLIENT_SECRET,
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
  },
  mailer: {
    sender: process.env.MAIL_SENDER,
  },
  drive: {
    payments_folder: process.env.PAYMENTS_FOLDER_ID,
  },
  board: {
    user: process.env.BOARD_USER,
    pass: process.env.BOARD_PASS,
  },
  gemini: {
    api_key: process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_MODEL,
  },
  observe: {
    app_key: process.env.OBSERVE_APP_KEY,
    app_secret: process.env.OBSERVE_APP_SECRET,
    service_id: process.env.OBSERVE_SERVICE_ID,
  },
  notifier: {
    discord_webhook: process.env.NOTIFIER_DISCORD_WEBHOOK,
  },
});
