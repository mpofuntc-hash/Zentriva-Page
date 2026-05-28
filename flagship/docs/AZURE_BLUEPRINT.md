# Azure Production Blueprint

Render can host the review build quickly. Azure remains the production target for enterprise scalability.

## Hosting

Preferred first production option:

- Azure App Service for the Node API and web app.
- Deployment slots for staging and production.
- Autoscale based on CPU and request count.

Scale-out option:

- AKS when background workers, workflow engines, or high-volume integration services are introduced.

## Database

Azure SQL option:

- Tables include `tenant_id`.
- Enable row-level security.
- Use elastic pools if tenant count grows.
- Use read replicas for analytics workloads.

Cosmos DB option:

- Partition key `/tenantId`.
- Use per-tenant containers only for high-compliance clients.

Render review builds use file-backed JSON state for speed. Production launch should move tenant state, customer records, orders, audit events, and billing records to Azure SQL or Cosmos DB before scaling beyond pilot clients.

## Authentication

Azure Active Directory B2C:

- Sign-up and sign-in user flows.
- Custom attributes: `tenant_id`, `plan_id`, `role`.
- App roles: Owner, Manager, Member, Council Lead, Analyst, Regional Admin, Automation Admin, SLA Manager.

The launch scaffold includes a signed-cookie login switch for near-term protection. Replace it with Azure AD B2C before enterprise onboarding, using custom claims for `tenant_id`, `plan_id`, and `role`.

## Storage

Azure Blob Storage:

- Tenant media under `tenant/{tenant_id}/`.
- Private containers with short-lived SAS upload URLs.
- Validate file type and size before issuing upload access.

## CI/CD

GitHub Actions should:

1. Install Node.
2. Run tests and linting.
3. Build the app.
4. Deploy to Azure App Service staging slot.
5. Run smoke tests against `/health`.
6. Swap staging to production after approval.

## Observability

- Application Insights for request traces and errors.
- Log Analytics workspace for audit events.
- Alerts for payment webhook failures, elevated 500 rates, and database throttling.
