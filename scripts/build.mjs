import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const profile = process.argv[2];

if (!['static', 'runtime'].includes(profile)) {
  console.error('Uso: node scripts/build.mjs <static|runtime>');
  process.exit(1);
}

const nextBin = fileURLToPath(new URL('../node_modules/next/dist/bin/next', import.meta.url));
const result = spawnSync(process.execPath, [nextBin, 'build'], {
  stdio: 'inherit',
  env: { ...process.env, BUILD_PROFILE: profile },
});

process.exit(result.status ?? 1);
