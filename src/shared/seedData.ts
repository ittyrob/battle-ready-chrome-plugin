import type { BattleCard, Tag } from './types';

export const seedTags: Tag[] = [
  { id: 'tag-1', name: 'enterprise', color: '#6366f1' },
  { id: 'tag-2', name: 'smb', color: '#22c55e' },
  { id: 'tag-3', name: 'pricing', color: '#f59e0b' },
  { id: 'tag-4', name: 'salesforce', color: '#3b82f6' },
  { id: 'tag-5', name: 'hubspot', color: '#f97316' },
  { id: 'tag-6', name: 'pipedrive', color: '#14b8a6' },
  { id: 'tag-7', name: 'zoho', color: '#ef4444' },
  { id: 'tag-8', name: 'monday', color: '#a855f7' },
  { id: 'tag-9', name: 'security', color: '#64748b' },
  { id: 'tag-10', name: 'implementation', color: '#ec4899' },
  { id: 'tag-11', name: 'integrations', color: '#06b6d4' },
  { id: 'tag-12', name: 'reporting', color: '#84cc16' },
  { id: 'tag-13', name: 'timing', color: '#78716c' },
  { id: 'tag-14', name: 'stakeholder', color: '#8b5cf6' },
  { id: 'tag-15', name: 'budget', color: '#d97706' },
];

export const seedCards: BattleCard[] = [
  // ===== COMPETITOR CARDS =====
  {
    id: 'card-comp-1',
    type: 'competitor',
    title: 'vs. Salesforce',
    category: 'Competition',
    tags: ['enterprise', 'salesforce'],
    competitor: 'Salesforce',
    responseFramework: `**Acknowledge their scale, then reframe the conversation around total cost of ownership and time-to-value.**

"Salesforce is a great platform — they've been around for decades. The question isn't whether Salesforce *can* do what you need, it's how long it takes and how much it costs to get there.

Most of our customers who switched from Salesforce tell us they were spending 30-40% of their CRM budget on consultants and admins just to keep the system configured. With us, your team is fully operational in 2 weeks, not 6 months.

Let me ask you this: when was the last time your reps actually *enjoyed* using Salesforce? User adoption is where deals go to die — and that's where we win."`,
    keyDifferentiators: [
      '70% faster implementation — avg 14 days vs. Salesforce\'s 3-6 months',
      '60% lower total cost of ownership over 3 years (no admin army needed)',
      '94% user adoption rate vs. Salesforce\'s industry avg of 58%',
      'Built-in AI coaching that doesn\'t require Einstein add-on pricing',
      'Native integrations with 200+ tools — no middleware required',
    ],
    proofPoints: [
      { type: 'stat', text: '42% faster onboarding for new reps', source: 'Forrester TEI Report 2024' },
      { type: 'case_study', text: 'TechFlow Inc. migrated 400 reps from Salesforce in 3 weeks, saw 31% increase in pipeline velocity within 90 days', source: 'Customer Case Study' },
      { type: 'quote', text: '"We were paying $180K/year for a Salesforce admin. Now our team manages everything themselves."', source: 'VP Sales, CloudMetrics (Series C)' },
    ],
    avoidSaying: [
      'Never bash Salesforce directly — many prospects have stakeholders who championed the Salesforce purchase',
      'Don\'t say "Salesforce is too complicated" — say "your team deserves tools that work for them, not against them"',
      'Avoid the word "simple" — it can sound like we lack features. Use "intuitive" or "streamlined" instead',
    ],
    objection: undefined,
    lastUpdated: '2024-11-15T10:00:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-comp-2',
    type: 'competitor',
    title: 'vs. HubSpot',
    category: 'Competition',
    tags: ['smb', 'hubspot'],
    competitor: 'HubSpot',
    responseFramework: `**Respect the free tier appeal, then highlight the hidden costs of scaling with HubSpot.**

"HubSpot's free CRM is a great starting point — it's how many of our customers first got into CRM. The challenge comes when you scale.

Once you need custom reporting, advanced automation, or more than basic sequences, you hit their paywall hard. Their Sales Enterprise is $150/user/month, and that's before you add the Operations Hub for the data sync features you'll eventually need.

We include all of that in our core platform. No 'Hub' upsells, no contact tier pricing surprises. What you see is what you pay."`,
    keyDifferentiators: [
      'All-inclusive pricing — no Hub upsells or contact-tier gotchas',
      'Advanced reporting included in base tier (HubSpot charges $800/mo extra)',
      'Superior lead scoring powered by ML, not just rule-based',
      'Real-time collaboration features HubSpot doesn\'t offer',
      'Unlimited custom properties and objects (HubSpot caps these by tier)',
    ],
    proofPoints: [
      { type: 'stat', text: 'Customers switching from HubSpot save avg 35% annually at 50+ seats', source: 'Internal Analysis Q3 2024' },
      { type: 'case_study', text: 'GrowthLabs (200-person SaaS) cut CRM spend by $48K/year and got features they were paying extra for with HubSpot', source: 'Customer Interview' },
      { type: 'stat', text: '3x more custom reports created per user vs. HubSpot users', source: 'Product Analytics 2024' },
    ],
    avoidSaying: [
      'Don\'t knock the free tier — acknowledge it has value for early-stage companies',
      'Avoid "HubSpot is just a marketing tool" — they\'ve invested heavily in sales features',
      'Don\'t compare feature-for-feature on marketing automation — that\'s their home turf',
    ],
    objection: undefined,
    lastUpdated: '2024-10-28T14:30:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-comp-3',
    type: 'competitor',
    title: 'vs. Pipedrive',
    category: 'Competition',
    tags: ['smb', 'pipedrive'],
    competitor: 'Pipedrive',
    responseFramework: `**Acknowledge Pipedrive's UX strengths, then show where they hit a ceiling.**

"Pipedrive has a clean, visual pipeline — reps love it. Where teams outgrow Pipedrive is usually around reporting, automation complexity, and managing multiple pipelines at scale.

Pipedrive was built for small sales teams running a single pipeline. Once you have SDRs, AEs, and CSMs all in the system with different workflows, you start feeling the limitations. Our platform handles multi-pipeline, multi-team selling natively without clunky workarounds.

Also, their reporting is pretty basic once you need to slice data across teams or time periods. Our analytics engine gives you the insights a growing sales org needs."`,
    keyDifferentiators: [
      'Multi-pipeline and multi-team architecture built-in',
      'Advanced workflow automation (Pipedrive caps automation in lower tiers)',
      'Built-in revenue forecasting with AI-powered accuracy',
      'Native conversation intelligence (Pipedrive requires add-ons)',
      'Custom roles and permissions for complex org structures',
    ],
    proofPoints: [
      { type: 'stat', text: '48% of Pipedrive customers outgrow the platform within 18 months of scaling past 20 reps', source: 'G2 Review Analysis 2024' },
      { type: 'case_study', text: 'QuickServe migrated from Pipedrive after hitting automation limits, increased deal velocity by 27%' },
      { type: 'quote', text: '"Pipedrive was perfect when we were 5 reps. At 35, we needed something that could grow with us."', source: 'Head of Sales, NexaPoint' },
    ],
    avoidSaying: [
      'Don\'t call Pipedrive "basic" — it\'s well-designed for its target market',
      'Avoid feature comparison on pure UX/simplicity — Pipedrive wins there for small teams',
      'Don\'t oversell complexity — if they have 5 reps and one pipeline, Pipedrive might genuinely be fine',
    ],
    objection: undefined,
    lastUpdated: '2024-11-02T09:15:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-comp-4',
    type: 'competitor',
    title: 'vs. Zoho CRM',
    category: 'Competition',
    tags: ['smb', 'enterprise', 'zoho'],
    competitor: 'Zoho CRM',
    responseFramework: `**Respect the value play, then highlight the UX and support gap.**

"Zoho is impressively affordable, and their suite covers a lot of ground. Where we consistently hear frustration from Zoho customers is around user experience, support quality, and the time it takes to configure things properly.

Zoho has a LOT of features, but they're often buried in menus and require significant setup. Our approach is to surface the right tools at the right time — your reps spend less time clicking and more time selling.

Also, when something breaks, our average support response time is under 2 hours. Zoho's standard support can take 24-48 hours, and premium support is an add-on."`,
    keyDifferentiators: [
      'Intuitive UX that requires minimal training (2-hour onboarding vs Zoho\'s 2-day)',
      'Premium support included — avg 90-min response time vs. Zoho\'s 24-48hr standard',
      'AI insights natively integrated, not bolted on like Zoho\'s Zia',
      'Modern API-first architecture vs. Zoho\'s legacy platform constraints',
      'Purpose-built for sales teams, not a horizontal suite trying to do everything',
    ],
    proofPoints: [
      { type: 'stat', text: '85% less time spent on CRM configuration vs. Zoho', source: 'Customer Survey 2024' },
      { type: 'quote', text: '"Zoho had every feature imaginable — the problem was finding them. Our reps just stopped using it."', source: 'Sales Director, BrightPath Solutions' },
      { type: 'stat', text: 'NPS score of 72 vs. Zoho CRM\'s score of 31', source: 'G2 2024' },
    ],
    avoidSaying: [
      'Don\'t trash the price — Zoho\'s pricing is genuinely competitive',
      'Avoid "you get what you pay for" — it sounds dismissive and elitist',
      'Don\'t compare on breadth of suite — we\'re not trying to be an everything platform',
    ],
    objection: undefined,
    lastUpdated: '2024-10-20T16:45:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-comp-5',
    type: 'competitor',
    title: 'vs. Monday Sales CRM',
    category: 'Competition',
    tags: ['smb', 'monday'],
    competitor: 'Monday Sales CRM',
    responseFramework: `**Acknowledge the project management strength, then draw the line between PM tools and real CRMs.**

"Monday.com built an incredible project management platform. Their Sales CRM is relatively new, and it's essentially their PM tool with a sales skin on top.

That works fine if you need basic deal tracking. But once you need real sales intelligence — lead scoring, pipeline forecasting, automated sequences, call recording, or compliance-grade audit trails — you'll find gaps.

The teams that thrive with us are the ones who want a CRM that thinks like a salesperson, not a project manager. Boards and timelines are great for projects, but selling requires different muscle."`,
    keyDifferentiators: [
      'Purpose-built CRM vs. PM tool with CRM features bolted on',
      'Native email sequences and call tracking (Monday requires integrations)',
      'AI-powered deal scoring and forecasting (Monday has no equivalent)',
      'Deep sales analytics — not just board views and charts',
      'Built-in compliance features for regulated industries',
    ],
    proofPoints: [
      { type: 'stat', text: 'Sales teams using purpose-built CRMs close 23% more deals than those using adapted PM tools', source: 'Gartner 2024' },
      { type: 'case_study', text: 'DataSync tried Monday Sales CRM for 6 months, switched to us after realizing they needed proper forecasting — pipeline accuracy improved 41%' },
      { type: 'quote', text: '"Monday was great for tracking tasks. But selling isn\'t a task board — we needed real sales intelligence."', source: 'CRO, Velocity Partners' },
    ],
    avoidSaying: [
      'Don\'t say "Monday isn\'t a real CRM" — it will offend champions who chose it',
      'Avoid comparing on project management features — that\'s not our game',
      'Don\'t bring up Monday if the prospect hasn\'t — it can validate them as a competitor',
    ],
    objection: undefined,
    lastUpdated: '2024-11-08T11:20:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },

  // ===== OBJECTION CARDS =====
  {
    id: 'card-obj-1',
    type: 'objection',
    title: 'Too Expensive',
    category: 'Pricing',
    tags: ['pricing', 'budget', 'enterprise'],
    objection: 'Your pricing is too high. We can get something similar for less.',
    responseFramework: `**Don't defend the price. Reframe around ROI and total cost of ownership.**

"I hear you — and price absolutely should be part of the equation. Can I share what our customers typically find when they do the full cost comparison?

The sticker price on our platform is higher than some alternatives. But when you factor in:
- Implementation costs (we include onboarding — most competitors charge $10K-50K)
- Admin overhead (you won't need a dedicated admin — that's $80-120K/year saved)
- Lost productivity from poor adoption (our 94% adoption rate means reps actually use it)

Most teams find we're actually 30-40% *cheaper* over 3 years.

What if we build a custom ROI model together? I can show you exactly where the savings come from for a team your size."`,
    keyDifferentiators: [
      'All-inclusive pricing — onboarding, support, and all features included',
      'No hidden costs for integrations, API access, or premium support',
      'Average 35% lower TCO over 3 years vs. competitors',
      'ROI typically realized within 90 days of deployment',
    ],
    proofPoints: [
      { type: 'stat', text: 'Average customer ROI of 312% over 3 years', source: 'Forrester TEI Study 2024' },
      { type: 'stat', text: '90-day average payback period', source: 'Customer Success Data' },
      { type: 'case_study', text: 'SaaSWorks saved $220K in year one by eliminating admin costs and consolidating 4 tools into our platform' },
    ],
    avoidSaying: [
      'Never say "you get what you pay for" — it\'s condescending',
      'Don\'t immediately offer a discount — it undermines value positioning',
      'Avoid "compared to what?" in a confrontational tone',
      'Don\'t badmouth cheaper alternatives — focus on our value, not their shortcomings',
    ],
    competitor: undefined,
    lastUpdated: '2024-11-12T08:00:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-obj-2',
    type: 'objection',
    title: 'We\'re Happy With Current Vendor',
    category: 'Competition',
    tags: ['enterprise', 'smb'],
    objection: 'We\'re happy with what we\'re using right now. We don\'t see a reason to switch.',
    responseFramework: `**Don't challenge their satisfaction. Plant a seed of curiosity.**

"That's great to hear — and honestly, switching CRMs is a big decision, so you shouldn't do it unless there's a clear win.

I'm not here to convince you that your current tool is bad. But I am curious: if you could wave a magic wand and improve one thing about your current setup, what would it be?

*[Listen carefully — this reveals the gap]*

That's actually one of the top reasons teams come to us. We've seen [specific solution to their pain]. Would it be worth 20 minutes to see how we solve that specific problem? No pressure to switch — just an informed comparison."`,
    keyDifferentiators: [
      'Seamless migration path — we handle data transfer at no cost',
      'Side-by-side comparison program — try us for 30 days alongside current tool',
      'Dedicated migration specialist assigned to every switching customer',
      'Contract buyout program for customers mid-contract with competitors',
    ],
    proofPoints: [
      { type: 'stat', text: '89% of customers who do a side-by-side trial choose to switch permanently', source: 'Sales Operations Data 2024' },
      { type: 'quote', text: '"We thought we were happy with our CRM until we saw what we were missing. The comparison made the decision obvious."', source: 'VP Revenue, ScaleStack' },
    ],
    avoidSaying: [
      'Never say "your current tool is outdated/bad/limited" — respect their choice',
      'Don\'t push for a meeting if they\'re clearly not interested — leave the door open',
      'Avoid "but have you looked at X feature" rapid-fire — it feels desperate',
    ],
    competitor: undefined,
    lastUpdated: '2024-11-10T13:00:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-obj-3',
    type: 'objection',
    title: 'Not the Right Time',
    category: 'Timing',
    tags: ['timing'],
    objection: 'This isn\'t a priority right now. Maybe next quarter.',
    responseFramework: `**Validate the timing concern, then quantify the cost of waiting.**

"Totally understand — timing matters, and I don't want to push something that doesn't fit your current priorities.

Quick question though: what's driving the timing? Is it budget cycle, bandwidth, or something else?

*[If budget]* — "Makes sense. What if we lock in current pricing now and defer the start date? That way you get today's rate without the immediate commitment."

*[If bandwidth]* — "Our implementation team does 90% of the heavy lifting. The average time commitment from your team is about 4 hours total over 2 weeks. Would that change the equation?"

*[If unclear priority]* — "Let me share a quick stat: teams that delay CRM improvements by one quarter typically see a compounding 8-12% decline in pipeline accuracy. That translates to real revenue. What if we did a quick pipeline health assessment — free, no commitment — so you can see exactly what waiting is costing you?"`,
    keyDifferentiators: [
      'Lightning-fast implementation — only 4 hours of customer team time needed',
      'Price-lock program for future-start contracts',
      'Free pipeline health assessment with no purchase commitment',
      'Phased rollout option — start with one team, expand when ready',
    ],
    proofPoints: [
      { type: 'stat', text: 'Companies that delay CRM improvements see 8-12% quarterly decline in pipeline accuracy', source: 'CSO Insights 2024' },
      { type: 'stat', text: 'Average implementation requires only 4 hours of customer team time', source: 'Implementation Data' },
      { type: 'case_study', text: 'NovaTech initially said "next quarter" — our free pipeline assessment showed $1.2M in at-risk deals. They started immediately.' },
    ],
    avoidSaying: [
      'Never say "there\'s no better time than now" — it\'s pushy and generic',
      'Don\'t create false urgency with arbitrary deadlines',
      'Avoid "your competitors are already using us" unless you can back it up',
    ],
    competitor: undefined,
    lastUpdated: '2024-11-05T10:30:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-obj-4',
    type: 'objection',
    title: 'Need to Talk to My Team',
    category: 'Stakeholder',
    tags: ['stakeholder', 'enterprise'],
    objection: 'I need to discuss this with my team/boss/the board before making a decision.',
    responseFramework: `**Support the consensus process, then arm your champion.**

"Absolutely — a decision like this should have the right people involved. Who else would be part of the conversation, and what are their top priorities?

*[Listen for the decision-making structure]*

Here's what I'd suggest: let me put together a one-pager tailored to each stakeholder's concerns. For your CFO, I'll focus on ROI and TCO. For your VP Sales, I'll highlight adoption rates and rep productivity. For IT, I'll cover security and integration specs.

I can also join that conversation if it would be helpful — not to sell, but to answer technical questions in real-time so nothing gets lost in translation.

Would it help if I also shared a 3-minute video walkthrough they can watch beforehand? That way everyone comes in with the same baseline."`,
    keyDifferentiators: [
      'Custom stakeholder briefing documents for each buyer persona',
      'Executive-ready ROI presentations generated in minutes',
      'Technical security documentation ready for IT review',
      'Champion enablement kit — slides, one-pagers, and video walkthroughs',
    ],
    proofPoints: [
      { type: 'stat', text: 'Average B2B buying committee has 6-10 members — our champion kit addresses all personas', source: 'Gartner 2024' },
      { type: 'stat', text: 'Deals with champion enablement materials close 40% faster', source: 'Internal Sales Data' },
      { type: 'quote', text: '"The stakeholder docs they gave me made the internal sell easy. My CFO was convinced before the demo."', source: 'Sales Manager, DataPulse' },
    ],
    avoidSaying: [
      'Never ask "are you the decision-maker?" — it\'s condescending',
      'Don\'t say "let me talk to your boss directly" — go through your champion',
      'Avoid pressuring for a multi-stakeholder meeting too early — earn it',
    ],
    competitor: undefined,
    lastUpdated: '2024-10-30T15:00:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-obj-5',
    type: 'objection',
    title: 'Your Product is Missing Feature X',
    category: 'Product',
    tags: ['enterprise'],
    objection: 'We need [specific feature] and your product doesn\'t have it.',
    responseFramework: `**Validate the need, explore the workflow, then bridge or be honest.**

"That's a fair point — [Feature X] matters for your workflow. Help me understand: what does your team specifically use [Feature X] for? Walk me through the workflow.

*[Listen carefully — often the feature name maps to a different underlying need]*

*[If we solve it differently]*: "We don't have a button labeled [Feature X], but we solve that workflow through [our approach]. Let me show you — most customers actually prefer our method because [benefit]. Can I walk you through it?"

*[If it's genuinely missing]*: "You're right — we don't have that today. I want to be upfront about that. What I can tell you is that it's on our roadmap for [timeline] based on customer demand. In the meantime, here's how our current customers work around it: [workaround]. Would that work for your team, or is this an absolute deal-breaker?"

*[If deal-breaker]*: "I respect that. Let me check with our product team on timeline and priority. Can I circle back by Friday with a concrete answer?"`,
    keyDifferentiators: [
      'Transparent product roadmap shared with prospects',
      'Customer-driven feature prioritization — prospects can influence roadmap',
      'Extensive API for custom integrations and workflows',
      'Quarterly release cycle — fastest in the industry',
    ],
    proofPoints: [
      { type: 'stat', text: '92% of "missing feature" objections are resolved by showing alternative workflows', source: 'Sales Engineering Data' },
      { type: 'stat', text: '4 major releases per year with avg 40 new features each', source: 'Product Release Notes 2024' },
      { type: 'quote', text: '"They were honest about what they didn\'t have. That built more trust than any competitor who overpromised."', source: 'CTO, Meridian Health' },
    ],
    avoidSaying: [
      'Never promise features that aren\'t confirmed on the roadmap',
      'Don\'t say "you don\'t really need that" — it invalidates their workflow',
      'Avoid "no one has ever asked for that" — even if true, it sounds dismissive',
    ],
    competitor: undefined,
    lastUpdated: '2024-11-01T09:00:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-obj-6',
    type: 'objection',
    title: 'We Had a Bad Experience Before',
    category: 'Trust',
    tags: ['enterprise', 'smb'],
    objection: 'We tried switching CRMs before and it was a disaster. We\'re not going through that again.',
    responseFramework: `**Empathize deeply, then differentiate your implementation approach.**

"I'm sorry to hear that — a bad CRM migration can be really painful. Would you mind sharing what went wrong? I want to make sure we'd do things differently.

*[Listen — common failure points: data loss, poor training, no adoption, timeline overrun]*

Thank you for sharing that. Here's how we specifically address [their pain]:

**Data migration**: We do a full parallel run. Your old system stays live until you've verified every record transferred correctly. Zero data loss guarantee — it's in the contract.

**Adoption**: We don't just train and leave. Our Customer Success team embeds with your team for 30 days post-launch. If adoption drops below 80%, we extend at no cost.

**Timeline**: We commit to a hard go-live date in writing. If we miss it, your first quarter is free.

What would need to be true for you to feel confident this time would be different?"`,
    keyDifferentiators: [
      'Zero data loss guarantee written into every contract',
      'Parallel-run migration — old system stays live until verified',
      '30-day embedded Customer Success post-launch',
      'Go-live date SLA — first quarter free if we miss it',
      'Dedicated migration specialist with avg 200+ migrations completed',
    ],
    proofPoints: [
      { type: 'stat', text: '99.97% data accuracy rate across 2,000+ migrations', source: 'Implementation Data 2024' },
      { type: 'stat', text: '100% on-time go-live record in the past 18 months', source: 'Operations Report' },
      { type: 'case_study', text: 'RevBoost had a catastrophic Salesforce migration before coming to us. We completed their migration in 12 days with zero data discrepancies. Now our top reference customer.' },
    ],
    avoidSaying: [
      'Don\'t minimize their past experience — "it won\'t be like that this time" isn\'t enough',
      'Never blame their previous vendor by name — it feels unprofessional',
      'Avoid "trust us" — show them the contractual guarantees instead',
    ],
    competitor: undefined,
    lastUpdated: '2024-11-07T14:00:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-obj-7',
    type: 'objection',
    title: 'Can You Send Me More Info?',
    category: 'Engagement',
    tags: ['smb'],
    objection: 'This sounds interesting. Can you just send me some information to review?',
    responseFramework: `**Don't just send a PDF into the void. Qualify the interest and create a next step.**

"Absolutely — I'll send you something tailored to your situation. To make sure I send the right materials, can I ask a couple of quick questions?

1. What's the biggest challenge your team is facing with [sales/CRM] right now?
2. Are you actively evaluating solutions, or is this more exploratory?
3. Besides yourself, who else would be reviewing the materials?

*[Based on answers, tailor your response]*

"I'll put together a custom brief covering [their specific challenges] with relevant case studies. I'll include a 3-minute video walkthrough so your team can see the product in action.

Can I suggest we book a 15-minute call for [specific day] after you've had a chance to review? That way I can answer any questions while it's fresh. Does [Tuesday/Thursday] work better?"

*[If they resist a follow-up meeting]* — "No problem. I'll include my calendar link in the email — book time whenever it makes sense. Would it be helpful if I also shared a self-guided demo you can explore on your own?"`,
    keyDifferentiators: [
      'Personalized content packages, not generic PDFs',
      'Self-guided interactive demo available for async exploration',
      '3-minute product walkthrough videos by use case',
      'Custom ROI calculator they can play with independently',
    ],
    proofPoints: [
      { type: 'stat', text: 'Personalized follow-ups convert 3x higher than generic collateral sends', source: 'Internal Sales Data' },
      { type: 'stat', text: '67% of self-guided demo users book a live demo within 7 days', source: 'Marketing Analytics 2024' },
    ],
    avoidSaying: [
      'Don\'t just say "sure!" and send a generic brochure — this is a buying signal, treat it as one',
      'Avoid "let me add you to our newsletter" — that\'s a downgrade from personal outreach',
      'Don\'t send more than 3 attachments — it\'s overwhelming and nothing gets read',
    ],
    competitor: undefined,
    lastUpdated: '2024-10-25T11:00:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },

  // ===== FEATURE COMPARISON CARDS =====
  {
    id: 'card-feat-1',
    type: 'feature_comparison',
    title: 'Reporting & Analytics Comparison',
    category: 'Product',
    tags: ['reporting', 'enterprise'],
    competitor: 'Industry',
    responseFramework: `**Our reporting is a strategic advantage — position it as revenue intelligence, not just dashboards.**

"Every CRM has reports. The question is: do your reports help you *make decisions* or just look at what already happened?

**What most CRMs give you**: Static dashboards, canned reports, basic filtering. You export to Excel for anything meaningful.

**What we give you**: Real-time revenue intelligence. Our analytics engine answers questions like:
- Which deals are actually going to close this quarter? (AI-powered forecast, not gut feel)
- Where are reps losing deals in the pipeline? (Stage-by-stage conversion analysis)
- What separates your top performers from the rest? (Activity pattern analysis)
- Which accounts are showing buying signals right now? (Intent scoring)

All of this is self-serve. No BI team needed. No SQL. Just drag, drop, and discover."`,
    keyDifferentiators: [
      'AI-powered forecasting with 94% accuracy (vs. industry avg of 68%)',
      'Self-serve analytics — no BI team or SQL knowledge required',
      'Real-time data (competitors batch-update every 4-24 hours)',
      '50+ pre-built revenue intelligence templates',
      'Natural language queries — ask questions in plain English',
      'Unlimited custom dashboards (most competitors cap at 10-25)',
    ],
    proofPoints: [
      { type: 'stat', text: '94% forecast accuracy vs. 68% industry average', source: 'Product Analytics 2024' },
      { type: 'stat', text: '73% reduction in time spent building reports', source: 'Customer Survey 2024' },
      { type: 'case_study', text: 'FinanceHub eliminated their $90K/year BI tool subscription after switching — our built-in analytics covered everything', source: 'Customer ROI Study' },
    ],
    avoidSaying: [
      'Don\'t trash Excel — many teams genuinely need it for financial modeling. Just position our tool as the front end.',
      'Avoid "we have more charts" — that\'s not the point. Focus on insights, not visuals.',
    ],
    objection: undefined,
    lastUpdated: '2024-11-14T09:30:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-feat-2',
    type: 'feature_comparison',
    title: 'Integration Ecosystem',
    category: 'Product',
    tags: ['integrations', 'enterprise'],
    competitor: 'Industry',
    responseFramework: `**Position our integrations as "depth, not just breadth" — everyone claims 200+ integrations.**

"Every CRM website says '200+ integrations.' The real question is: are those real, maintained integrations with bi-directional data sync? Or are they basic Zapier connections that break when APIs change?

Here's our approach:

**Tier 1 integrations** (50+ tools): Deep, bi-directional, real-time sync. These are tools like Slack, Gmail, Outlook, Zoom, Gong, LinkedIn Sales Nav, Marketo, Intercom, Stripe, and QuickBooks. We maintain these with dedicated engineering teams and guarantee uptime.

**Tier 2 integrations** (150+ tools): Solid one-directional or event-based integrations via our native connector library. Reliable, tested, and supported.

**Custom**: Our REST API is fully documented with SDKs in Python, JavaScript, Ruby, and Go. Average time to build a custom integration: 2 days, not 2 months.

We also have a unified integration dashboard where you can monitor every data flow, see sync status, and troubleshoot issues without filing a support ticket."`,
    keyDifferentiators: [
      '50+ Tier 1 bi-directional integrations with dedicated engineering teams',
      'Real-time sync (not batch) for all Tier 1 integrations',
      'Unified integration monitoring dashboard',
      'Full REST API with SDKs in 4 languages',
      'Average custom integration build time: 2 days',
      'Native LinkedIn Sales Navigator integration (most competitors charge extra)',
    ],
    proofPoints: [
      { type: 'stat', text: '99.9% integration uptime across all Tier 1 connectors in 2024', source: 'Status Page Data' },
      { type: 'stat', text: 'Average custom integration built in 2 days vs. industry avg of 3 weeks', source: 'Developer Survey' },
      { type: 'case_study', text: 'Meridian Corp connected 12 tools in their first week — took 3 months with their previous CRM', source: 'Customer Interview' },
    ],
    avoidSaying: [
      'Don\'t claim "we integrate with everything" — be specific about depth and quality',
      'Avoid "Zapier handles the rest" — prospects want native reliability',
    ],
    objection: undefined,
    lastUpdated: '2024-11-11T16:00:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
  {
    id: 'card-feat-3',
    type: 'feature_comparison',
    title: 'Onboarding & Implementation',
    category: 'Implementation',
    tags: ['implementation', 'enterprise', 'smb'],
    competitor: 'Industry',
    responseFramework: `**Implementation is our secret weapon — lead with speed and low customer effort.**

"Here's what a typical CRM implementation looks like: 3-6 months, $50-150K in consulting fees, a dedicated internal team of 3-5 people, and at the end of it, maybe 60% of reps actually use the thing.

Here's what ours looks like:

**Week 1**: Kickoff + data migration. Our team handles 90% of the work. Your commitment: 2 hours.
**Week 2**: Configuration + workflow setup. We build it, you review it. Your commitment: 2 hours.
**Week 3**: Training + parallel run. Live training sessions + on-demand video library. Your commitment: 2 hours per rep.
**Week 4**: Go-live + embedded support. Our CS team sits in your Slack channel for 30 days.

Total customer effort: ~20 hours for a team of 50. Total cost: $0 (included in subscription).

Compare that to Salesforce ($50-150K implementation), HubSpot ($3-10K onboarding fee), or Dynamics ($100K+ typical consulting engagement)."`,
    keyDifferentiators: [
      '14-day average implementation (industry avg: 90-180 days)',
      '$0 implementation cost (included in subscription)',
      'Only 4 hours of customer team time needed for setup',
      '30-day embedded Customer Success post-launch',
      '94% user adoption rate at go-live (industry avg: 58%)',
      'On-demand video training library with role-specific paths',
    ],
    proofPoints: [
      { type: 'stat', text: '14-day average time to go-live across 500+ implementations', source: 'Implementation Data 2024' },
      { type: 'stat', text: '94% user adoption at 30 days post-launch', source: 'Customer Success Metrics' },
      { type: 'case_study', text: 'CloudBridge had 150 reps live in 11 days with 97% adoption. Previous CRM took 5 months and never exceeded 65% adoption.' },
      { type: 'quote', text: '"I\'ve done 4 CRM implementations in my career. This was the only one that was actually painless."', source: 'VP Operations, Apex Digital' },
    ],
    avoidSaying: [
      'Don\'t say "zero effort" — there is *some* effort required and you need to be honest about it',
      'Avoid promising exact timelines before scoping — 14 days is the average, not a guarantee for complex setups',
    ],
    objection: undefined,
    lastUpdated: '2024-11-13T12:00:00Z',
    createdBy: 'Sales Enablement Team',
    isArchived: false,
  },
];
