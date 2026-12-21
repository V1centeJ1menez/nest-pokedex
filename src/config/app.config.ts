import { registerAs } from '@nestjs/config';

export const appConfig = registerAs('app', () => ({
  port: Number(process.env.PORT) || 3000,
  mongodb: process.env.MONGODB!,
  defaultLimit: Number(process.env.DEFAULT_LIMIT) || 7,
}));