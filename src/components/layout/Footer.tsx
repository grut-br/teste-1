import { Container } from "@/components/ui/Container";
import { StyledLink } from "@/components/ui/StyledLink";

type FooterProps = {
  brand: string;
  description?: string;
  groups?: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
  contact?: { label: string; href: string };
  legal?: Array<{ label: string; href: string }>;
};

export function Footer({ brand, description, groups = [], contact, legal = [] }: FooterProps) {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__main">
          <div className="site-footer__identity">
            <StyledLink className="site-footer__brand" href="/">{brand}</StyledLink>
            {description ? <p>{description}</p> : null}
            {contact ? <StyledLink href={contact.href}>{contact.label}</StyledLink> : null}
          </div>
          {groups.map((group) => (
            <div className="site-footer__group" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => <li key={link.href}><StyledLink href={link.href}>{link.label}</StyledLink></li>)}
              </ul>
            </div>
          ))}
        </div>
        {legal.length ? <div className="site-footer__legal">{legal.map((link) => <StyledLink key={link.href} href={link.href}>{link.label}</StyledLink>)}</div> : null}
      </Container>
    </footer>
  );
}
