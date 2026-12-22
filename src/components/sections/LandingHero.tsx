import { Container } from "@/components/ui/Container";
import { LeadCaptureForm } from "@/features/landing/LeadCaptureForm";

type LandingHeroProps = {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  meta: string[];
  formTitle: string;
  formDescription: string;
  profileOptions: string[];
};

export function LandingHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  meta,
  formTitle,
  formDescription,
  profileOptions,
}: LandingHeroProps) {
  return (
    <section className="lp-hero" id="topo" aria-labelledby="hero-title">
      <Container>
        <div className="lp-hero__grid">
          <div className="lp-hero__copy">
            <span className="lp-eyebrow">{eyebrow}</span>
            <h1 id="hero-title" className="lp-hero__title">
              {title} <span className="lp-hero__highlight">{highlight}</span>
            </h1>
            <p className="lp-hero__subtitle">{subtitle}</p>

            <ul className="lp-hero__meta" aria-label="Destaques do encontro">
              {meta.map((item) => (
                <li key={item}>
                  <span aria-hidden="true" className="lp-hero__check">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="lp-hero__graphic" aria-hidden="true">
              <svg
                viewBox="0 0 560 176"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="lp-hero__svg"
              >
                <rect
                  x="1"
                  y="1"
                  width="558"
                  height="174"
                  rx="14"
                  fill="#0f1d31"
                  stroke="#2b4265"
                  strokeWidth="2"
                />
                <circle cx="32" cy="28" r="5" fill="#e5ff65" />
                <circle cx="50" cy="28" r="5" fill="#92a8ff" />
                <circle cx="68" cy="28" r="5" fill="#2b4265" />
                <text
                  x="92"
                  y="32"
                  fill="#a9b6cc"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  ROTA ENCAIXE · MAPA 4 FASES
                </text>
                <line x1="1" y1="48" x2="559" y2="48" stroke="#2b4265" />
                <rect
                  x="24"
                  y="70"
                  width="112"
                  height="80"
                  rx="8"
                  fill="#172942"
                  stroke="#2b4265"
                />
                <text x="40" y="96" fill="#e5ff65" fontSize="11" fontFamily="monospace">
                  01
                </text>
                <text x="40" y="118" fill="#e8efff" fontSize="13" fontWeight="700">
                  Recorte
                </text>
                <text x="40" y="136" fill="#a9b6cc" fontSize="11">
                  Dor única
                </text>
                <path d="M136 110H156" stroke="#92a8ff" strokeWidth="2" />
                <rect
                  x="156"
                  y="70"
                  width="112"
                  height="80"
                  rx="8"
                  fill="#172942"
                  stroke="#2b4265"
                />
                <text x="172" y="96" fill="#e5ff65" fontSize="11" fontFamily="monospace">
                  02
                </text>
                <text x="172" y="118" fill="#e8efff" fontSize="13" fontWeight="700">
                  Oferta
                </text>
                <text x="172" y="136" fill="#a9b6cc" fontSize="11">
                  Escopo curto
                </text>
                <path d="M268 110H288" stroke="#92a8ff" strokeWidth="2" />
                <rect
                  x="288"
                  y="70"
                  width="112"
                  height="80"
                  rx="8"
                  fill="#172942"
                  stroke="#2b4265"
                />
                <text x="304" y="96" fill="#e5ff65" fontSize="11" fontFamily="monospace">
                  03
                </text>
                <text x="304" y="118" fill="#e8efff" fontSize="13" fontWeight="700">
                  Página
                </text>
                <text x="304" y="136" fill="#a9b6cc" fontSize="11">
                  Foco no CTA
                </text>
                <path d="M400 110H420" stroke="#e5ff65" strokeWidth="2" />
                <rect
                  x="420"
                  y="70"
                  width="116"
                  height="80"
                  rx="8"
                  fill="#e5ff65"
                />
                <text x="436" y="96" fill="#08111d" fontSize="11" fontFamily="monospace" fontWeight="700">
                  04
                </text>
                <text x="436" y="118" fill="#08111d" fontSize="13" fontWeight="700">
                  Validação
                </text>
                <text x="436" y="136" fill="#172942" fontSize="11">
                  Sinais reais
                </text>
              </svg>
            </div>
          </div>

          <div className="lp-hero__form-wrap">
            <LeadCaptureForm
              id="inscricao"
              title={formTitle}
              description={formDescription}
              profileOptions={profileOptions}
              submitLabel="Reservar meu lugar (demo)"
              variant="hero"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
