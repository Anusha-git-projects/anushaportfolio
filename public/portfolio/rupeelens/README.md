# RupeeLens | Student finance across borders

## Why I chose this project

I wanted to show what a finance app can do for an international student before and after a move. Before leaving, students may need to estimate how much cash to set aside for rent, deposits and insurance. After arrival, they may be learning how to read a payslip, track spending in a new currency or assess what family will receive after transfer fees. I redesigned RupeeLens and built this walkthrough around those decisions.

RupeeLens began as a personal-finance dashboard for Indian users. It now supports separate workspaces for India, the United States, Australia and all 27 EU member states. An Indian student moving to Germany, for example, can keep their rupee and euro records separate, review an arrival checklist and estimate the cost of sending money home.

[Open the live demo](https://rupeelens-anusha.vercel.app/) · [View the code](https://github.com/Anusha-git-projects/rupeelens)

Select **Include Indian sample data for May and June 2026**, then **Continue as guest**. Change **Country** to try another workspace. Use fictional data in the public demo. Guest edits are temporary.

## How it works

Statement imports are parsed into a preview so users can see how dates, merchants, categories and amounts were interpreted. Confirmed rows feed the ledger, monthly dashboard, reports and budgets. RupeeLens separates card repayments and transfers from purchases to avoid counting the same spending twice. Merchant rules can carry category corrections forward. Each country's transactions, budgets and uploads are kept in its own workspace. Statements are expected to use the workspace currency.

The portfolio version is a redesign of [Mrityunjay Sahoo's original RupeeLens](https://github.com/mrisahoo1/rupeelens). My work on this edition focused on the visual refresh, the guest-demo experience and the walkthrough below.

## Six features in the redesigned app

The screenshots come from a browser walkthrough of the redesigned build using fictional statements, amounts and quotes. Click a screenshot to inspect it at full size.

### 1. Monthly spending dashboard

A student can see where their money went over a month, from day-to-day purchases to larger charges. The overview groups spending by category, shows daily activity and explains how refunds, transfers and repayments affect the total.

![Redesigned India dashboard with a plum spending chart, category breakdown and June 2026 sample activity.](screenshots/01-spending-dashboard.png)

### 2. Monthly budgets

A student can set an overall limit and category limits for expenses such as food or transport. Each budget shows the amount used and the amount left, which helps a student see how much room remains before the end of the month.

![Monthly Budgets screen with overall, dining and transport limits and progress bars.](screenshots/02-monthly-budgets.png)

### 3. Statement import preview

When a student imports an unfamiliar bank or card export, the preview shows the parsed dates, merchants, categories, amounts and confidence scores. A separate confirmation step lets them review the batch before adding it to their ledger.

![Statement import preview for a fictional CSV with merchant, amount, spending status and confidence columns.](screenshots/03-statement-preview.png)

### 4. Country-specific moving guide

Switching to Germany brings up a checklist covering documents, registration, health coverage, salary payments, rent and the first payslip. The cash calculator helps a student add up advance rent, a deposit and other upfront expenses before leaving.

![Germany moving guide showing checklist progress and a sample upfront cash calculation in euros.](screenshots/04-moving-guide.png)

### 5. Income tax scenario

A student exploring a job or internship can enter annual taxable income and see an illustrative annual and monthly tax estimate. The app displays the schedule and its assumptions. For filing or take-home pay, students still need to verify residency, withholding and local rules.

![German income tax planning screen with example annual taxable income and an estimated tax breakdown.](screenshots/05-income-tax.png)

### 6. International transfer cost comparison

A student can enter a provider's exchange rate and fees and see the estimated amount a recipient would receive. Comparing the offer with a reference rate helps show how both the exchange margin and separate fees affect the result. The tool calculates the quote without sending money.

![EUR-to-INR transfer quote showing the amount received, fees, exchange margin and effective exchange rate.](screenshots/06-transfer-costs.png)

## Skills used

- **Product and interaction design.** Organized the walkthrough around decisions students face before and after a move. Chose the six scenarios and filled them with fictional examples.
- **Frontend development.** Worked in React, TypeScript, Vite and Tailwind CSS. Updated shared components and chart colors to use plum, cream and gold, with DM Sans for the interface and Instrument Serif for headings.
- **Browser verification and deployment.** Used Playwright to exercise and capture the redesigned interface, preserved upstream history in a GitHub fork and deployed the guest demo on Vercel.
- **Technologies behind the app.** FastAPI and SQLAlchemy power the API and ledger. Statement parsing uses pandas, openpyxl and pdfplumber. Currency and country settings shape how the app formats amounts, dates and planning scenarios.
