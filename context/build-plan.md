# Build Plan

## Core Principle

Full page UI built with mock data first — verified visually before any logic is written. Then functionality is built and wired to the UI step by step. Every feature must be visible and testable before moving to the next. No invisible backend phases.

---

## Phase 1 — Foundation

## 01 Project Scaffold

Get a blank, navigable app running before anything else.

**Setup:**

- Initialize Next.js App Router, TypeScript, latest Tailwind, Shadcn/ui, ES Lint.
- Configure Supabase, Drizzle ORM, migrations and environment variables.
- Configure Supabase Auth with PKCE and SSR cookies
- Establish design tokens and UI conventions.
- Implement project structure and architecture boundaries.
- Configure linting, formatting and testing

---

### 02 Database Schema

All Supabase tables and storage bucket created before any data is written.

**Logic:**

- Create `user` table with all columns from architecture.md
- Create `supplier` table
- Create `expense` table
- Create `sale` table
- Create `inventory-type` table
- Create `inventory-item` table
- Create `sale` table
- Create `user_profile_images` storage bucket with authenticated access only
- Row level security policies on all seven tables — always filter by user_id



------

### 03 Auth

Supabase authentication using Email and Password

**Setup:**

- Login, logout, session management.
- Server-side authorization
- Protected routes and server operations

**UI:**

- Login page
- Forgot-password page
- Reset-password page

**Logic:**

- Email sign in via Supabase auth
- Session management
- Middleware protecting /, /profile, /items, /inventory, /audit-log, /supplier, /sales, /expenses, /reports
- After login → redirect to /
- Forgot password route and functionality

---

### 04 Base Layout

Sidebar, Global buttons and page header

**UI:**

- Sidebar
- Page header
- Global buttons

------

## Phase 2 — Dashboard

### 05 Dashboard Page — Full UI

Build the complete dashboard page UI with mock data. No save logic yet.

**UI:**

- Stats cards for important metrics. Monthly Revenue, Monthly Expenses, Net Profit and Low Stock Items
- Profile Overview chart for the last 12 months.
- Sales by category card to show which category sold most in a particular month.
- Activity Feed to show all the recent activities e.g Inventory restock, Inventory updates.
- Low stock alerts card with restock functionality

---

### 06 Stat Cards

Show different metrics that allow proper audit for the business

**UI:**

- Loading skeletons when data is fetching
- Placeholder "No change.vs last month" when there is no data for the past month or this month

**Logic:**

- Monthly Revenue - Shows the amount of money (pre-expense) that the business made for the month and shows change against the previous month.
- Monthly Expenses - Shows the total expenses the business incurred during the month and shows change against the previous month.
- Net Profit - Shows the profit/loss depending on the revenue and expenses and also shows change against the previous month
- Low Stock items - Shows the total number of items that are low in stock. The stock threshold is 5

---

### 07 Profit Overview

Chart showing profit overview in the span of a year.

**UI:**

- Multi-Line chart (amount against month)
- Loading skeletons when data is fetching

**Logic:**

- Calculates total revenue and expenses per year and the overall profit/loss

---

### 08 Sales by Category

Shows most sold category per month

**UI:**

- Loading skeletons when data is fetching
- Progress bar to show the amounts sold

**Logic:**

- Calculates the total number of products sold per category and visualizes it via a progress bar

------

### 09 Activity Feed

Shows recent activities that occurred throughout the application.

**UI:**

- Loading skeletons when data is fetching
- Empty state when no recent activity

**Logic:**

- Shows everything regarding sales, expenses and settings.
- It reads from the activity table and visualizes them on the card

------

### 10 Low Stock Alerts

Shows the number of items that are low on stock and the functionality to restock them

**UI:**

- Loading skeletons when data is fetching
- Empty state when no items need restocking

**Logic:**

- On clicking restock button a form dialog opens up and allows the user to add new stock to the inventory.
- The change is reflected on expenses and recent activity feed.

---

## Phase 3 — Inventory Types Page

### 11 Inventory Types Page — Full UI

Build the complete inventory types page showcasing all the types/product categories of the business

**UI:**

- Card showing the total number of types/categories available
- "New Type" button that opens up a form modal to create a new type
  - The form modal contains the following fields
    - Name
    - Category
    - Attributes

- - - 


---

### 12 Adding new product type

Upon validation and form submission, the mutation function is called to add the product type to the database

**UI:**

- Loader shows up during submission
- Upon successful submission, an animation is played and toast is shown
- Error toast is shown upon submission failure

**Logic:**

- Call mutation function in `lib/actions`  for adding product type to Supabase DB
- The mutation also affects the activity table and a new entry will reflect.

---

### 13 Filter + Pagination

Text search, and pagination to real DB data.

**Logic:**

- Text search — filter by product type or category (case insensitive)
- Pagination — 10 jobs per page by default but can be changed to a max of 50.

---

## Phase 4 — Inventory Page

### 12 Inventory Page — Full UI

Build the complete inventory page UI. Use mock-data for now because this is primarily for UI.

**UI:**

- Search input with placeholder "Search inventory"
- Four filter pill for sorting i.e All, In Stock, Low Stock and Out of Stock
- Import excel file button that opens up a form modal to upload excel files.
- Add item button that opens up a form modal to add new inventory items

- Three stats cards showing, Total SKUs, Low Stock Items (Orange color) and Out of Stock Items. (Red color)
- Table showing details of each product type
  - Columns include:
    - Item/SKU
    - Category
    - Stock
    - Buying price/unit
    - Selling price/unit
    - Supplier
    - Status

---

### 13 Sort + Filter + Pagination

Filter pills, Text search, and pagination to real DB data.

**Logic:**

- Filter pills — Sort by all, in stock, low stock or out of stock.

- Text search — filter by product type or category (case insensitive)
- Pagination — 10 jobs per page by default but can be changed to a max of 50.

------

### 14 Uploading excel for multiple inventory items

User has the ability to upload an excel file containing multiple inventory items instead of just adding one at a time which can be time consuming.

**UI:**

- The form has the following fields:
  - Product type (added in the inventory type section in phase 3)
  - Download Template button that downloads a template based on the product type selected (Disabled if Product type is not selected)
  - File Upload field. It has a validation that checks the fields in the excel file uploaded and rejects it if it is not the excel file expected.
  - Record as purchases toggle that is on by default. If left on it will also record the addition as a new purchase and will be recorded in the expenses table.
- Loader shows up during submission
- Upon successful submission, an animation is played and toast is shown
- Error toast is shown upon submission failure

**Logic:**

- 

---

## Job Details UI — Company Research Card (Updated)

The Company Research card on the job details page must render all 9 fields:

- **Company Overview** — paragraph
- **Tech Stack** — tag list
- **Culture** — bullet list
- **Why This Role** — paragraph
- **Your Edge** — bullet list (highlight — specific to this candidate)
- **Gaps to Address** — bullet list (reframed as strategy, not weaknesses)
- **Smart Questions** — bullet list (questions to ask in interview)
- **Interview Prep** — bullet list
- **Sources** — small text, links to pages researched

## Phase 5 — Dashboard

### 14 Dashboard Page — Full UI

Build the complete dashboard UI with mock data.
**UI:**

- Four stat cards: Total Jobs Found, Avg. Match Rate, Companies Researched, Cover Letters Generated — all showing mock numbers with trend indicators
- Recent Activity card — list of 5 activity entries with colored dots and timestamps
- Resume Tailoring Activity — bar chart (mock data, days of week)
- Jobs Found Over Time — line chart (mock data, days of week)
- Match Score Distribution — bar chart (mock data, score ranges 50-60%, 60-70%, 70-80%, 80-90%, 90-100%)
- Incomplete profile banner at top if profile not complete

---

### 15 Stats Bar — Real Data

Wire four stat cards to real InsForge DB data for current user.

**Logic:**

- Total Jobs Found — COUNT of jobs where user_id = current user
- Avg. Match Rate — AVG of match_score across all user jobs
- Companies Researched — COUNT of jobs where company_research IS NOT NULL and user_id = current user
- Jobs This Week — COUNT of jobs found in last 7 days

---

### 16 Recent Activity — Real Data

Wire recent activity list to real InsForge DB data for current user.

**Logic:**

- Query agent_runs table — most recent runs for current user
- Query jobs table — most recent company research entries for current user
- Merge and sort all by created_at descending — take last 5-10 entries
- Format each into human readable string:
  - agent_run completed → "Found X jobs for [jobTitle] — [time ago]"
  - company_research populated → "Researched [company] — [time ago]"
- Color coded dot per entry type — info blue, success green

---

### 17 Analytics Charts — PostHog Data

Wire three dashboard charts to real PostHog event data for current user.

**Logic:**

- Jobs Found Over Time — query PostHog for job_found events where distinctId = current userId, last 30 days, group by day
- Match Score Distribution — query PostHog for job_found events, extract matchScore property, group into ranges: 50-60, 60-70, 70-80, 80-90, 90-100
- Company Research Activity — query PostHog for company_researched events where distinctId = current userId, last 7 days, group by day
- All three charts rendered with recharts
- Empty state shown for each chart when no data exists yet

---

## Feature Count

| Phase                 | Features |
| --------------------- | -------- |
| Phase 1 — Foundation  | 4        |
| Phase 2 — Profile     | 4        |
| Phase 3 — Find Jobs   | 3        |
| Phase 4 — Job Details | 2        |
| Phase 5 — Dashboard   | 4        |
| **Total**             | **17**   |
