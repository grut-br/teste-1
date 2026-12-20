import { spawn } from "node:child_process";

const commands = ["validate-performance", "validate-accessibility", "validate-security"];
for (const script of commands) {
  await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [`scripts/${script}.mjs`], { stdio: "inherit" });
    child.on("exit", (code) => code === 0 ? resolve() : reject(new Error(`${script} falhou`)));
  });
}
console.log("Auditoria W7 estrutural concluída; medições de navegador permanecem separadas.");
