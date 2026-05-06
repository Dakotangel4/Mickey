import { Router, type IRouter } from "express";
import { db, posts } from "@workspace/db";
import { eq, desc, and } from "drizzle-orm";
import {
  ListBlogPostsQueryParams,
  GetBlogPostParams,
  ListBlogPostsResponse,
  GetBlogPostResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const SEED_POSTS = [
  {
    title: "How to Obtain a Tax Clearance Certificate in Nigeria: A Complete Guide",
    slug: "how-to-obtain-tax-clearance-certificate-nigeria",
    excerpt:
      "A Tax Clearance Certificate (TCC) is essential for doing business in Nigeria. Discover the step-by-step process, required documents, and how Mikco can help you secure yours quickly.",
    category: "Tax Compliance",
    author: "Mikco Tax Team",
    content: `A Tax Clearance Certificate (TCC) is an official document issued by the Federal Inland Revenue Service (FIRS) or the relevant State Revenue Service confirming that a taxpayer has fulfilled all tax obligations for the immediate past three years of assessment.

## Why You Need a Tax Clearance Certificate

In Nigeria, a TCC is required for numerous transactions, including:

- Applying for government contracts and licences
- Applying for credit facilities from banks
- Registering motor vehicles
- Obtaining land allocation from government agencies
- Immigration applications such as work permits
- Participating in public tenders

Without a valid TCC, businesses risk losing significant opportunities and may face regulatory complications.

## Who Qualifies for a TCC?

Any taxpayer — individual or corporate — who has:

1. Filed their tax returns for the past three years
2. Paid all assessed taxes in full
3. Has no outstanding tax liabilities

## Step-by-Step Process to Obtain Your TCC

**Step 1: Ensure Your Tax Records Are Up to Date**
Before applying, ensure all your annual tax returns have been filed with the FIRS or State Internal Revenue Service (SIRS). Outstanding returns must be filed and taxes paid.

**Step 2: Gather Required Documents**
- Company Certificate of Incorporation (for companies)
- Valid Tax Identification Number (TIN)
- Evidence of tax payments for the last three years
- Audited financial statements (for companies)
- Duly completed TCC application form

**Step 3: Submit Your Application**
Submit your completed application and supporting documents to the Tax Office where your company or business is registered.

**Step 4: Assessment and Verification**
The Revenue Service will assess your tax records, verify payments, and may conduct an audit if there are discrepancies.

**Step 5: Issuance**
Once satisfied, the Revenue Service issues your TCC, usually valid for one year.

## Common Reasons for Rejection

- Incomplete or missing tax filings
- Outstanding tax debts
- Inconsistencies between filed returns and financial records
- Missing supporting documents

## How Mikco Corporate Services Can Help

Navigating the Nigerian tax system can be complex. At Mikco Corporate Services Ltd, we handle the entire TCC procurement process on your behalf — from ensuring your tax records are compliant, to filing any outstanding returns, to liaising with the Revenue Service until your certificate is issued.

Contact us today on 0803 391 2475 or visit our office at 55, Ugborikoko Road, Omatseye Plaza, Effurun Warri, Delta State.`,
    publishedAt: new Date("2025-04-10"),
  },
  {
    title: "Incorporating a Limited Liability Company in Nigeria: Everything You Need to Know",
    slug: "incorporating-limited-liability-company-nigeria",
    excerpt:
      "Starting a business in Nigeria? Registering an LLC with the Corporate Affairs Commission protects your personal assets and gives your business legal recognition. Here is a full breakdown of the process.",
    category: "Company Formation",
    author: "Mikco Legal Team",
    content: `Incorporating a Limited Liability Company (LLC) — known in Nigeria as a Private Limited Company — is one of the most common and advantageous business structures for entrepreneurs and investors. Registration is handled by the Corporate Affairs Commission (CAC).

## Benefits of Incorporating an LLC in Nigeria

- **Limited liability:** Shareholders are only liable for their invested capital, protecting personal assets from business debts.
- **Legal recognition:** The company becomes a separate legal entity that can own property, enter contracts, and sue or be sued.
- **Investor confidence:** Formal incorporation signals credibility to customers, banks, and partners.
- **Tax planning advantages:** Corporate tax rates may offer advantages over personal income tax depending on structure.
- **Perpetual succession:** The company continues to exist regardless of changes in ownership.

## Types of Business Entities at the CAC

- **Private Limited Company (Ltd):** Most common; suitable for small to medium businesses.
- **Public Limited Company (Plc):** For large entities that may wish to list on the Stock Exchange.
- **Unlimited Liability Company:** Rarely used; shareholders bear unlimited liability.
- **Company Limited by Guarantee:** Used for non-profit organisations.

Most entrepreneurs choose the Private Limited Company structure.

## Requirements for Incorporating an LLC

1. Minimum of two shareholders (can be individuals or corporate entities)
2. Minimum of two directors (at least one must be a Nigerian resident)
3. A registered Nigerian office address
4. Minimum share capital of N100,000 (though practically higher amounts are advisable)
5. Memorandum and Articles of Association

## Step-by-Step Incorporation Process

**Step 1: Name Search and Reservation**
Conduct a name availability search on the CAC portal. Once available, reserve your preferred company name (valid for 60 days).

**Step 2: Prepare Incorporation Documents**
- Memorandum and Articles of Association
- Form CAC 1.1 (Application for Registration)
- Passport photographs and valid IDs of directors and shareholders
- Proof of address for registered office

**Step 3: Pay Stamp Duties and Filing Fees**
Calculate and pay the applicable stamp duties on your share capital and filing fees via the CAC portal.

**Step 4: Submit Documents**
Upload all documents on the CAC portal or submit at any CAC office.

**Step 5: Obtain Certificate of Incorporation**
After review and approval, the CAC issues a Certificate of Incorporation and the Company's Status Report.

## Post-Incorporation Requirements

After incorporation, companies must:
- Register with the FIRS to obtain a Tax Identification Number (TIN)
- Open a corporate bank account
- File annual returns with the CAC every year
- Maintain statutory books and records

## Let Mikco Handle It For You

At Mikco Corporate Services Ltd, we manage the entire incorporation process from name search to the delivery of your Certificate of Incorporation. We also handle post-incorporation requirements including TIN registration and account opening support.

Call us today on 0805 855 5990 or visit us at 55, Ugborikoko Road, Omatseye Plaza, Effurun Warri, Delta State.`,
    publishedAt: new Date("2025-04-22"),
  },
  {
    title: "Understanding Corporate Tax Obligations for Small Businesses in Nigeria",
    slug: "corporate-tax-obligations-small-businesses-nigeria",
    excerpt:
      "Many small business owners in Nigeria are unaware of their full tax obligations, leading to penalties and compliance issues. This guide covers the key taxes every business must know.",
    category: "Taxation",
    author: "Mikco Tax Team",
    content: `Running a small business in Nigeria comes with important tax obligations that must be met to remain compliant with federal and state laws. Non-compliance can result in penalties, interest charges, and reputational damage. Understanding what taxes apply to your business is the first step to staying compliant.

## Key Taxes for Businesses in Nigeria

### 1. Company Income Tax (CIT)
Administered by the Federal Inland Revenue Service (FIRS), CIT applies to the profits of incorporated companies. Under the Finance Act 2021:
- Companies with turnover below N25 million: **0% (exempt)**
- Companies with turnover between N25 million and N100 million: **20%**
- Companies with turnover above N100 million: **30%**

CIT returns must be filed within six months after the end of your fiscal year.

### 2. Value Added Tax (VAT)
Nigeria's VAT rate is **7.5%** on the supply of taxable goods and services. Businesses with turnover above N25 million must register for VAT, charge VAT on taxable supplies, and remit monthly VAT returns to the FIRS by the 21st of the following month.

### 3. Withholding Tax (WHT)
WHT is an advance payment of income tax deducted at source from certain transactions including:
- Dividends: 10%
- Rent: 10%
- Professional fees and management services: 10%
- Construction and building: 5%

WHT must be remitted to the FIRS within 21 days of deduction.

### 4. Pay As You Earn (PAYE)
If your business has employees, you must deduct income tax from their salaries monthly and remit to the relevant State Internal Revenue Service by the 10th of the following month.

### 5. Tertiary Education Tax (TET)
TET is charged at **2.5%** of the assessable profit of incorporated companies and remitted to the Education Trust Fund.

### 6. Business Premises Levy
Most states levy an annual fee on business premises, varying by state and business size.

## Filing Deadlines to Remember

| Tax | Filing Deadline |
|-----|----------------|
| CIT Return | 6 months after fiscal year end |
| VAT Return | 21st of the following month |
| WHT Remittance | 21st of the following month |
| PAYE | 10th of the following month |

## Consequences of Non-Compliance

- Late filing penalties: N25,000 for first month, N5,000 for subsequent months (CIT)
- Interest on unpaid taxes
- Risk of tax investigation and audit
- Loss of Tax Clearance Certificate eligibility

## How Mikco Can Help Your Business

Our experienced taxation team at Mikco Corporate Services Ltd provides:
- Monthly bookkeeping and tax computation
- VAT registration and monthly returns
- PAYE administration and payroll services
- Annual corporate tax returns
- Tax planning and advisory

Contact us at 0802 458 0373 or visit our office at 55, Ugborikoko Road, Omatseye Plaza, Effurun Warri, Delta State, Nigeria.`,
    publishedAt: new Date("2025-05-05"),
  },
  {
    title: "The Importance of Annual Audits for Your Nigerian Business",
    slug: "importance-annual-audits-nigerian-business",
    excerpt:
      "Many business owners view audits as a burden, but a well-conducted annual audit is one of the most powerful tools for business health, investor confidence, and regulatory compliance.",
    category: "Auditing",
    author: "Mikco Audit Team",
    content: `An audit is an independent examination of your company's financial statements and records to determine whether they accurately represent the company's financial position. In Nigeria, statutory audits are mandatory for certain categories of companies, but even where not legally required, annual audits provide immense business value.

## Who Must Conduct Statutory Audits in Nigeria?

Under the Companies and Allied Matters Act (CAMA) 2020:
- All companies must prepare annual financial statements
- Companies with turnover above N120 million or net assets above N60 million must have their accounts audited by a registered auditor
- All public companies, regardless of size, must be audited

Even small businesses that fall below statutory thresholds benefit greatly from voluntary audits.

## Benefits of Annual Audits for Your Business

### 1. Financial Accuracy and Reliability
An audit verifies that your financial statements are free from material misstatement, giving you confidence in your numbers. Errors caught early prevent costly corrections later.

### 2. Fraud Detection and Prevention
Independent auditors review internal controls and transaction records, making it significantly harder for fraud or financial misconduct to go undetected. The mere knowledge that an audit will occur deters dishonest behaviour.

### 3. Access to Credit and Investment
Banks and investors require audited financial statements before extending credit or making investments. Audited accounts demonstrate financial discipline and transparency, increasing your chances of securing financing.

### 4. Tax Compliance Support
Audited financial statements form the foundation for accurate tax filings. Discrepancies between filed returns and unaudited accounts are a common trigger for FIRS investigations.

### 5. Operational Insights
A good auditor does more than check numbers. They identify inefficiencies, control weaknesses, and areas where processes can be improved — providing actionable recommendations for management.

### 6. Regulatory and Contractual Compliance
Government contracts, grants, and many commercial agreements require audited accounts. An up-to-date audit keeps your business eligible for these opportunities.

## The Audit Process

**Planning:** The auditor understands your business, identifies risk areas, and designs an audit plan.

**Fieldwork:** The auditor examines accounting records, verifies transactions, checks internal controls, and confirms balances with third parties (banks, debtors, creditors).

**Reporting:** The auditor issues an independent audit report expressing an opinion on whether the financial statements give a true and fair view.

## Choosing the Right Auditor

Your auditor should be:
- Registered with the Institute of Chartered Accountants of Nigeria (ICAN) or the Association of National Accountants of Nigeria (ANAN)
- Independent of your management and major shareholders
- Experienced in your industry

## How Mikco Corporate Services Can Help

Our audit team at Mikco Corporate Services Ltd conducts thorough, professional audits that go beyond compliance — we help you understand your financial position and strengthen your business. We provide:
- Statutory audits
- Internal audits
- Financial statement preparation and review
- Management letter with recommendations

Contact us today at 0803 391 2475 or visit 55, Ugborikoko Road, Omatseye Plaza, Effurun Warri, Delta State.`,
    publishedAt: new Date("2025-05-18"),
  },
  {
    title: "Nigeria's Finance Act: Key Changes Every Business Owner Must Know",
    slug: "nigeria-finance-act-key-changes-business-owners",
    excerpt:
      "The Finance Act introduces significant amendments to Nigeria's tax laws annually. Staying informed about these changes is critical to maintaining compliance and optimising your tax position.",
    category: "Tax Compliance",
    author: "Mikco Tax Team",
    content: `Nigeria's Finance Act has become an annual legislative fixture, introducing amendments to multiple tax laws simultaneously. Business owners and their accountants must stay ahead of these changes to remain compliant and take advantage of available reliefs and exemptions.

## Background: What Is the Finance Act?

The Finance Act amends existing tax legislation including the Companies Income Tax Act (CITA), Value Added Tax Act (VATA), Personal Income Tax Act (PITA), Customs and Excise Tariff Act, and several others. It is typically signed into law at the start of each year alongside the Appropriation Act (budget).

## Significant Changes Introduced in Recent Finance Acts

### Company Income Tax
- Small companies (turnover under N25 million) are fully exempt from CIT
- Medium companies (N25m – N100m turnover) pay CIT at 20%
- Large companies (above N100m) pay 30%
- Export profits of non-oil companies may enjoy tax holidays under certain conditions

### Value Added Tax
- Standard VAT rate increased to 7.5%
- Expanded list of VAT-exempt goods and services including basic food items, pharmaceutical products, educational materials, and sanitary products
- Digital companies providing services to Nigerian consumers must register for VAT regardless of physical presence

### Withholding Tax Reform
- New consolidated regulations clarify the basis for WHT deduction across various transaction types
- Reduced WHT rates for certain categories
- Electronic filing and remittance now mandatory for companies above threshold

### Capital Gains Tax
- Gains from shares traded on the Nigerian Exchange Group are now subject to CGT
- Exemptions available for certain restructuring transactions

### Stamp Duties
- Electronic transactions above N10,000 attract a N50 stamp duty charge
- Increased penalties for non-compliance with stamp duty obligations

## What This Means for Your Business

1. **Review your tax classification:** Your applicable CIT rate depends on your annual turnover. Ensure your turnover categorisation is accurate.
2. **Check VAT exemptions:** Some businesses previously charging VAT on exempt items may need to update their pricing.
3. **Update payroll systems:** Changes to PITA affect employee income tax deductions.
4. **Digital compliance:** If your business involves digital transactions, ensure e-receipting and reporting are in place.

## The Importance of Professional Tax Advice

Finance Act amendments can be technical and their interaction with existing laws complex. A professional tax advisor helps you:
- Interpret changes accurately
- Implement required updates to your accounting and reporting systems
- Identify new exemptions or incentives you qualify for
- Avoid inadvertent non-compliance

## Mikco Corporate Services: Your Tax Compliance Partner

At Mikco Corporate Services Ltd, we monitor legislative changes and proactively advise our clients. Our taxation team ensures your business remains compliant with every Finance Act amendment while maximising all available tax reliefs.

Call us on 0805 855 5990 or visit us at 55, Ugborikoko Road, Omatseye Plaza, Effurun Warri, Delta State, Nigeria.`,
    publishedAt: new Date("2025-05-28"),
  },
];

async function seedPostsIfEmpty() {
  const existing = await db.select({ id: posts.id }).from(posts).limit(1);
  if (existing.length > 0) return;

  for (const post of SEED_POSTS) {
    await db.insert(posts).values(post);
  }
}

seedPostsIfEmpty().catch(() => {});

router.get("/blog/posts", async (req, res): Promise<void> => {
  const query = ListBlogPostsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const conditions = [eq(posts.published, true)];
  if (query.data.category) {
    conditions.push(eq(posts.category, query.data.category));
  }

  const allPosts = await db
    .select()
    .from(posts)
    .where(and(...conditions))
    .orderBy(desc(posts.publishedAt));

  res.json(ListBlogPostsResponse.parse(allPosts));
});

router.get("/blog/posts/:slug", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.slug) ? req.params.slug[0] : req.params.slug;
  const params = GetBlogPostParams.safeParse({ slug: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [post] = await db
    .select()
    .from(posts)
    .where(and(eq(posts.slug, params.data.slug), eq(posts.published, true)));

  if (!post) {
    res.status(404).json({ error: "Post not found" });
    return;
  }

  res.json(GetBlogPostResponse.parse(post));
});

export default router;
