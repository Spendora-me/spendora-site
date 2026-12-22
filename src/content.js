// All page copy lives here so it can be edited without touching components.

export const tickerItems = [
  'Margin-blind bidding', 'High-return regions', 'COD orders that never deliver',
  'Ads on out-of-stock SKUs', 'Double-counted conversions', 'Audience overlap',
  'Creative fatigue', 'Branded search cannibalisation',
  "Retargeting people who'd buy anyway", 'Low-margin best-sellers',
]



export const rules = [
  { not: 'Running your ads', title: 'An independent second opinion', text: 'Keep your agency or in-house team. We check the work against your P&L.' },
  { not: '% of ad spend fees', title: 'Paid on margin, not budget', text: 'Our retainer is tied to margin improvement, never to how much you spend.' },
  { not: 'ROAS as the goal', title: 'Profit on ad spend', text: "We measure what's left after COGS, shipping, payment fees and returns." },
  { not: 'Long lock-ins', title: 'Start with one audit', text: 'A fixed-price audit first. Continue only if the findings are worth it.' },
]

export const leaks = [
  { title: 'Margin-blind bidding', text: 'Algorithms optimise for revenue, so they happily scale best-sellers that make the least profit per order.' },
  { title: 'RTO, COD and return losses', text: 'Orders that are never delivered or come back still count as conversions. We trace which campaigns, audiences and regions drive them.' },
  { title: 'Stock mismatch', text: "Ads keep running on products that are out of stock, or that you're about to discontinue." },
  { title: 'Attribution gaps', text: 'Meta, Google and your store each claim the same sale. We reconcile platform numbers with actual orders.' },
  { title: 'Audience overlap and fatigue', text: 'Campaigns bidding against each other, and the same people seeing the same ad until it stops working.' },
  { title: 'Paying for customers you already have', text: 'Branded search and retargeting that take credit for buyers who were coming back anyway.' },
]

// NOTE: timelines below are placeholders, not yet confirmed by the founders.
export const steps = [
  { when: 'Day 1', title: 'Share access', text: 'Read-only access to Meta and Google Ads, plus your order export and product costs.' },
  { when: 'Days 2–6', title: 'Reconcile', text: 'We match every campaign to real orders, margins, RTO and stock levels.' },
  { when: 'Day 7', title: 'Leak report', text: 'A walkthrough call with every leak sized in your currency and ranked by impact.' },
  { when: 'After', title: 'Fix and track', text: 'Hand the list to your team, or run a 60-day pilot where we track the fixes with them.' },
]

export const plans = [
  {
    name: 'Profit Leak Audit', price: '₹19,999', unit: 'one-time', badge: 'Free for our first 3 brands', featured: true,
    sub: 'A one-off diagnosis of your Meta and Google spend.',
    items: ['Campaign-level profit (POAS) view', 'Return, stock and margin leaks sized in cash', 'Ranked fix list', 'Walkthrough call with founders'],
    cta: 'Request the audit',
  },
  {
    name: '60-day pilot', price: '₹35,000', unit: '/ month',
    sub: 'We work alongside your team while the fixes go live.',
    items: ['Everything in the audit', 'Weekly profit tracking', 'Fix recommendations as data changes', 'Before / after margin report'],
    cta: 'Talk about a pilot',
  },
  {
    name: 'Retainer', label: 'Ongoing retainer', price: '₹40,000', unit: '/ month',
    sub: '+ 10% of the margin improvement we help deliver.',
    items: ['Continuous spend audits', 'Monthly profit review', 'Our fee rises only if your margin does'],
    cta: 'Discuss a retainer',
  },
]

export const founders = [
  { initials: 'OPS', title: 'Operations and finance', text: 'Background in ERP, supply chain and P&L. Knows where margins hide in COGS, inventory and returns.' },
  { initials: 'AD', title: 'Ad technology', text: 'Background in adtech and campaign data. Knows how the platforms bid, attribute and report.' },
]

export const faqs = [
  { q: 'What is a Profit Leak Audit?', a: 'A Profit Leak Audit is a one-off review of your Meta and Google ad spend against your product costs, shipping, returns and stock. It shows which campaigns make a profit, where money is leaking, and what to fix first. Our access to your ad accounts is read-only.' },
  { q: 'Do you run or manage our ads?', a: "No. Your agency or in-house team keeps running the account. We analyse the data and tell you what's leaking and what to change." },
  { q: 'What access do you need?', a: 'Read-only access to Meta Ads Manager and Google Ads, your order export (Shopify or similar) with delivery status, and a sheet of product costs. We never need permission to edit or spend.' },
  { q: 'Who is this for?', a: 'D2C and e-commerce brands that spend meaningfully on Meta and Google ads, wherever they sell. It matters most for brands with cash-on-delivery, high return rates or a wide range of product margins.' },
  { q: 'Will this upset our current agency?', a: "It doesn't have to. The report is about where the business loses money, which often depends on data the agency never had, like margins, RTO and stock." },
  { q: "What's POAS?", a: 'Profit on ad spend: profit left after product costs, shipping, payment fees and returns, divided by ad spend. A POAS above 1 means the ads paid for themselves.' },
  { q: 'How do we get started?', a: "Fill in the form below. We'll reply to set up a short call, then share the list of exports and access we need." },
]

export const CONTACT_HINT = "Can't find your answer? Ask us in the form below."
