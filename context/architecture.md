### Architecture

## Stack

| Layer                          | Tool                     | Purpose                                            |
| ------------------------------ | ------------------------ | -------------------------------------------------- |
| Framework                      | Next.js 16 (App Router)  | Full stack framework                               |
| Auth + DB + Storage + Realtime | Supabase (PostgreSQL)    | Authentication and Database                        |
| PDF Generation                 | @react-pdf/renderer      | Reports PDF rendering                              |
| Styling                        | Tailwind CSS + shadcn/ui | UI components and styling                          |
| Language                       | TypeScript strict        | Throughout                                         |
| Error Tracking                 | Sentry                   | Production error tracking and management           |
| ORM/ Database Toolkit          | Drizzle ORM              | Database queries, schema definitions, migrations   |
| Form Validation                | Zod                      | Validate input data from forms before submission   |
| State Management               | Zustand                  | Manage client-side application state               |
| Data Fetching                  | Tanstack Query           | Fetch, cache, synchronize and mutate server data   |
| Charts                         | React Recharts           | Sales reports, revenue, inventory metrics          |
| Security                       | Arc Jet                  | Rate limiting, secure headers, input protection    |
| Testing                        | Jest, Playwright         | Unit, integration and end-to-end testing           |
| Background Jobs                | Upstash                  | Schedule tasks, reminders and automated processing |
| Deployment                     | Vercel                   | Build, hosting, production environments            |

**Drizzle Config:**

- Schema file: `./drizzle/schema` 
- Migrations output: `./drizzle/migrations`
- Dialect: `postgresql`

---

## Folder Structure

```
/
├── AGENTS.md
├── context/
│   ├── project-overview.md
│   ├── architecture.md
│   ├── ui-tokens.md
│   ├── ui-rules.md
│   ├── ui-registry.md
│   ├── code-standards.md
│   ├── library-docs.md
│   ├── build-plan.md
│   └── progress-tracker.md
├── app/
│   ├── layout.tsx                      → Root layout, all providers
|	|
│   ├── (auth)/
│   │   ├── sign-in/
│   │       └── page.tsx                → Sign In page
│   │   ├── forgot-password/
│   │       └── page.tsx                → Forgot Password page
│   │   ├── reset-password/
│   │       └── page.tsx                → Reset Password page
│   │   ├── accept-invitation/
│   │       └── page.tsx                → Accept-Invitation page
|	├── (admin)/admin/[id]
│   |	├── layout.tsx					→ Admin Layout
│   |	├── dashboard/
│   │   	└── page.tsx                → Main dashboard
│   |	├── clients/
│   │   	└── page.tsx                → Client Management
│   |	├── projects/
│   │   	└── page.tsx                → Project Management
│   |	├── messages/						
|	|		└── page.tsx				→ Admin-All Clients Messages 
│   │   ├── invoices/                   
│   │   	└── page.tsx				→ Client Invoices 
|	|	├── settings/ 
│   │   	└── page.tsx				→ Settings Page 
│   │   ├── profile/    
|	|		└── page.tsx				→ User profile information
|	├── (client)/portal/[id]
│   |	├── layout.tsx					→ Client Layout
│   |	├── dashboard/
│   │   	└── page.tsx                → Main dashboard
│   |	├── projects/
│   │   	└── page.tsx                → Project Management
│   |	├── messages/						
|	|		└── page.tsx				→ Admin-Client Messages 
│   └── api/							   
│   │   ├── cron/  
|	|	|	├── reminders/
|	|	|	|	└── route.ts			→ Querying and Mutation of reminders
├── components/
│   ├── network/  
│   |	└── offline-banner.tsx
│   ├── providers/  
│   |	└── idle-provider.tsx
│   |	└── network-provider.tsx
│   |	└── tanstack-provider.tsx
│   ├── ui/                             → Shadcn/ui components only
│   └── coming-soon.tsx
│   └── download-template-button.tsx
│   └── export-button.tsx
│   └── file-upload.tsx
│   └── filter-button.tsx
│   └── filter-pills.tsx
│   └── global-skeletons.tsx
│   └── idle-warning-dialog.tsx
│   └── month-filter.tsx
│   └── page-header.tsx
│   └── search-input.tsx
│   └── section-header.tsx
├── constants/
│   └── utils.ts                        → Constant/Immutable data
├── drizzle/
│   ├── migrations/                     → Database migration files
|	├── schema/ 						→ Database tables/schemas
│   └── enums.ts                        → Database enumerations
|	└── index.ts						→ Drizzle setup + postgres linking
|	└── schema.ts						→ Database schema export 
├── hooks/
|	└── use-online-status.ts			→ Network status state
|	└── use-idle-warning.ts				→ User idle state
├── lib/
│   ├── actions/
│   │   ├── clients/        			(queries.ts, mutations.ts)
│   │   ├── projects/       			(queries.ts, mutations.ts)
│   │   ├── scope/          			(queries.ts, mutations.ts)
│   │   ├── milestones/     			(queries.ts, mutations.ts)
│   │   ├── updates/        			(queries.ts, mutations.ts)
│   │   ├── comments/       			(queries.ts, mutations.ts)
│   │   ├── approvals/      			(queries.ts, mutations.ts)
│   │   ├── files/          			(queries.ts, mutations.ts)
│   │   ├── payments/       			(queries.ts, mutations.ts)
│   │   ├── invoices/       			(queries.ts, mutations.ts)
│   │   ├── onboarding/     			(queries.ts, mutations.ts)
│   │   ├── notifications/  			(queries.ts, mutations.ts)
│   │   ├── dashboard/      			(queries.ts)
│   │   ├── audit/          			(queries.ts)
│   │   ├── users/          			(queries.ts, mutations.ts)
│   │   └── user-actions.ts            	→ Users updating their own data
|	├── context/
|	|	└── auth-context.ts				→ Fetching user authentication data from 
│   ├── dal/                            → Permission-checked data access
│   │   ├── clients.ts
│   │   ├── projects.ts                	→ "Does this user own this project?"
│   │   ├── comments.ts
│   │   ├── approvals.ts
│   │   ├── payments.ts
│   │   ├── audit.ts
│   │   └── cron-runs.ts
|	├── imports/						→ Parsing data from excel imports
|	|	└── inventory
|	|	└── expense-import.ts
|	|	└── sales-import.ts 
|	|	└── supplier-import.ts 
|	|	└── parse-workbook.ts 
|	├── server/
|	|	└── api-authentication.ts		→ Authentication layer for all API calls
|	├── store/
|	|	└── ui-store.ts					→ Store for app UI
|   ├── emails/                      	→ Email templates (new)
|   │   ├── invite.tsx
|   │   ├── update-published.tsx
|   │   ├── comment-reply.tsx
|   │   ├── approval-request.tsx
|   │   └── payment-reminder.tsx
│   │   └── send.ts
│   ├── pdf/
│   │   └── invoice.ts                 	→ Invoice PDF generation
|	├── supabase/						→ Supabase client and server setup
|	|	└── client.ts
|	|	└── server.ts              
│   └── form-schema.ts					→ Form schemas for proper validation in 
│   └── sidebar-data.ts                 → Sidebar links
│   └── utils.ts                       	→ Global functions for the application
├── public/
|	├── animations/
|	├── images/
|   └── logo.png  
├── tests/								→ Jest unit tests on components and 
|	├── unit/
|   |	├── components/
|   |	├── lib/
├── types/								→ Typescript types
|   └── api.ts 
|   └── utils.ts  
```

---

## System Boundaries

| Folder               | Owns                                                         |
| -------------------- | ------------------------------------------------------------ |
| `app/`               | Pages can fetch data through the DAL and render it. No direct database calls inside components. |
| `components/`        | UI only. No data fetching logic. No direct DB calls.         |
| `lib/actions`        | Server Actions handle UI-triggered mutations. They validate inputs, authenticate the user, authorize the operation, call business logic, and return a result. |
| `lib/dal`            | Contains database queries and reads. It should not contain UI logic or depend on React components. |
| `lib/imports`        | Excel import processing.                                     |
| `lib/`and `drizzle/` | Database connections, Supabase clients, authentication helpers, validation schemas, and infrastructure utilities. |
| `types/`             | TypeScript types shared across the project.                  |
| `tests/`             | Unit, integration and end-to-end tests.                      |
| `constants/`         | Immutable application constants                              |
| `hooks/`             | Shared react hooks                                           |

---

## Data Flow

### UI Mutations (Server Actions)

```
User interaction in component
        ↓
Server Action in lib/actions/
        ↓
Supabase DB write via Drizzle migrations
        ↓
Revalidate or redirect
```

### UI Queries (Server Actions)

```
User interaction in component
        ↓
Server Action in lib/actions/
        ↓
Supabase DB fetch via Tanstack Query
        ↓
Revalidate or redirect
```



---

## Supabase Database Schema

### `user`

| Column     | Type        | Notes                                     |
| ---------- | ----------- | ----------------------------------------- |
| id         | uuid        | References auth.users                     |
| first_name | text        | not null                                  |
| last_name  | text        | not null                                  |
| email      | text        | Pre-filled from auth                      |
| store      | text        | not null — default "Zarod Spare Parts"    |
| phone      | text        | nullable                                  |
| image      | text        | References storage bucket path — nullable |
| created_at | timestamptz | now                                       |
| updated_at | timestamptz |                                           |

### `supplier`

| Column     | Type        | Notes                   |
| ---------- | ----------- | ----------------------- |
| id         | uuid        | auto generated          |
| name       | text        | not null                |
| contact    | text        | nullable                |
| email      | text        | nullable                |
| phone      | text        | nullable                |
| region     | text        | not null                |
| country    | text        | not null                |
| status     | text        | default active not null |
| deleted_at | timestamptz | null                    |
| created_at | timestamptz | now                     |
| updated_at | timestamptz | now                     |

##### `index`

```
(table) => [
        uniqueIndex("supplier_org_email_uidx").on(table.organizationId, table.email),
        index("supplier_organizationId_idx").on(table.organizationId),
        index("supplier_status_idx").on(table.status),
        index("supplier_name_idx").on(table.name),
        index("supplier_org_active_idx").on(table.organizationId).where(sql`${table.deletedAt} IS NULL`)
    ],
```



### `expense`

| Column      | Type        | Notes                                         |
| ----------- | ----------- | --------------------------------------------- |
| id          | uuid        | auto generated                                |
| type        | enum        | References expense type enum — not null       |
| date        | timestampz  | not null                                      |
| receiver    | text        | nullable                                      |
| supplier_id | uuid        | References supplier.id — null if not provided |
| amount      | integer     | not null                                      |
| description | text        | nullable                                      |
| deleted_at  | timestamptz | null                                          |
| created_at  | timestamptz | now                                           |
| updated_at  | timestamptz | now                                           |

##### `index`

```
(table) => [
        index("expense_organizationId_idx").on(table.organizationId),
        index("expense_org_type_idx").on(table.organizationId, table.type),
        index("expense_org_date_idx").on(table.organizationId, table.date),
        index("expense_org_active_idx").on(table.organizationId).where(sql`${table.deletedAt} IS NULL`),
        index("expense_supplierId_idx").on(table.supplierId),
        index("expense_employeeId_idx").on(table.employeeId),
    ],
```



### `inventory_type`

| Column     | Type        | Notes                                           |
| ---------- | ----------- | ----------------------------------------------- |
| id         | uuid        | auto generated                                  |
| name       | text        | not null                                        |
| category   | enum        | References inventory categories enum — not null |
| attributes | jsonb       | default [] — not null                           |
| deleted_at | timestamptz | null                                            |
| created_at | timestamptz | now                                             |
| updated_at | timestamptz | now                                             |

##### `index`

```
(table) => [
        uniqueIndex("productType_org_name_uidx")
            .on(table.organizationId, table.name)
            .where(sql`${table.deletedAt} IS NULL`),
        index("productType_organizationId_idx").on(table.organizationId),
        index("productType_org_active_idx")
            .on(table.organizationId)
            .where(sql`${table.deletedAt} IS NULL`),
    ],
```



### `inventory_item`

| Column         | Type        | Notes                                        |
| -------------- | ----------- | -------------------------------------------- |
| id             | uuid        | auto generated                               |
| name           | text        | not null                                     |
| sku            | text        | not null                                     |
| category       | enum        | Reference inventory category enum — not null |
| type_id        | uuid        | References inventory_type.id — not null      |
| attributes     | jsonb       | default {} — not null                        |
| attributes_key | text        | default ""                                   |
| buying_price   | integer     | not null                                     |
| selling_price  | integer     | not null                                     |
| units          | integer     | default 0                                    |
| supplier_id    | uuid        | References supplier.id — not null            |
| deleted_at     | timestamptz | null                                         |
| created_at     | timestamptz | now                                          |
| updated_at     | timestamptz | now                                          |

##### `index`

```
(table) => [
        uniqueIndex("inventoryItem_org_sku_uidx").on(table.organizationId, table.sku).where(sql`${table.deletedAt} IS NULL`),
        uniqueIndex("inventoryItem_org_type_attrs_uidx").on(table.organizationId, table.typeId, table.attributesKey).where(sql`${table.deletedAt} IS NULL`),
        index("inventoryItem_organizationId_idx").on(table.organizationId),
        index("inventoryItem_category_idx").on(table.category),
        index("inventoryItem_supplierId_idx").on(table.supplierId),
        index("inventoryItem_org_active_idx").on(table.organizationId).where(sql`${table.deletedAt} IS NULL`),
    ],
```



---

## `sale`

| Column            | Type        | Notes                                           |
| ----------------- | ----------- | ----------------------------------------------- |
| id                | uuid        | auto generated                                  |
| date              | timestamptz | not null                                        |
| inventory_item_id | uuid        | References inventory_item.id — not null         |
| quantity          | integer     | not null                                        |
| unit_price        | integer     | not null                                        |
| total             | integer     | not null                                        |
| status            | enum        | References sale_status enum — default completed |
| deleted_at        | timestamptz | null                                            |
| created_at        | timestamptz | now                                             |
| updated_at        | timestamptz | now                                             |

##### `Index`

```
(table) => [
        index("sale_organizationId_idx").on(table.organizationId),
        index("sale_org_date_idx").on(table.organizationId, table.date),
        index("sale_inventoryItemId_idx").on(table.inventoryItemId),
        index("sale_status_idx").on(table.status),
        index("sale_invoiceId_idx").on(table.invoiceId),
        index("sale_org_active_idx").on(table.organizationId).where(sql`${table.deletedAt} IS NULL`)
    ],
```

## `recent-activity`

| Column     | Type        | Notes          |
| ---------- | ----------- | -------------- |
| id         | uuid        | auto generated |
| type       | text        | not null       |
| title      | text        | not null       |
| metadata   | jsonb       | nullable       |
| created_at | timestamptz | now            |

##### `Index`

```
(table) => [
        index("recent_activity_org_createdAt_idx").on(table.organizationId, table.createdAt),
        index("recent_activity_org_type_idx").on(table.organizationId, table.type),
        index("recent_activity_org_userId_idx").on(table.organizationId, table.userId),
    ]
```



## Supabase Storage

| Bucket              | Path                      | Contents                          |
| ------------------- | ------------------------- | --------------------------------- |
| user_profile_images | users/{user_id}/image.png | Current active user profile photo |

Access: authenticated users only, own files only.

---

## Authentication

- Provider: Supabase Auth
- Methods: Email and Password
- Protected routes: /dashboard, /profile, /inventory-types, /inventory, /sales, /expenses, /audit-log, /reports, /suppliers
- Public routes: /login
- On login → redirect to /dashboard

  

---

## Supabase Client Pattern

Two separate Supabase instances — never mix them:

```typescript
// lib/supabase/client.ts
// Browser-side — used in client components for auth state
import {createClient} from "@supabase/supabase-js";
export const supabaseClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);

// lib/supabase/server.ts
// Server-side — used in API routes, Server Actions
import { createClient } from "@supabase/supabase-js";

export const supabaseServer = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_PROJECT_URL!,
    process.env.SUPABASE_SECRET_KEY!
)
```

---

## Data Entities

#### 1. Inventory Item

Represents a product/SKU in the store

```
type Inventory = {
    id: string;
    name: string;          // Product name, min 2 chars
    sku: string;           // Stock Keeping Unit code (e.g., "MLW-2804-20")
    category: Categories;  // "bulk" | "finishing" | "electrical" | "plumbing" | "tools" | "fittings" | "others"
    buyingPrice: number;   // Cost price, must be > 0
    sellingPrice: number;  // Retail price, must be > 0
    units: number;         // Current stock quantity, must be >= 1 on creation
    supplier: string;      // Supplier name (denormalized text — should become FK to supplier)
    status: InventoryStatus; // "in-stock" | "low-stock" | "out-of-stock"
}
```

#### 2. Supplier

Represents a vendor/supplier for the store

```
type Supplier = {
    id: string;
    name: string;           // Company name, min 2 chars
    contact: string;        // Contact person name (optional)
    email: string;          // Email address (optional)
    phone: string;          // Phone number (optional)
    region: string;         // Geographic region (e.g., "Arusha", "Dar es salaam"), min 1 char
    country: Countries;     // "TZ" | "UG" | "KE"
    totalPurchased: number; // Running total of purchase amount (computed/aggregated)
    status: Status;         // "active" | "inactive"
    since: string;          // Date string when partnership started
}
```



#### 3. Sale Transaction

Represents an individual sale of a product

```
type SaleTransaction = {
    id: string;
    date: string;              // Sale date
    product: string;           // Product name (should reference inventory item)
    category: Categories;      // Product category
    quantity: number;          // Quantity sold, must be > 0
    measurement: string;       // "kg" | "pc" | "bgs" | "m" | "lt"
    total: number;             // Total amount (auto-calculated: sellingPrice x quantity)
    payment: string;           // Payment method used (cash, card, invoice, etc.)
    status: SaleStatus;        // "completed" | "pending"
}
```



#### 4. Expense Transaction

Represents an outgoing payment (Purchase or operating expense)

```
type ExpenseTransaction = {
    id: string;
    type: ExpenseType;     // "purchase" | "expense" | "salary"
    date: string;          // Expense date
    receiver: string;      // Payee — supplier name (for purchase), employee name (for salary), or free text
    description: string;   // Optional note
    amount: number;        // Amount paid, must be > 0
}
```

- If `type = "purchase"` → receiver dropdown populated from suppliers list
- If `type = "expense"` → free text input

------

## Union Types Reference

All enum types from `types/utils.ts`

```
type Status = "active" | "inactive"
type SaleStatus = "completed" | "pending"
type InventoryStatus = "in-stock" | "low-stock" | "out-of-stock"
type Countries = "TZ" | "UG" | "KE"
type Categories = "filters" | "lubricants" | "accessories" | "others"
type ExpenseType = "purchase" | "expense"
type PaymentMethod = "cash" | "mobile" | "bank"
```

------

## Form Validation Schemas

From `lib/form-schemas.ts`these define the validation rules that the database constraints should support:

| Schema           | Fields                                                     | Key Validations                                              |
| ---------------- | ---------------------------------------------------------- | ------------------------------------------------------------ |
| SignInSchema     | email, password                                            | valid email, password min 8                                  |
| UpdateUserSchema | firstName, lastName, email, phone, store                   | min 2 chars names and store, valid email, password min 8, phone `^0\d{9}$` |
| AddItemSchema    | name, category, units, buyingPrice, sellingPrice, supplier | units >= 1, prices > 0                                       |
| SupplierSchema   | name, contact?, phone?, email?, region, country, status    | country enum, status default "active"                        |
| SalesSchema      | product, quantity, measurement, total?, date, status       | qty > 0, measurement enum                                    |
| ExpenseSchema    | type, receiver, amount, date, description?                 | type enum, amount > 0                                        |

------

## Business Rules & Computed Fields

#### Inventory Status Rules

- `units > threshold` → `"in-stock"` (threshold TBD, currently manual)
- `units > 0 AND units <= threshold` → `"low-stock"`
- `units = 0` → `"out-of-stock"`

#### Sale Total Calculation

- `total = inventory_item.sellingPrice x quantity`

#### Supplier Total Purchased

- Aggregated from expenses where `type = "purchase"` and `receiver = supplier`

#### Currency

- All monetary values are in **Tanzanian Shillings (TSh)**
- Display format: `TSh X.XXM` for millions, `TSh X,XXX` otherwise

#### Phone Number Format

- Stored as: `0XXXXXXXXX` (10 digits starting with 0)
- Normalized for international use: `255XXXXXXXXX` (Tanzania country code)

------

## Invariants

Rules the AI agent must never violate:

- API routes contain no business logic. Components contain no DB logic.
- Agent code never imports from `/components` or `/actions`.
- No hardcoded hex values or raw Tailwind color classes in components — use CSS variables from ui-tokens.md.
- Every Stagehand action is wrapped in try/catch. Failures are logged to agent_logs, never thrown to crash the run.
- Client components must never import server-only modules.
- Server-only modules must explicity use `use server` directive where appropriate
- All environment variables containing secrets must remain server-side.
- Database queries must be scoped to the authorized user's access wherever applicable
- Transactions must never contain external network calls.
- Financial amounts must never use floating-point arithmetic.
- Stock quantities must never be modified without recording the corresponding stock movement.
- Historical financial and inventory records must not be silently overwritten.
- Soft-deleted or archived records must not be treated as active unless explicitly intended.
- Every database schema change must include a migration.
- Database schema changes must never be applied manually without updating Drizzle schema and migrations.
- Database mutations must preserve referential integrity.
- Stock quantities must never become negative unless the business explicitly supports backorders.
- Every stock adjustment must have a reason and an audit trail.
- Sales, purchases, returns, and adjustments must produce corresponding stock movements.
- Stock movements must be immutable after posting; corrections must use compensating movements.
- A sale must not be completed without validating current stock availability.
- Stock availability must be calculated from authoritative database data, never exclusively from client state.
- Inventory calculations must use a consistent and explicitly defined unit of measurement.
- Deleting an item must never delete its historical sales or stock movement records.
- Every business-critical service must have automated tests.
- Inventory and financial calculations must have unit tests.
- Critical database operations must have integration tests.
- Every bug fix must include a regression test where practical.
- TypeScript errors must never be suppressed using `@ts-ignore` without explicit justification.
- `any` must not be introduced without explicit justification.
- ESLint warnings and errors must not be ignored to make builds pass.
- Tests must never depend on production data.
- Existing tests must never be deleted or weakened simply to make a change pass.
- Production data must never be modified by automated tests.
- Destructive database operations must require explicit authorization.
- Critical business operations must be auditable.
- Failed transactions must never leave partially completed business operations.
- Background jobs must be idempotent and safe to retry.
- Logs must contain sufficient context to diagnose failures without exposing sensitive data.
- No feature may bypass the established error-handling mechanism.
- No new dependency may be introduced without checking whether an existing dependency already provides the functionality.
