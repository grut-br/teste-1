/**
 * Origens externas explicitamente autorizadas para a Content Security Policy (CSP).
 *
 * Como projetos derivados devem liberar novas origens sem enfraquecer a política:
 * - Formulários externos e canais de contato: adicionar o domínio em `formAction` (ex.: "https://formspree.io").
 * - Analytics futuro autorizado (GA4, Plausible, GTM, etc.): adicionar apenas os domínios exatos em `scriptSrc`, `connectSrc` e, se usar beacon de imagem, em `imgSrc`.
 * - Vídeos e embeds externos (YouTube, Vimeo, Google Maps): adicionar o domínio de embed em `frameSrc` (ex.: "https://www.youtube-nocookie.com", "https://player.vimeo.com") e, se aplicável, em `mediaSrc`.
 * - Fontes/estilos externos: adicionar apenas as origens necessárias em `styleSrc` e `fontSrc`.
 *
 * Nunca adicionar wildcards (`*`), `http:` inseguro ou `'unsafe-eval'` em produção.
 * Ao alterar origens aqui, mantenha `public/.htaccess` sincronizado para o perfil Static Export.
 */
export const securityCspOrigins = {
  formAction: ["https://wa.me"] as readonly string[],
  scriptSrc: [] as readonly string[],
  connectSrc: [] as readonly string[],
  frameSrc: [] as readonly string[],
  mediaSrc: [] as readonly string[],
  imgSrc: [] as readonly string[],
  styleSrc: [] as readonly string[],
  fontSrc: [] as readonly string[],
} as const;

function joinSources(...groups: Array<readonly string[] | string>): string {
  const unique = new Set<string>();
  for (const group of groups) {
    if (typeof group === "string") {
      if (group.trim()) unique.add(group.trim());
    } else {
      for (const item of group) {
        if (item.trim()) unique.add(item.trim());
      }
    }
  }
  return Array.from(unique).join(" ");
}

export function buildContentSecurityPolicy({ isDev = false }: { isDev?: boolean } = {}): string {
  const frameSrcValue = securityCspOrigins.frameSrc.length
    ? joinSources(securityCspOrigins.frameSrc)
    : "'none'";

  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    `form-action ${joinSources("'self'", securityCspOrigins.formAction)}`,
    `frame-src ${frameSrcValue}`,
    `media-src ${joinSources("'self'", securityCspOrigins.mediaSrc)}`,
    `img-src ${joinSources("'self'", "data:", "https:", securityCspOrigins.imgSrc)}`,
    `style-src ${joinSources("'self'", "'unsafe-inline'", securityCspOrigins.styleSrc)}`,
    `script-src ${joinSources("'self'", "'unsafe-inline'", isDev ? ["'unsafe-eval'"] : [], securityCspOrigins.scriptSrc)}`,
    `font-src ${joinSources("'self'", "data:", securityCspOrigins.fontSrc)}`,
    `connect-src ${joinSources("'self'", isDev ? ["ws:", "wss:"] : [], securityCspOrigins.connectSrc)}`,
  ];

  return directives.join("; ");
}

export const productionContentSecurityPolicy = buildContentSecurityPolicy({ isDev: false });

export const contentSecurityPolicy = buildContentSecurityPolicy({
  isDev: process.env.NODE_ENV !== "production",
});

export const runtimeSecurityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];
