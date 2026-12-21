import { z } from 'zod';

export const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  MONGODB: z.string().min(1, 'Falta la variable MONGODB en el .env'),
  DEFAULT_LIMIT: z.coerce.number().int().positive().default(10),
});

export type EnvVars = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): EnvVars {
  return envSchema.parse(config);
}