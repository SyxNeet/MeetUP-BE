export interface DatabaseConfig {
  host: string;
  port: number;
  uri: string;
}

export interface RabbitMQConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  vhost: string;
  uri: string;
}

export const database_config = () => ({
  database: {
    host: process.env.DATABASE_HOST,
    port: parseInt(process.env.DATABASE_PORT, 10),
    uri: process.env.DATABASE_URI,
  },
});

export const rabbitmq_config = () => ({
  rabbitmq: {
    host: process.env.RABBITMQ_HOST,
    port: parseInt(process.env.RABBITMQ_PORT, 10),
    username: process.env.RABBITMQ_USERNAME,
    password: process.env.RABBITMQ_PASSWORD,
    vhost: process.env.RABBITMQ_VHOST || '/',
    uri: `amqp://${process.env.RABBITMQ_USERNAME}:${process.env.RABBITMQ_PASSWORD}@${process.env.RABBITMQ_HOST}:${process.env.RABBITMQ_PORT}${process.env.RABBITMQ_VHOST || '/'}`,
  },
});

export const firebase_config = {
  type: 'service_account',
  project_id: 'meetuptravel-57297',
  private_key_id: '09c0ab8858739eab4c8f71e64f0ea99370791ebe',
  private_key:
    '-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC9wvVJMnFScz/T\nk2oalLQjakBBYyjcD4NZAodhG8ojQ1govl2Uhzj8J0OnhXwzIWakna4Ho00K71xz\n5Myms+uX1aXZt+wwcrjpD0hT28c7+US/wcJy01c8XBV1cgbGUoOXqN3qxxHPTWcU\n+DyBScroYX7Oqv+ntVKzlYLcnMVp+VZEfkaaiMW5UZGCiWyW0FmbLTx9t9a+n6Ib\nCTo37jBejgD+fIbb+q4jCCqCLb7wVCpQRWo1xPLKulNGhV3WHU/jNMXcEWuC0Pct\njUCFWbpv4QC6h7HCrFb1bWIK/sh3vvPVnaBHryALIMQVMfsCaLyc0PCn/Wug0/pD\njW17AHXfAgMBAAECggEAA/ySDE51J1nI0qhArOad3YvwZfnwKaYLyOAZjwE3ScQI\nQ0bd5BkZKeGl9WGDs/afgkAryqOezTwtHDmHe83A2n5AZJFiyBEeRbXZUPsHiwDY\nIGfbhBpg3/br89KIRjyv4LeeqJLeaBVaCoySh4F7iU6ZtubMcINfMEBTsPsm10Hp\nOmE95TBPnpLD+X7gCjJEB+lvxbI9NDws51Qsq3Ny29vbqnZCagsu9kao9k7gvWwe\nvP/MvmETn0to7jc6xOfbawQqOzEstEzwz9O18j7ifBILGdzCNwrUlN7jaVe9d9xG\nPQRVbpvIwh4kR7UKvXimLDnYFyYAjdckcxnrkP/LuQKBgQD8UblJoEf+5NxXkmnL\naQbDrJWUzdLcWZ8hj7oVXd7V/DpaX5BRsX/CsUNWJcPW5Z/mdh0KWiZujA+2ZVg6\nqpFGHZAM8un8p0nhQdA5jMrlrbdKlno4HtQl9kHYD4WPZ3qcR5MCyV+eN0vUYyVA\nmy7oXGN/WVUt/cUHq9V3V1RENwKBgQDAh5188almcddj+PPN+cMZA2xMVn0267vG\nFSoktFr4drVK5VfyywwCUmKkpNVt468fO2Thuv1/X1qWoKCi2b5dtrjpf0BOMyM3\n3bI5JnP7mJIM7XH1QtctPZ5U6s3jk8UlFORiYI1K/sUmotYSyAZsLtKYA429D9rs\n2Gq0rLNXmQKBgFeecX9Vv2qOQs3ONBrEv+qXNeJUjxKhtJbM+EuPK2CXlBPp943G\n25zaPY3e02D+oEZBYdhEcfAVhydJjhfhP01f2rQEbqij1w338rzpXVPgvTOTiaGP\nYxBDsZ271h90SamXWT+wehnRDe4U98y1ltZtrsd8WA3+f7soOpqUotiFAoGBAJ65\nr37ohO4ugJKtFeMEPHIMvmYZD9YNdpsRq9Li1fTteP0sItvJxjbL0QNH2aVlBmVL\nRBpNXNx7smVoO8bGmQkNsVjfThaqViiin2I6b3hHCnGZ+E9pMZjcqgH8Ko2qr+eo\nV7k7PIFNlSALM038lj7uQzSMCXiK78Q/j4kwsBJRAoGAcQjKk8EwGSdQjnwjDAtH\nOFOZxJedKF1EhYWhB7PZYN9HQESoXLiiFyHfBJkdE9d2d+rx6k6bEJ4X28SZVe3U\nrQ0W2pUClcO6lHZ8igIPKAyH+/ChF6lwOy691iMnIuSkkzGXR7VO0iYnMkTeFtjQ\neCddkuEdMGs2zUuHma/q6DY=\n-----END PRIVATE KEY-----\n',
  client_email:
    'firebase-adminsdk-h8mc6@meetuptravel-57297.iam.gserviceaccount.com',
  client_id: '113440667386586073415',
  auth_uri: 'https://accounts.google.com/o/oauth2/auth',
  token_uri: 'https://oauth2.googleapis.com/token',
  auth_provider_x509_cert_url: 'https://www.googleapis.com/oauth2/v1/certs',
  client_x509_cert_url:
    'https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-h8mc6%40meetuptravel-57297.iam.gserviceaccount.com',
  universe_domain: 'googleapis.com',
};
