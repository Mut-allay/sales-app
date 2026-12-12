# Sales App — Application Report

> **Version:** 0.2.1

A browser-based document generator for **invoices, quotations, and receipts** — with client contact management, document history, and PDF export. Built in React with real-time dual HTML/PDF rendering and full offline capability via localStorage persistence.

---

## At a Glance

| Metric          | Value                             |
| --------------- | --------------------------------- |
| Document Types  | 3 (Invoice, Quotation, Receipt)   |
| App Routes      | 5                                 |
| Architecture    | 100% Client-Side                  |
| Backend / API   | None                              |
| Offline Support | PWA (installable, service worker) |

---

## Tech Stack

### Core Framework

| Package                    | Version | Role                     |
| -------------------------- | ------- | ------------------------ |
| `react`                    | ^18.2.0 | UI rendering             |
| `react-dom`                | ^18.2.0 | DOM renderer             |
| `typescript`               | ^5.4.3  | Type safety              |
| `vite`                     | ^5.2.7  | Dev server & bundler     |
| `@vitejs/plugin-react-swc` | ^3.6.0  | Fast JSX transform (SWC) |

### PDF & Document

| Package               | Version | Role                           |
| --------------------- | ------- | ------------------------------ |
| `@react-pdf/renderer` | ^3.4.2  | PDF generation from React      |
| `file-saver`          | ^2.0.5  | Template `.template` file save |
| `date-fns`            | ^3.6.0  | Date formatting for doc fields |
| `react-datepicker`    | ^6.6.0  | Calendar date picker UI        |

### UI & Styling

| Package                   | Version | Role                            |
| ------------------------- | ------- | ------------------------------- |
| `sass`                    | ^1.72.0 | SCSS utility classes            |
| `react-router-dom`        | ^7.14.0 | Client-side routing             |
| `react-textarea-autosize` | ^8.5.3  | Auto-growing textareas          |
| `rc-slider`               | 10.5.0  | Logo width resize slider        |
| `@uidotdev/usehooks`      | ^2.4.1  | `useDebounce` for PDF re-render |

### Validation & Tooling

| Package    | Version | Role                              |
| ---------- | ------- | --------------------------------- |
| `zod`      | ^3.22.4 | Invoice schema validation & parse |
| `prettier` | ^3.2.5  | Code formatting (devDep)          |
| `gh-pages` | ^6.1.1  | GitHub Pages deploy (unused)      |

**Styling approach:** CSS utility classes serve double duty — applied as `className` strings in HTML mode and mapped to React-PDF `CSSProperties` objects via `compose()` in PDF mode. Any new class must be added to **both** `src/scss/` and `src/styles/styles.ts`.

---

## Architecture

The app uses a single shared document component (`InvoicePage`) for all three document types, controlled by a `documentType` prop and a `pdfMode` flag that switches between interactive HTML and static PDF rendering.

### Dual-Mode Rendering Pattern

Every component has two render paths controlled by `pdfMode?: boolean`:

| Component               | HTML mode             | PDF mode               |
| ----------------------- | --------------------- | ---------------------- |
| `Document`              | `<React.Fragment>`    | `@react-pdf` Document  |
| `Page`                  | `<div>`               | A4 PdfPage (595×842pt) |
| `View`                  | `<div>`               | PdfView + `compose()`  |
| `Text`                  | `<span class="span">` | PdfText + `compose()`  |
| `EditableInput`         | `<input type="text">` | PdfText (static)       |
| `EditableTextarea`      | `<textarea>`          | PdfText (static)       |
| `EditableSelect`        | `<select>`            | PdfText (static)       |
| `EditableCalendarInput` | react-datepicker      | PdfText (static)       |
| `EditableFileImage`     | upload UI + slider    | `@react-pdf` Image     |

### State & Persistence

All data lives in `localStorage` — no server required.

| Key             | Contents                            |
| --------------- | ----------------------------------- |
| `invoiceData`   | Active invoice document state       |
| `quotationData` | Active quotation document state     |
| `receiptData`   | Active receipt document state       |
| `contacts`      | Contacts & leads list (JSON array)  |
| `history`       | Saved document history (JSON array) |

### Routing

| Route        | Page             | DocumentType |
| ------------ | ---------------- | ------------ |
| `/`          | Invoice editor   | `invoice`    |
| `/quotation` | Quotation editor | `quotation`  |
| `/receipt`   | Receipt editor   | `receipt`    |
| `/contacts`  | Contacts & Leads | —            |
| `/history`   | Document History | —            |

---

## Features & Functionality

### Document Editor _(Invoice / Quotation / Receipt)_

- Company header with editable name, address, city, country, phone, email, and TPIN fields.
- Logo upload (local file or URL) with resize slider.
- Document title auto-switches (INVOICE / QUOTATION / RECEIPT).
- Client details: name, address, city, country.
- Document number, issue date, and due date (invoice only).
- Editable column headers for line item table.
- Line items: description, quantity, unit rate, computed amount.
- Add / remove rows dynamically.
- Sub Total and TOTAL with editable currency symbol.

### Payment Details _(Invoice & Quotation)_

- Editable "Payment Details" section label.
- Free-text payment notes textarea.
- Mobile Money Number row (bordered, editable).
- Bank Details table with four editable cells:
  - Account Name
  - Account Number
  - Branch Name and Number
  - Swift Code
- Terms & Conditions section (editable label + textarea).
- Payment Details block kept on one PDF page (`wrap={false}`).

### Download & Templates _(PDF Export)_

- One-click PDF download via react-pdf `PDFDownloadLink`.
- PDF uses Nunito font (loaded from Google Fonts CDN).
- 500ms debounce prevents re-rendering PDF on every keystroke.
- **Save Template** — exports current document as a `.template` file (JSON via file-saver).
- **Load Template** — imports `.json` or `.template` file, validated with Zod before applying.
- Supports base64-encoded logo images inside template files.
- Downloading a PDF auto-saves an entry to document history.

### Contacts & Leads

- Separate contact and lead types with badge labels.
- Fields: name, company, email, phone, address, notes.
- Filter view: All / Contacts / Leads.
- Inline edit and delete with confirmation.
- Persisted in localStorage under the `contacts` key.

### Document History

- All PDF downloads are recorded automatically.
- Stores: document type, title, client name, date, and full Invoice data snapshot.
- Filter by document type: All / Invoice / Quotation / Receipt.
- Re-download any historical document as PDF from the history list.
- Clear all history with a confirmation step.

### Responsive & Offline

- Mobile-responsive layout — adapts from desktop to mobile at the 600px breakpoint.
- Product line table wraps: description goes full-width, qty/rate/amount share a row.
- Download toolbar switches from fixed side panel to inline horizontal bar on mobile.
- PWA manifest configured — can be installed as a home screen app.
- Service worker registered for offline caching.
- All data persists in localStorage — works entirely offline.

---

## Data Model

The `Invoice` type (defined as a Zod schema in `src/data/types.ts`) is the single data model shared across all three document types and the PDF renderer.

### Invoice Schema Fields

| Field                                                                          | Description                                    |
| ------------------------------------------------------------------------------ | ---------------------------------------------- |
| `logo` / `logoWidth`                                                           | Company logo (base64/URL) and display width    |
| `title`                                                                        | Document title (INVOICE / QUOTATION / RECEIPT) |
| `companyName`                                                                  | Editable company name in header                |
| `companyAddress` / `companyAddress2`                                           | Street address and optional second line        |
| `companyCountry`                                                               | Country (free text)                            |
| `companyPhone` / `companyEmail` / `companyTpin`                                | Contact and tax registration details           |
| `billTo` / `clientName` / `clientAddress` / `clientAddress2` / `clientCountry` | Client billing details                         |
| `invoiceTitleLabel` / `invoiceTitle`                                           | Document number label and value                |
| `invoiceDateLabel` / `invoiceDate`                                             | Issue date label and value                     |
| `invoiceDueDateLabel` / `invoiceDueDate`                                       | Due date label and value (invoice only)        |
| `productLineDescription` / `Quantity` / `QuantityRate` / `QuantityAmount`      | Column header labels                           |
| `productLines[]`                                                               | Array of `{description, quantity, rate}`       |
| `subTotalLabel` / `totalLabel` / `currency`                                    | Totals row labels and currency symbol          |
| `notesLabel` / `notes`                                                         | Payment Details section label and body         |
| `mobileMoneyNumber`                                                            | Mobile payment number                          |
| `bankAccountName` / `bankAccountNumber` / `bankBranchName` / `bankSwiftCode`   | Bank details table cells                       |
| `termLabel` / `term`                                                           | Terms & Conditions label and body              |

### Document Type Differences

| Section            | Invoice      | Quotation      | Receipt        |
| ------------------ | ------------ | -------------- | -------------- |
| Due date field     | Shown        | Hidden         | Hidden         |
| Payment Details    | Shown        | Shown          | Hidden         |
| Bank Details table | Shown        | Shown          | Hidden         |
| Terms & Conditions | Shown        | Shown          | Hidden         |
| "Bill To" label    | Bill To:     | Prepared For:  | Received From: |
| Doc # label        | Invoice#     | Quotation#     | Receipt#       |
| Date label         | Invoice Date | Quotation Date | Receipt Date   |

### Other Types

- **Contact** — `id, type (contact | lead), name, company, email, phone, address, notes, createdAt`
- **HistoryEntry** — `id, documentType, title, clientName, date, data (full Invoice snapshot)`
- **ProductLine** — `description, quantity, rate` — amount computed at render time

---

## Project Structure

### Key Source Files

| File                             | Role                                    |
| -------------------------------- | --------------------------------------- |
| `src/App.tsx`                    | Router, localStorage load/save, history |
| `src/components/InvoicePage.tsx` | Core editor + PDF layout (610 lines)    |
| `src/components/DownloadPDF.tsx` | PDF link, template save/load            |
| `src/components/Nav.tsx`         | Top navigation bar                      |
| `src/pages/ContactsPage.tsx`     | Contact CRUD UI                         |
| `src/pages/HistoryPage.tsx`      | History list + re-download              |
| `src/data/types.ts`              | Zod schema, TypeScript types            |
| `src/data/initialData.ts`        | Default values for all doc types        |
| `src/styles/styles.ts`           | CSS class → CSSProperties map (PDF)     |
| `src/styles/compose.ts`          | Merges utility classes for PDF Views    |

### SCSS Partials

| File               | Role                                                 |
| ------------------ | ---------------------------------------------------- |
| `_variables.scss`  | Color tokens and palette                             |
| `_typography.scss` | Body font, inputs, button resets                     |
| `_layout.scss`     | Flex/width utilities, bank table, mobile breakpoints |
| `_spacing.scss`    | Margin and padding utility classes                   |
| `_text.scss`       | Text alignment and size utilities                    |
| `_color.scss`      | Background and text color utilities                  |
| `_icons.scss`      | Add / remove icon CSS                                |
| `_app.scss`        | Invoice wrapper, download toolbar, logo UI           |
| `_nav.scss`        | Top navigation styles                                |
| `_contacts.scss`   | Contacts page layout and cards                       |
| `_history.scss`    | History page layout and cards                        |

---

## Constraints & Notes

- **No tax calculation** — The totals section shows Sub Total = Total only. No tax rate field or VAT computation is implemented in the current UI, despite the original codebase referencing a `taxLabel` pattern.
- **Currency** — Defaults to `K` (Zambian Kwacha). The symbol is a free-text editable field, so any currency can be used. No automatic formatting or conversion is applied.
- **No authentication** — The app is entirely client-side with no user accounts, login, or data sync. All data is local to the browser and cleared if localStorage is wiped.
- **PDF font requires internet** — The Nunito font used in PDFs is loaded from the Google Fonts CDN at generation time. PDF downloads require an active internet connection for correct typography.

---

## Available Scripts

```bash
yarn dev        # start dev server (Vite)
yarn start      # alias for dev
yarn build      # tsc + vite build
yarn lint       # check formatting with Prettier
yarn lint:write # auto-fix formatting with Prettier
yarn preview    # preview production build
```
