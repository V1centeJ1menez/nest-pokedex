import { registerAs } from '@nestjs/config';
import { envSchema } from './env.validation';

export const appConfig = registerAs('app', () => {
  const env = envSchema.parse(process.env);

  return {
    port: env.PORT,
    mongodb: env.MONGODB,
    defaultLimit: env.DEFAULT_LIMIT,
  };
});