export const REVENUE_DATA = [
  { year: '2023', revenue: 4631.7 },
  { year: '2024', revenue: 5373.3 },
  { year: '2025', revenue: 5878.1 },
]

export const MARGIN_DATA = [
  { year: '2024', restaurantMargin: 17.1, netMargin: 8.1 },
  { year: '2025', restaurantMargin: 15.5, netMargin: 6.9 },
]

export const EARNINGS_DATA = [
  { year: '2024', netIncome: 433.6, eps: 6.47 },
  { year: '2025', netIncome: 405.6, eps: 6.1 },
]

export const STOCK_DASHBOARD = [
  { label: 'Current price', value: '$163.28' },
  { label: '5-year CAGR', value: '10.1%' },
  { label: 'Peak pullback', value: '-18.4%' },
  { label: 'Dividend yield', value: '1.84%' },
]

export const STOCK_SIGNALS = [
  {
    title: 'After a strong 2024 run, the market reset',
    body: 'The stock workbook shows Texas Roadhouse down 18.4% from its peak, which suggests investors are rechecking how much growth was already priced in.',
  },
  {
    title: 'Returns still come with real volatility',
    body: 'The same workbook reports 25% annualized volatility and a 0.31 Sharpe ratio, which means the stock story is positive over time but not smooth month to month.',
  },
  {
    title: 'Seasonality matters',
    body: 'The dashboard flags Q1 and Q4 as stronger periods and Q3 as weaker, which fits the broader idea that demand strength does not erase operating and consumer-spend cycles.',
  },
]

export const PRICE_PERCEPTION_DATA = [
  { bucket: '$10-$20', foodRating: 4.58, reviews: 108 },
  { bucket: '$20-$30', foodRating: 4.46, reviews: 242 },
  { bucket: '$30-$40', foodRating: 4.31, reviews: 68 },
  { bucket: '$40-$50', foodRating: 4.57, reviews: 37 },
  { bucket: '$100+', foodRating: 3.59, reviews: 22 },
]

export const SYSTEM_SCALE_DATA = [
  { year: '2024', companyOwned: 666, franchised: 118, total: 784 },
  { year: '2025', companyOwned: 714, franchised: 102, total: 816 },
]

export const COMPANY_SNAPSHOT = [
  { label: 'Founded', value: '1993', detail: 'First restaurant opened in Clarksville, Indiana.' },
  { label: 'Revenue', value: '$5.88B', detail: '2025 total revenue reported in the 10-K.' },
  { label: 'Employees', value: '101K', detail: 'Approximate employee count at year-end 2025.' },
  { label: 'Footprint', value: '49+1+10', detail: '49 states, one U.S. territory, and ten foreign countries.' },
]

export const BUSINESS_MODEL = [
  {
    title: 'What the company does',
    desc: 'Texas Roadhouse operates predominantly in casual dining, with a moderately priced, full-service restaurant model built around steaks, ribs, sides, and a high-energy dine-in experience.',
  },
  {
    title: 'How the company makes money',
    desc: 'The 10-K says revenue comes primarily from food and beverage sales at company restaurants, with additional franchise-related revenue and royalty-based retail product revenue.',
  },
  {
    title: 'How the system is structured',
    desc: 'At the end of 2025, the system included 714 company-owned restaurants and 102 franchised restaurants.',
  },
  {
    title: 'Brand promise',
    desc: 'The company mission in the 2025 10-K is “Legendary Food, Legendary Service®.”',
  },
]

export const LEADERSHIP = [
  {
    title: 'Chief Executive Officer',
    name: 'Gerald L. Morgan',
    detail: 'Appointed CEO in March 2021 and listed as Chief Executive Officer in the 2025 10-K.',
  },
  {
    title: 'President',
    name: 'Regina A. Tobin',
    detail: 'Appointed President in January 2023 and listed as President in the 2025 10-K.',
  },
]

export const CITY_DATA = [
  { state: 'CA', stateName: 'California', composite: 4.49 },
  { state: 'FL', stateName: 'Florida', composite: 4.49 },
  { state: 'AZ', stateName: 'Arizona', composite: 4.42 },
  { state: 'OH', stateName: 'Ohio', composite: 4.39 },
  { state: 'PA', stateName: 'Pennsylvania', composite: 4.27 },
  { state: 'TX', stateName: 'Texas', composite: 4.26 },
  { state: 'CO', stateName: 'Colorado', composite: 4.25 },
  { state: 'IN', stateName: 'Indiana', composite: 4.15 },
  { state: 'NC', stateName: 'North Carolina', composite: 4.12 },
  { state: 'WA', stateName: 'Washington', composite: 4.08 },
]

export const STRENGTHS_DATA = [
  { name: 'Bread and butter', mentions: 76 },
  { name: 'Fast service', mentions: 44 },
  { name: 'Steak quality', mentions: 42 },
  { name: 'Value for money', mentions: 30 },
  { name: 'Family friendly', mentions: 23 },
]

export const PROBLEMS_DATA = [
  { name: 'Steak cook issues', mentions: 52 },
  { name: 'Order errors', mentions: 36 },
  { name: 'Wait time complaints', mentions: 32 },
  { name: 'Service attitude', mentions: 31 },
  { name: 'Cold or old food', mentions: 31 },
  { name: 'Management issues', mentions: 21 },
  { name: 'Cleanliness', mentions: 19 },
  { name: 'Large group issues', mentions: 16 },
  { name: 'To-go issues', mentions: 12 },
  { name: 'Birthday experience fail', mentions: 9 },
]

export const WAIT_TIME_DATA = [
  { name: 'No wait', value: 131 },
  { name: 'Up to 10 min', value: 103 },
  { name: '10-30 min', value: 78 },
  { name: '30-60 min', value: 29 },
  { name: '1+ hour', value: 22 },
]

export const SURVEY_DATA = {
  totalRespondents: 32,
  avgBangForBuck: 3.9,
  avgSatisfaction: 3.7,
  ageGroup1824: 84,
  firstVisit: 31,
  drinksOverpriced: 19,
  ratings: [
    { category: 'Bang for buck', score: 3.9 },
    { category: 'Overall satisfaction', score: 3.7 },
  ],
  whyChoose: [
    { reason: 'Free bread and peanuts', count: 26 },
    { reason: 'Fun atmosphere', count: 22 },
    { reason: 'Large portions', count: 18 },
    { reason: 'Affordable prices', count: 16 },
    { reason: 'High quality food', count: 10 },
    { reason: 'Great service', count: 7 },
  ],
  visitFrequency: [
    { label: 'A few times a year', pct: 56 },
    { label: 'First visit', pct: 31 },
    { label: 'Once a month', pct: 6 },
    { label: 'Other', pct: 6 },
  ],
}

export const TIMELINE = [
  {
    year: '1993',
    title: 'First restaurant opens',
    desc: 'Texas Roadhouse opened its first restaurant in Clarksville, Indiana. The 2025 10-K credits late founder W. Kent Taylor with starting the concept there.',
  },
  {
    year: '1999',
    title: 'The concept finds its rhythm',
    desc: 'By 1999, the chain had grown to 67 restaurants and about $71 million in revenue, showing that the model was working beyond its first few openings.',
  },
  {
    year: '2004',
    title: 'IPO funds the next stage',
    desc: 'Texas Roadhouse went public on NASDAQ at $17.50 per share, raising roughly $159 million and giving the company capital for a much larger expansion phase.',
  },
  {
    year: '2011',
    title: 'International expansion begins',
    desc: 'The first international Texas Roadhouse opened in Dubai Mall, marking the point where the brand started to travel outside the United States.',
  },
  {
    year: '2021',
    title: 'Leadership shifts to the next era',
    desc: 'Jerry Morgan became Chief Executive Officer in March 2021, creating a clear handoff from the founder era to the current leadership team.',
  },
  {
    year: '2025',
    title: 'The brand reaches full national scale',
    desc: 'By year-end 2025, the system had 816 restaurants, including 714 company-owned units and 102 franchised restaurants, with locations across 49 states, one U.S. territory, and ten foreign countries.',
  },
]

export const PILLARS = [
  {
    icon: '★',
    title: 'Casual dining steakhouse focus',
    desc: 'Texas Roadhouse competes in casual dining with a menu and experience built around steaks, ribs, chicken, sides, and a high-energy dine-in environment.',
  },
  {
    icon: '🍞',
    title: 'Recognizable in-store experience',
    desc: 'Bread, honey cinnamon butter, portions, and atmosphere appear repeatedly in the survey and review materials as part of the brand identity guests remember.',
  },
  {
    icon: '💵',
    title: 'Value-oriented positioning',
    desc: 'The brand has grown by making a steakhouse meal feel accessible to families and everyday diners rather than reserved for special occasions only.',
  },
  {
    icon: '🏪',
    title: 'Mostly company-operated model',
    desc: 'The operating model still depends primarily on company-controlled restaurants, which gives management more control but also puts more execution pressure on the company itself.',
  },
]

export const STRATEGIC_PRESSURES = [
  {
    label: 'Restaurant margin',
    value: '15.5%',
    body: 'Restaurant margin fell from 17.1% in 2024 to 15.5% in 2025 even while revenue and comparable sales kept growing.',
    tone: 'red',
  },
  {
    label: 'Top review issue',
    value: '52',
    body: 'Kitchen execution, especially steak cook accuracy, is the single most common problem in the 1,000-review analysis.',
    tone: 'red',
  },
  {
    label: 'Wait complaints',
    value: '32',
    body: 'Capacity management shows up clearly in the review data, and 22 reviews mention waits of more than one hour.',
    tone: 'gold',
  },
  {
    label: 'Drinks overpriced',
    value: '19%',
    body: 'In the survey, nearly one in five respondents said drinks feel overpriced, which makes value perception more fragile.',
    tone: 'gold',
  },
]

export const PROBLEM_LANES = [
  {
    title: 'Kitchen execution',
    evidence: '52 steak cook issues, plus Grace Vaughn saying steak temperature is the most common complaint she hears.',
  },
  {
    title: 'Service consistency',
    evidence: '36 order errors and 31 service attitude complaints in the review analysis, with both interviewees pointing to operational pain points.',
  },
  {
    title: 'Capacity management',
    evidence: '32 wait-time complaints, 16 large-group issues, and Kayla Bulseco calling out game-day wait spikes.',
  },
]

export const PROBLEM_CONTEXT = [
  {
    title: 'Competitive casual dining category',
    body: 'The 10-K says Texas Roadhouse competes for the same casual dining guests, restaurant sites, and restaurant-level employees as many other operators.',
  },
  {
    title: 'Industry economics stay tight',
    body: 'The external analysis deck frames chain restaurants as a large but margin-sensitive business, with labor taking the biggest share of revenue and profit margins staying relatively thin.',
  },
  {
    title: 'Value pressure from guests',
    body: 'The survey still scores bang for buck at 3.9 out of 5, but 19% of respondents said drinks feel overpriced, which shows that the value story has limits.',
  },
  {
    title: 'Execution risk is mostly internal',
    body: 'Because the system is primarily company-operated, consistency depends heavily on store-level execution rather than franchise distance.',
  },
  {
    title: 'The financial signal is mixed',
    body: 'Revenue and comparable sales were up in 2025, but net income and restaurant margin moved the other way, which makes operational misses more important.',
  },
]

export const INDUSTRY_SIGNALS = [
  {
    value: '$230B',
    label: '2026 industry revenue',
    body: 'The external analysis deck describes U.S. chain restaurants as a very large industry, but not a high-margin one.',
  },
  {
    value: '4.8%',
    label: 'industry profit margin',
    body: 'That same deck puts sector profitability in the mid-single digits, which helps explain why cost pressure matters so much.',
  },
  {
    value: '34.1%',
    label: 'labor share of revenue',
    body: 'Labor is identified as the largest cost bucket in the industry view, reinforcing why wage pressure is strategic rather than temporary.',
  },
]

export const FINANCIAL_WATCHPOINTS = [
  {
    value: '$8.7M',
    label: 'TXRH average unit volume',
    body: 'The 2025 financial analysis deck and workbook both point to very strong unit economics at the restaurant level.',
  },
  {
    value: '$342M',
    label: 'free cash flow',
    body: 'Cash generation remained solid in 2025 even with heavier investment and some margin compression.',
  },
  {
    value: '$974M',
    label: 'lease liabilities',
    body: 'The balance sheet is not burdened by drawn bank debt, but lease obligations are still a real long-term commitment.',
  },
  {
    value: '$135M',
    label: 'year-end cash',
    body: 'Cash fell sharply from 2024 as the company continued investing and returning capital, which makes margin recovery more important.',
  },
]

export const INTERVIEW_DATA = [
  {
    name: 'Alexia Droogen',
    role: 'Texas Roadhouse operations manager',
    location: 'Fort Collins, Colorado',
    state: 'Colorado',
    audience:
      'Manager lens: value positioning, wait expectations, training routines, and the pressure of keeping a busy store consistent.',
    popularOrder:
      'Operational focus: guests already expect a wait, so the quote and the experience around it matter almost as much as the actual time.',
    complaint: 'Long waits and steak doneness still show up first, even at the management level.',
    recommendation:
      'Keep strengthening Leader at the Door, Corral Comfort, and training coordinators because they protect the value story when traffic spikes.',
    customer: 'Management perspective',
    avatar: 'alexia',
    audio: '/interviews/alexia-clip.m4a',
    clipLabel: 'Selected clip',
    clipTitle: 'On how the store manages waits guests already expect',
    clipSummary:
      'This is the strongest manager-level clip for the current site because it explains Texas Roadhouse’s LED role, Corral Comfort, and the reality that reputation shapes guest wait expectations before they ever sit down.',
    lensLabel: 'Management lens',
    complaintLabel: 'Pressure she names first',
    popularLabel: 'Operational insight',
    recommendationLabel: 'What it supports',
  },
  {
    name: 'Grace Vaughn',
    role: 'Texas Roadhouse server',
    location: 'Austin, Texas',
    state: 'Texas',
    audience: 'Typical guests she serves: families and date-night couples',
    popularOrder: '6 oz or 8 oz sirloin',
    complaint: 'Steak temperature',
    recommendation: 'Have line cooks pay more attention to steak temperatures.',
    customer: 'Would remain a customer.',
    avatar: 'grace',
    audio: '/interviews/grace-clip.m4a',
    clipLabel: 'Selected clip',
    clipTitle: 'On the complaint she hears most',
    clipSummary: 'This clip supports the steak-accuracy issue already shown in the reviews and recommendation section.',
    lensLabel: 'Typical guest mix',
    complaintLabel: 'Top complaint heard',
    popularLabel: 'Popular order',
    recommendationLabel: 'Idea worth testing',
  },
  {
    name: 'Kayla Bulseco',
    role: 'Texas Roadhouse server',
    location: 'Ames, Iowa',
    state: 'Iowa',
    audience: 'Typical guests she serves: college students and families',
    popularOrder: 'Sirloin, ribeye, and prime rib',
    complaint: 'Wait times, especially on game days',
    recommendation: 'Test an appetizer and margarita bundle at a discount.',
    customer: 'Would remain a customer.',
    avatar: 'kayla',
    audio: '/interviews/kayla-clip.m4a',
    clipLabel: 'Selected clip',
    clipTitle: 'On when wait frustration gets worse',
    clipSummary: 'This clip matches the wait-time pattern from the review workbook and the need for clearer peak-hour flow.',
    lensLabel: 'Typical guest mix',
    complaintLabel: 'Top complaint heard',
    popularLabel: 'Popular order',
    recommendationLabel: 'Idea worth testing',
  },
  {
    name: 'Noelle Zwart',
    role: 'Texas Roadhouse server',
    location: 'Pflugerville, Texas',
    state: 'Texas',
    audience:
      'Typical guests she serves: families, friend groups, couples on weekends, Friday date nights, and families after church on Sundays.',
    popularOrder: '8 oz sirloin and shrimp combo, 12 oz ribeye and ribs combo, plus the cactus blossom',
    complaint: 'Wait times, unpredictable waitlist quotes, and steaks not cooked to the guest’s preference',
    recommendation: 'Expand the waiting area so families and to-go traffic are less cramped during rushes.',
    customer: 'Would remain a customer.',
    avatar: 'noelle',
    audio: '/interviews/noelle-clip.m4a',
    clipLabel: 'Selected clip',
    clipTitle: 'On why the waitlist frustrates guests',
    clipSummary:
      'This clip reinforces the same wait-management issue already visible in the review workbook, but from the point of view of a server working the floor.',
    lensLabel: 'Typical guest mix',
    complaintLabel: 'Top complaint heard',
    popularLabel: 'Popular order',
    recommendationLabel: 'Idea worth testing',
  },
]

export const VALIDATION_STACK = [
  {
    label: '10-K filing',
    value: '1',
    title: 'Company and financial base',
    body: 'Used for history, leadership, business model, unit count, revenue, margins, earnings, and system footprint.',
    href: '/sources/Texas%20Roadhouse%2010k%20report.pdf',
  },
  {
    label: 'Review workbook',
    value: '1,000',
    title: 'Guest review analysis',
    body: 'Used for state scorecards, complaint counts, wait distribution, strengths, and direct guest language.',
    href: '/sources/Apify%20reviews.xlsx',
  },
  {
    label: 'Survey responses',
    value: '32',
    title: 'Customer perception check',
    body: 'Used for value perception, visit frequency, ratings, and the reasons people choose Texas Roadhouse.',
    href: '/sources/Customer%20Survey%20Analysis.pdf',
  },
  {
    label: 'Employee interviews',
    value: '4',
    title: 'Store-level validation',
    body: 'Used for server and manager observations on steak accuracy, wait-time friction, training, guest expectations, and ideas worth testing.',
    href: '/sources/Interview%20Question%20TXRH.pdf',
  },
]

export const GUEST_QUOTES = [
  {
    quote: '"# 1 steakhouse.  This is the place to go for phenomenal food.  Yummmmmyyyy."',
    state: 'California',
    stars: 5,
    positive: true,
  },
  {
    quote: '"Love those juicy steaks and at a reasonable price."',
    state: 'Florida',
    stars: 5,
    positive: true,
  },
  {
    quote: '"Awesome place and a great steak at a decent price.   And the free butter buns are amazing 5 stars"',
    state: 'Florida',
    stars: 5,
    positive: true,
  },
  {
    quote: '"Great food and service, went two nights in a row"',
    state: 'Florida',
    stars: 5,
    positive: true,
  },
  {
    quote: '"Wait time is always longer than quoted.  50/50 they overcook your steak.  I think I\'m done going to this location."',
    state: 'Colorado',
    stars: 1,
    positive: false,
  },
  {
    quote: '"The food was served cool , and not well cooked . It was so cool that I had to tell the server to get the food back to the kitchen and Decline the dishes that I ordered."',
    state: 'Florida',
    stars: 1,
    positive: false,
  },
]

export const RECOMMENDATIONS = [
  {
    num: '01',
    title: 'Standardize steak accuracy at the grill',
    icon: '🥩',
    body: 'The most direct fix is also the most visible to guests: reduce steak-temperature misses before they become remakes, comps, and negative reviews.',
    support: ['Review themes', 'Server interviews', 'Guest quotes'],
    bullets: [
      'Use a tighter grill-line temperature check at peak hours.',
      'Track remake patterns by shift so repeat errors are visible.',
      'Reinforce line-cook attention where the interview and review data overlap most.',
    ],
  },
  {
    num: '02',
    title: 'Manage waits like part of the experience',
    icon: '⏱️',
    body: 'Waits are not always avoidable, but surprise and inconsistency make them feel worse. The goal is to keep high-volume nights from turning into trust-breaking moments.',
    support: ['Review workbook', 'Server interviews', 'Survey findings'],
    bullets: [
      'Give guests clearer wait estimates during game days and other rush periods.',
      'Create a specific playbook for large-group flow and table turns.',
      'Measure whether quoted waits align with actual seat times by location.',
    ],
  },
  {
    num: '03',
    title: 'Protect value perception with targeted bundles',
    icon: '🍹',
    body: 'The sources do not point to a broad appetite for higher prices. They do support selective bundle tests that make add-ons feel worth it.',
    support: ['Survey findings', 'Price signal chart', 'Server interviews'],
    bullets: [
      'Pilot the appetizer and margarita bundle suggested in the interviews.',
      'Keep the test narrow and compare check lift against guest sentiment.',
      'Use bundle language to strengthen value instead of hiding a price increase.',
    ],
  },
  {
    num: '04',
    title: 'Scale training as the system grows',
    icon: '📋',
    body: 'With 816 restaurants, execution drift becomes a strategic issue. Growth needs to be matched by more disciplined operating feedback loops.',
    support: ['10-K scale data', 'Review themes', 'Complaint patterns'],
    bullets: [
      'Prioritize coaching on order accuracy, service tone, and peak-hour recovery.',
      'Review complaint patterns by store instead of treating them as isolated anecdotes.',
      'Protect the guest-facing experience while tightening store-level consistency.',
    ],
  },
]

export const PROJECTED_OUTCOMES = [
  {
    title: 'Fewer guest-visible misses',
    body: 'If steak checks, remake tracking, and wait communication improve, the most repeated complaints should become less common and less costly.',
  },
  {
    title: 'Stronger value trust',
    body: 'When guests get the right meal at the right pace, Texas Roadhouse has a better chance of protecting the value reputation that still shows up in the survey and review data.',
  },
  {
    title: 'More durable store performance',
    body: 'Cleaner execution should help growth hold up with less pressure on margins, because fewer service breakdowns mean fewer comps, remakes, and lost repeat visits.',
  },
  {
    title: 'A more scalable operating model',
    body: 'As the system grows, tighter routines and clearer feedback loops would make consistency less dependent on individual stores solving the same problems on their own.',
  },
]
