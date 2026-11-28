declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: string;
    PORT: string;
    SECRET: string;
    ENCRYPTION_KEY: string;
    APP_NAME: string;
    ADMIN_PASS: string;
    CLIENT_URL: string;
    DATABASE_HOST: string;
    DATABASE_PORT: string;
    DATABASE_USER: string;
    DATABASE_PASS: string;
    DATABASE_NAME: string;
    QUEUE_HOST: string;
    QUEUE_PORT: string;
    QUEUE_USER: string;
    QUEUE_PASS: string;
    MAIL_SENDER: string;
    PAYMENTS_FOLDER_ID: string;
    GOOGLE_CLIENT_ID: string;
    GOOGLE_CLIENT_SECRET: string;
    GOOGLE_REFRESH_TOKEN: string;
    BOARD_USER: string;
    BOARD_PASS: string;
    TZ: string;
    RENDER_SERVICE_ID: string;
    GEMINI_API_KEY: string;
    GEMINI_MODEL: string;
    OBSERVE_APP_KEY: string;
    OBSERVE_APP_SECRET: string;
    OBSERVE_SERVICE_ID: string;
    NOTIFIER_DISCORD_WEBHOOK: string;
  }
}
