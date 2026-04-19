const SOURCE_LABELS: Record<string, string> = {
  '/sources/Texas%20Roadhouse%2010k%20report.pdf': 'Texas Roadhouse, Inc. Form 10-K (FY2025)',
  '/sources/Customer%20Survey%20Analysis.pdf': 'Customer Survey Response Analysis',
  '/sources/Interview%20Question%20TXRH.pdf': 'Texas Roadhouse Server Interview Transcript',
  '/sources/TR%20Manager%20Interview%20%E2%80%94%20Transcript%20%26%20Analysis.docx':
    'Texas Roadhouse Operations Manager Interview Transcript and Analysis',
  '/sources/Apify%20reviews.xlsx': 'Multi-State Review Analysis Workbook',
  '/sources/TXRH%20Stock%20Analysis.xlsx': 'TXRH Equity Performance Workbook',
  '/sources/Texas_Roadhouse_External_Analysis.pptx': 'External Industry and Competitive Analysis Deck',
  '/sources/Texas_Roadhouse_Presentation.pptx': 'Texas Roadhouse Company Overview Deck',
  '/sources/TX%20Roadhouse%20Presentation.pptx': 'Texas Roadhouse Strategic Assessment Deck',
  '/sources/TXRH%20Financials%20excel.xlsx': 'TXRH Financial Statements and Ratios Workbook',
  '/sources/TXRH_Financial_Analysis.pptx': 'TXRH Financial Analysis and Capital Allocation Deck',
  'https://www.texasroadhouse.com/made-from-scratch': 'Texas Roadhouse "Made From Scratch" Page',
  'https://nomnom-prod.texasroadhouse.com/about-us': 'Texas Roadhouse "Our Story" Page',
}

export function getSourceLabel(href: string, fallback?: string) {
  return SOURCE_LABELS[href] ?? fallback ?? href
}

export const academicSourceLabels = SOURCE_LABELS
