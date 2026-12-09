// config/environments.ts
export const environments = {
  qa:  { baseURL: 'https://www.saucedemo.com' },
  dev: { baseURL: 'https://www.saucedemo.com' },
} as const;

export type EnvName = keyof typeof environments;

export function getEnvironment() {
  const name = (process.env.TEST_EXECUTION_ENVIRONMENT || 'qa') as EnvName;

  if (!(name in environments)) {
    throw new Error(
      `Unknown TEST_EXECUTION_ENVIRONMENT "${name}". Use one of: ${Object.keys(environments).join(', ')}`
    );
  }

  return environments[name];
}