import { Container } from "@/components/ui/Container";
import type { SpecialistCredential } from "@/types/landing-page";

type SpecialistSectionProps = {
  eyebrow: string;
  name: string;
  role: string;
  bio: string[];
  principles: string[];
  credentials: SpecialistCredential[];
};

export function SpecialistSection({
  eyebrow,
  name,
  role,
  bio,
  principles,
  credentials,
}: SpecialistSectionProps) {
  return (
    <section
      id="especialista"
      className="lp-section lp-specialist"
      aria-labelledby="specialist-title"
    >
      <Container>
        <div className="lp-specialist__grid">
          <div className="lp-specialist__visual">
            <div className="lp-specialist__portrait" aria-hidden="true">
              <svg
                viewBox="0 0 360 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="lp-specialist__svg"
              >
                <rect width="360" height="400" rx="18" fill="#101d31" />
                <circle
                  cx="180"
                  cy="160"
                  r="98"
                  fill="#172942"
                  stroke="#2b4265"
                  strokeWidth="2"
                />
                <circle cx="180" cy="144" r="42" fill="#263b64" />
                <path
                  d="M112 246C124 206 150 192 180 192C210 192 236 206 248 246"
                  fill="#263b64"
                />
                <rect
                  x="28"
                  y="286"
                  width="304"
                  height="86"
                  rx="12"
                  fill="#08111d"
                  stroke="#2b4265"
                />
                <text
                  x="48"
                  y="316"
                  fill="#e5ff65"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  PERFIL DEMONSTRATIVO
                </text>
                <text
                  x="48"
                  y="344"
                  fill="#e8efff"
                  fontSize="18"
                  fontWeight="700"
                >
                  {name}
                </text>
                <text x="48" y="362" fill="#a9b6cc" fontSize="11">
                  Ilustração vetorial abstrata (sem foto pessoal)
                </text>
              </svg>
            </div>

            <div className="lp-specialist__stats">
              {credentials.map((cred) => (
                <div key={cred.label} className="lp-cred">
                  <strong>{cred.value}</strong>
                  <span>{cred.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lp-specialist__content">
            <span className="lp-eyebrow">{eyebrow}</span>
            <h2 id="specialist-title" className="lp-section__title">
              {name}
            </h2>
            <p className="lp-specialist__role">{role}</p>

            <div className="lp-specialist__bio">
              {bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="lp-specialist__principles" aria-label="Princípios de trabalho">
              {principles.map((item) => (
                <li key={item}>
                  <span aria-hidden="true" className="lp-hero__check">
                    →
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
