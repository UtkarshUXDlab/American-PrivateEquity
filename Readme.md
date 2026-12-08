# American Private Equity Group

A frontend-only, mobile-first web application built with **React**, **Vite**, **Tailwind CSS**, **React Router**, and **Lucide React**.

## Local Development

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Functional Requirements (FR-01 to FR-15)

| FR ID | Description |
| :--- | :--- |
| **FR-01** | Renders all seven defined screens (`/`, `/about`, `/strategy`, `/contact`, `/inquiry`, `/privacy`, `/terms`) plus a fallback `*` Not Found page via React Router with SPA fallback support. |
| **FR-02** | Centralizes approved company copy and verified contact details in `src/content/companyContent.js`, keeping unverified fields `null` and excluding any unapproved claims or reference-site branding. |
| **FR-03** | Provides a mobile-first app shell with a top navy header, persistent 4-tab bottom navigation (`Home`, `About`, `Strategy`, `Contact`), and an accessible slide-over drawer for secondary routes (`Inquiry`, `Privacy`, `Terms`). |
| **FR-04** | Connects primary screens with working React Router links and contextual `Send an Inquiry` / `Contact Us` calls to action without full-page reloads. |
| **FR-05** | Implements the Inquiry form (`/inquiry`) with controlled React state for `Name`, `Email` (`type="email"`), and `Message` fields. |
| **FR-06** | Requires `Name`, `Email`, and `Message` on submit after trimming whitespace, retaining entered values when validation fails. |
| **FR-07** | Validates trimmed email addresses using a practical client-side format check and supports revalidation on blur and correction. |
| **FR-08** | Displays accessible field-level validation feedback (`aria-invalid`, `aria-describedby`, `role="alert"`, icon + border styling) and moves focus to the first invalid field on submit. |
| **FR-09** | Demonstrates a local submission lifecycle with a loading indicator, disabled submit control, and visibly distinct simulated success or failure outcomes with a retry option. |
| **FR-10** | Uses explicit non-delivery copy (`Demo submission completed locally. No inquiry was sent to the company.`) and never claims a simulated inquiry was sent or received. |
| **FR-11** | Renders a user-initiated `tel:` (`Call Now`) action on `/contact` using the verified company phone number, with selectable fallback text. |
| **FR-12** | Conditionally renders an email (`mailto:`) action on `/contact` only when an official email address is verified (`null` by default until verified). |
| **FR-13** | Renders a `Get Directions` external map link on `/contact` built from the encoded verified office address, keeping the address visible as text. |
| **FR-14** | Displays clear `Official Company Content Pending` placeholders on `/privacy` and `/terms` without fabricated legal clauses or third-party policy text. |
| **FR-15** | Ensures every visible button, link, tab, and form control has a defined semantic action and accessible label, with no dead or reference-site e-commerce controls. |
