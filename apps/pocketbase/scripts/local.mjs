import { existsSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const binary = `${root}pocketbase`;
const envFile = `${root}.env.local`;
if (!existsSync(binary)) {
  console.error('PocketBase is missing. See README.md: Local PocketBase.');
  process.exit(1);
}
if (!existsSync(envFile)) {
  writeFileSync(envFile, [
    'PB_SUPERUSER_EMAIL=admin@psycenter.local',
    `PB_SUPERUSER_PASSWORD=${randomBytes(24).toString('hex')}`,
    `PB_ENCRYPTION_KEY=${randomBytes(16).toString('hex')}`,
    '',
  ].join('\n'), { mode: 0o600, flag: 'wx' });
  console.log('Created local admin credentials in apps/pocketbase/.env.local (excluded from Git).');
}
process.loadEnvFile(envFile);
for (const key of ['PB_SUPERUSER_EMAIL', 'PB_SUPERUSER_PASSWORD', 'PB_ENCRYPTION_KEY']) {
  if (!process.env[key]) throw new Error(`Missing ${key} in ${envFile}`);
}
const args = process.argv.slice(2);
const child = spawn(binary, [
  ...args,
  ...(args[0] === 'serve' ? ['--http=127.0.0.1:8090'] : []),
  '--encryptionEnv=PB_ENCRYPTION_KEY',
  '--dir=./pb_data', '--migrationsDir=./pb_migrations', '--hooksDir=./pb_hooks',
  '--hooksWatch=false', '--automigrate=false',
], { cwd: root, stdio: 'inherit', env: { ...process.env, NODE_ENV: 'local', PSYCENTER_LOCAL: '1' } });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
child.on('error', (error) => { console.error(error.message); process.exitCode = 1; });
child.on('exit', (code, signal) => { process.exitCode = code ?? (signal ? 1 : 0); });
