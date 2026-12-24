<div align="center">
  <img src="public/brand/solvex-logo.svg" alt="Solvex" width="220" />

  <h1>Solvex</h1>
  <p><strong>Technology. Creativity. Evolution.</strong></p>
  <p>Independent Digital Solutions Company · Madrid, Spain</p>
</div>

---

## About Solvex

Solvex is an independent digital solutions company based in Madrid, Spain. We combine technology, creativity, and strategy to turn real business needs into digital products and experiences that are useful, considered, and ready to evolve.

We work with small and medium-sized businesses, local companies, entrepreneurs, and independent professionals. Our aim is to become a close, long-term technology partner: first understanding how a business works, then choosing and building the solution that fits.

### What we do

- **Web development:** landing pages, corporate websites, responsive experiences, and web integrations.
- **Custom systems:** web applications, management systems, dashboards, customer portals, and integrations or automations.
- **Digital care:** managed hosting, maintenance, technical support, monitoring, and ongoing improvements.

Marketing, content production, and digital products may be part of Solvex's longer-term vision. They are not presented here as currently available services.

### Our approach

We believe technology should adapt to people and businesses. We listen before defining a solution, build collaboratively, and stay involved after launch so the work can keep pace with the business.

**Discover. Design. Develop. Evolve.**

## This project

This repository contains Solvex's portfolio and lead-generation website. The experience is primarily in Spanish (Spain) and showcases the company's positioning, services, process, and published work.

The site features a custom 3D rendering of the official Solvex symbol, an animated hero, responsive layouts, and an interactive project explorer. Motion respects the visitor's reduced-motion preference. The 3D canvas renders on demand rather than running a permanent animation loop.

---

## Contact form and Solvex OS

The form sends leads to the dedicated OS endpoint; it does not send email. Configure `CRM_LEADS_URL` with the full HTTPS URL ending in `/api/site/leads`, and `CRM_LEADS_API_KEY` with the same secret as `SOLVEX_SITE_API_KEY` in the OS. Keep both server-side. Configure `CONTACT_PRIVACY_URL` only after the actual privacy policy has been reviewed and approved; the local legal pages remain pending. The form stays disabled until all three values are set.

Before activation, apply the OS site-leads migration in a test environment, deploy the OS endpoint, verify the policy and test submission, retry and failure handling. The OS migration requires the existing Prospecção ativa funnel and Novo stage. Do not use production for fictitious leads.
