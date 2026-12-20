import { siteConfig } from "@/config/site";
import { TrackedLink } from "@/features/conversion/TrackedLink";

export function ContactLinks() {
  return <div className="contact-links">
    {siteConfig.contact.phone ? <TrackedLink href={`tel:${siteConfig.contact.phone}`} event="contact_phone_click">{siteConfig.contact.phone}</TrackedLink> : null}
    {siteConfig.contact.email ? <TrackedLink href={`mailto:${siteConfig.contact.email}`} event="contact_email_click">{siteConfig.contact.email}</TrackedLink> : null}
  </div>;
}
