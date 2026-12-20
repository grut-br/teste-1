# JSON-LD e Schema.org

Geradores disponíveis: `buildOrganizationJsonLd`, `buildLocalBusinessJsonLd`,
`buildServiceJsonLd`, `buildWebSiteJsonLd` e `buildBreadcrumbJsonLd`.

Escolha o tipo que representa a entidade real. MedicalBusiness e Physician
exigem conteúdo e credenciais reais; não usar apenas porque o cliente é uma
clínica. Ratings, preços, disponibilidade e resultados não são criados sem
fonte. `StructuredData` escapa `<` antes de inserir JSON-LD.
