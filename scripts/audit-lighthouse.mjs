import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawn, spawnSync } from "node:child_process";

const root = process.cwd();
const outIndex = join(root, "out", "index.html");
const lhciDir = join(root, ".lighthouseci");
const reportsDir = join(root, "reports", "lighthouse");
const rawDir = join(reportsDir, "raw");
const includeStarterKits = process.argv.includes("--include-starter-kits") || process.env.LH_INCLUDE_STARTER_KITS === "1";

if (!existsSync(outIndex)) {
  console.log("Artefato out/index.html não encontrado. Executando build:static...");
  const build = spawnSync("npm", ["run", "build:static"], { stdio: "inherit", shell: true });
  if (build.status !== 0) process.exit(build.status ?? 1);
}

const chromePaths = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

const foundChrome = chromePaths.find((p) => existsSync(p));
const env = {
  ...process.env,
  ...(foundChrome ? { CHROME_PATH: foundChrome } : {}),
};

const chromeFlags = "--no-sandbox --headless=new --disable-gpu";
const onlyCategories = ["performance", "accessibility", "best-practices", "seo"];

mkdirSync(reportsDir, { recursive: true });
mkdirSync(rawDir, { recursive: true });

function median(values) {
  const valid = values.filter((v) => typeof v === "number" && Number.isFinite(v)).sort((a, b) => a - b);
  if (!valid.length) return null;
  const mid = Math.floor(valid.length / 2);
  return valid.length % 2 === 0 ? (valid[mid - 1] + valid[mid]) / 2 : valid[mid];
}

function formatMs(ms) {
  return ms == null ? "N/A" : `${Math.round(ms)} ms`;
}

function formatLcp(ms) {
  return ms == null ? "N/A" : `${(ms / 1000).toFixed(2)} s`;
}

function formatKib(bytes) {
  return bytes == null ? "N/A" : `${(bytes / 1024).toFixed(1)} KiB`;
}

function parseLhrFile(filePath) {
  const lhr = JSON.parse(readFileSync(filePath, "utf8"));
  const cats = lhr.categories ?? {};
  const audits = lhr.audits ?? {};
  const resources = audits["resource-summary"]?.details?.items ?? [];
  const scriptRes = resources.find((item) => item.resourceType === "script") ?? {};
  const cssRes = resources.find((item) => item.resourceType === "stylesheet") ?? {};
  const totalRes = resources.find((item) => item.resourceType === "total") ?? {};

  return {
    lighthouseVersion: lhr.lighthouseVersion ?? "unknown",
    userAgent: lhr.environment?.hostUserAgent ?? "",
    scores: {
      performance: Math.round((cats.performance?.score ?? 0) * 100),
      accessibility: Math.round((cats.accessibility?.score ?? 0) * 100),
      bestPractices: Math.round((cats["best-practices"]?.score ?? 0) * 100),
      seo: Math.round((cats.seo?.score ?? 0) * 100),
    },
    metrics: {
      lcpMs: audits["largest-contentful-paint"]?.numericValue ?? null,
      cls: audits["cumulative-layout-shift"]?.numericValue ?? null,
      fcpMs: audits["first-contentful-paint"]?.numericValue ?? null,
      tbtMs: audits["total-blocking-time"]?.numericValue ?? null,
      speedIndexMs: audits["speed-index"]?.numericValue ?? null,
      maxPotentialFidMs: audits["max-potential-fid"]?.numericValue ?? null,
    },
    transfer: {
      jsBytes: scriptRes.transferSize ?? 0,
      jsResourceBytes: scriptRes.size ?? 0,
      cssBytes: cssRes.transferSize ?? 0,
      cssResourceBytes: cssRes.size ?? 0,
      totalBytes: totalRes.transferSize ?? 0,
    },
  };
}

function summarizeRuns(meta, files) {
  const runs = files.map(parseLhrFile);
  return {
    ...meta,
    runsCount: runs.length,
    lighthouseVersion: runs[0]?.lighthouseVersion ?? "unknown",
    userAgent: runs[0]?.userAgent ?? "",
    scores: {
      performance: Math.round(median(runs.map((r) => r.scores.performance)) ?? 0),
      accessibility: Math.round(median(runs.map((r) => r.scores.accessibility)) ?? 0),
      bestPractices: Math.round(median(runs.map((r) => r.scores.bestPractices)) ?? 0),
      seo: Math.round(median(runs.map((r) => r.scores.seo)) ?? 0),
    },
    metrics: {
      lcpMs: median(runs.map((r) => r.metrics.lcpMs)),
      cls: median(runs.map((r) => r.metrics.cls)),
      fcpMs: median(runs.map((r) => r.metrics.fcpMs)),
      tbtMs: median(runs.map((r) => r.metrics.tbtMs)),
      speedIndexMs: median(runs.map((r) => r.metrics.speedIndexMs)),
      maxPotentialFidMs: median(runs.map((r) => r.metrics.maxPotentialFidMs)),
      inpNote: "INP de campo não é medido em carregamento frio do Lighthouse; Max Potential FID e TBT registrados como proxies laboratoriais.",
    },
    transfer: {
      jsTransferBytes: median(runs.map((r) => r.transfer.jsBytes)),
      jsResourceBytes: median(runs.map((r) => r.transfer.jsResourceBytes)),
      cssTransferBytes: median(runs.map((r) => r.transfer.cssBytes)),
      cssResourceBytes: median(runs.map((r) => r.transfer.cssResourceBytes)),
      totalTransferBytes: median(runs.map((r) => r.transfer.totalBytes)),
    },
    runs,
  };
}

function runLhciCollect({ id, configObj }) {
  rmSync(lhciDir, { recursive: true, force: true });
  mkdirSync(lhciDir, { recursive: true });
  const tempConfigPath = join(reportsDir, `.tmp-${id}.json`);
  writeFileSync(tempConfigPath, JSON.stringify(configObj, null, 2));

  console.log(`\n[Lighthouse] Coletando ${id}...`);
  const result = spawnSync("lhci", ["autorun", `--config=${tempConfigPath}`], {
    stdio: "inherit",
    shell: true,
    env,
  });
  rmSync(tempConfigPath, { force: true });

  const targetRawDir = join(rawDir, id);
  rmSync(targetRawDir, { recursive: true, force: true });
  mkdirSync(targetRawDir, { recursive: true });

  const lhrFiles = existsSync(lhciDir)
    ? readdirSync(lhciDir).filter((f) => f.startsWith("lhr-") && f.endsWith(".json")).sort()
    : [];

  if (!lhrFiles.length || result.status !== 0) {
    throw new Error(`Lighthouse falhou ou não gerou LHRs para ${id} (status=${result.status})`);
  }

  const copiedFiles = lhrFiles.map((file) => {
    const src = join(lhciDir, file);
    const dst = join(targetRawDir, file);
    copyFileSync(src, dst);
    return dst;
  });

  return copiedFiles;
}

async function waitForServer(url, attempts = 60) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // servidor inicializando
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Servidor ${url} não respondeu a tempo`);
}

function killProcessTree(pid) {
  if (!pid) return;
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore" });
  } else {
    try {
      process.kill(-pid, "SIGKILL");
    } catch {
      // ignora
    }
  }
}

const results = [];

// 1. Homepage (/) — Produção Static Export (3 runs Desktop + 3 runs Mobile)
const prodDesktopFiles = runLhciCollect({
  id: "prod-home-desktop",
  configObj: {
    ci: {
      collect: {
        staticDistDir: "./out",
        url: ["http://localhost/index.html"],
        numberOfRuns: 3,
        settings: { preset: "desktop", onlyCategories, chromeFlags },
      },
      assert: {
        assertions: {
          "categories:performance": ["warn", { minScore: 0.9 }],
          "categories:accessibility": ["warn", { minScore: 0.95 }],
          "categories:best-practices": ["warn", { minScore: 0.95 }],
          "categories:seo": ["warn", { minScore: 0.95 }],
        },
      },
      upload: { target: "filesystem", outputDir: "./.lighthouseci" },
    },
  },
});
results.push(summarizeRuns({
  route: "/",
  label: "Homepage (/)",
  device: "desktop",
  environment: "production (Static Export out/)",
}, prodDesktopFiles));

const prodMobileFiles = runLhciCollect({
  id: "prod-home-mobile",
  configObj: {
    ci: {
      collect: {
        staticDistDir: "./out",
        url: ["http://localhost/index.html"],
        numberOfRuns: 3,
        settings: { onlyCategories, chromeFlags },
      },
      upload: { target: "filesystem", outputDir: "./.lighthouseci" },
    },
  },
});
results.push(summarizeRuns({
  route: "/",
  label: "Homepage (/)",
  device: "mobile",
  environment: "production (Static Export out/)",
}, prodMobileFiles));

// 2. Starter Kits (opcional via --include-starter-kits) — next dev (ADR-W8-002 retorna 404 em produção)
if (includeStarterKits) {
  const devPort = 3105;
  const nextBin = join(root, "node_modules", "next", "dist", "bin", "next");
  console.log(`\n[Lighthouse] Iniciando next dev na porta ${devPort} para auditar os 5 Starter Kits (rotas dev-only)...`);
  const devServer = spawn(process.execPath, [nextBin, "dev", "--port", String(devPort)], {
    stdio: "ignore",
    detached: process.platform !== "win32",
  });

  try {
    await waitForServer(`http://127.0.0.1:${devPort}/starter-kits/landing`);
    const starterRoutes = [
      { slug: "institutional", label: "Starter Kit Institucional" },
      { slug: "landing", label: "Starter Kit Landing Page" },
      { slug: "clinic", label: "Starter Kit Clínica" },
      { slug: "professional", label: "Starter Kit Profissional" },
      { slug: "local-business", label: "Starter Kit Negócio Local" },
    ];

    for (const item of starterRoutes) {
      const routePath = `/starter-kits/${item.slug}`;
      const targetUrl = `http://127.0.0.1:${devPort}${routePath}`;
      for (const device of ["desktop", "mobile"]) {
        const collectId = `dev-${item.slug}-${device}`;
        const settings = device === "desktop"
          ? { preset: "desktop", onlyCategories, chromeFlags }
          : { onlyCategories, chromeFlags };
        const files = runLhciCollect({
          id: collectId,
          configObj: {
            ci: {
              collect: {
                url: [targetUrl],
                numberOfRuns: 2,
                settings,
              },
              upload: { target: "filesystem", outputDir: "./.lighthouseci" },
            },
          },
        });
        results.push(summarizeRuns({
          route: routePath,
          label: item.label,
          device,
          environment: "development (next dev; produção retorna HTTP 404 por ADR-W8-002)",
        }, files));
      }
    }
  } finally {
    killProcessTree(devServer.pid);
  }
}

const summaryPayload = {
  generatedAt: new Date().toISOString(),
  chromePath: foundChrome ?? "auto",
  lighthouseVersion: results[0]?.lighthouseVersion ?? "unknown",
  includeStarterKits,
  notes: [
    "Homepage (/) medida em build de produção Static Export (out/), 3 execuções por dispositivo (mediana).",
    "Starter Kits medidos em next dev (2 execuções por dispositivo) porque retornam HTTP 404 intencional em produção (ADR-W8-002).",
    "INP de campo não é mensurado em carregamento frio de laboratório; TBT e Max Potential FID são proxies laboratoriais.",
    "JS transferido por rota reflete o payload real da página, distinto do orçamento total compilado em .next/static/chunks.",
  ],
  results,
};

writeFileSync(join(reportsDir, "summary.json"), JSON.stringify(summaryPayload, null, 2));

const mdLines = [
  "# Relatório Baseline Lighthouse — Sprint T2",
  "",
  `- **Gerado em:** ${summaryPayload.generatedAt}`,
  `- **Navegador:** \`${summaryPayload.chromePath}\``,
  `- **Lighthouse:** \`${summaryPayload.lighthouseVersion}\``,
  "",
  "> **Nota metodológica:** A Homepage (`/`) foi auditada em **build de produção (`out/`, Static Export)** com 3 execuções por perfil (mediana). Os 5 Starter Kits retornam `HTTP 404` intencional em produção (`ADR-W8-002`), portanto foram auditados em `next dev` (2 execuções por perfil) apenas como referência de composição. **INP** de campo exige interação real de usuários; `TBT` e `Max Potential FID` são proxies laboratoriais.",
  "",
  "| Rota | Ambiente | Dispositivo | Execuções | Perf | A11y | Best | SEO | LCP | CLS | FCP | TBT | Speed Index | Max Pot. FID | JS Transf. | CSS Transf. |",
  "|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
];

for (const row of results) {
  mdLines.push(
    `| \`${row.route}\` | ${row.environment.startsWith("production") ? "Produção (`out/`)" : "Dev (`next dev`)"} | ${row.device} | ${row.runsCount} | ${row.scores.performance} | ${row.scores.accessibility} | ${row.scores.bestPractices} | ${row.scores.seo} | ${formatLcp(row.metrics.lcpMs)} | ${row.metrics.cls?.toFixed(3) ?? "N/A"} | ${formatMs(row.metrics.fcpMs)} | ${formatMs(row.metrics.tbtMs)} | ${formatMs(row.metrics.speedIndexMs)} | ${formatMs(row.metrics.maxPotentialFidMs)} | ${formatKib(row.transfer.jsTransferBytes)} | ${formatKib(row.transfer.cssTransferBytes)} |`
  );
}

writeFileSync(join(reportsDir, "BASELINE_REPORT.md"), `${mdLines.join("\n")}\n`);

console.log("\n=== Resumo Lighthouse (Mediana) ===");
for (const row of results) {
  console.log(`${row.route} [${row.device} | ${row.environment.startsWith("production") ? "PROD" : "DEV"}]: Perf=${row.scores.performance} A11y=${row.scores.accessibility} BP=${row.scores.bestPractices} SEO=${row.scores.seo} | LCP=${formatLcp(row.metrics.lcpMs)} CLS=${row.metrics.cls?.toFixed(3)} TBT=${formatMs(row.metrics.tbtMs)} JS=${formatKib(row.transfer.jsTransferBytes)} CSS=${formatKib(row.transfer.cssTransferBytes)}`);
}
