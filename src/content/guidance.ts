// Enquiry prompts based on the published service scope, not statutory eligibility rules.
export const prompts: Record<string, string> = {
  78: "Applying as a sole proprietor? Have the proprietor’s PAN to hand and identify whether you own, rent or use someone else’s premises. Ask which address evidence fits your situation.",
  80: "Identify the month and confirm the regular scheme before asking for a nil return. Mention any purchases, sales or adjustments so the team can check whether nil filing fits.",
  81: "For a composition account with no activity, specify the return period and whether you need a quarterly statement or an annual return.",
  82: "Give the financial year and scheme used that year. Flag gaps between your filed returns and the annual sales register before requesting a reconciliation.",
  83: "Tell us when you plan to switch from composition to regular filing and whether you still have returns outstanding under the previous scheme.",
  84: "For marketplace reporting, identify the operator, the return period and whether you have a seller-wise export of supplies and adjustments.",
  85: "If your registration has been cancelled, note the effective date and whether any stock or earlier returns still need attention. Ask about the final return separately from cancellation.",
  86: "For a partnership, check the firm’s name against the deed and PAN. Identify the partner who will sign and gather proof of the principal place of business.",
  87: "Use the company’s registered name and identify the authorised signatory. Tell us if the principal place of business differs from the registered office.",
  92: "For a nil QRMP period, specify the quarter and flag any invoice uploads or adjustments before requesting a review.",
  105: "Choose up to three months and identify the mismatch you want investigated. Note whether it concerns sales, purchase records or supplier reporting.",
  106: "Ask for a year-long quote for regular returns. Include the first month, expected monthly invoice count and any backlog to be covered separately.",
  107: "Record the notice type, tax period and response date. Describe the issue in general terms so the team can identify the right review without collecting private documents here.",
  108: "Tell us the financial year, turnover records available and which composition filings you have already made. Check whether you need a separate CMP-08 statement.",
  109: "Specify the quarter for CMP-08 and whether your sales and payment summaries are ready. Mention corrections from earlier quarters.",
  110: "Explain why you plan to close the GST registration and the proposed date. Ask about open filings before proceeding with surrender.",
  111: "If you want to restore a cancelled registration, check the cancellation order and its date. Tell us the reason given and what you have already corrected.",
  112: "For a salaried return, note the assessment year, number of employers and any other income sources. Compare your Form 16 with the income shown in your tax account before filing.",
  113: "If you have gains from selling assets, note the asset types, purchase and sale dates and available statements. Mention any rental income when discussing the return.",
  114: "For a proprietor’s return, identify the business activity, year and whether the books are complete. Ask whether accounts preparation is included in the filing quote.",
  115: "Tell us what business or professional income you received and whether you used presumptive reporting previously. Check the appropriate return for this year with the team.",
  116: "Identify the entity type and accounting year. Tell us whether signed financial statements and the authorised signatory’s details are ready for review.",
  117: "Check the issuing office, assessment year and response deadline on the notice. Describe the issue without pasting tax identifiers or the notice itself.",
  118: "Describe what needs correcting, the assessment year and whether the original return has been processed. Ask which correction route suits the current status.",
  125: "Need the physical DSC token? Check the model required by your certificate provider and whether you also need a certificate issued or renewed.",
  126: "Start with the official Udyam portal. Registration is free there. Use the support contact for questions about this catalogue listing.",
  127: "Use the official Udyam portal to check an existing registration. Identify which business details need updating before starting.",
  137: "Tell us whether you plan to list goods or services on GeM, and whether the organisation already has a seller profile.",
  138: "Give the establishment’s state, type of premises and employee count. Ask which local process and separate official charges apply.",
  139: "List the proposed partners, preferred LLP names and state of the registered office. Check the proposed agreement and stamp duty coverage in your quote.",
  140: "For a public limited company, describe the proposed activity, capital and ownership structure. Ask what is included after incorporation.",
  141: "Prepare a shortlist of company names, the main business activity and the registered office location. Identify directors and shareholders and check which incorporation costs the quote covers.",
  142: "Agree on the firm name, partner roles and principal address. Explain whether a partnership deed already exists and ask about the firm’s PAN application.",
  143: "Describe the sole proprietorship and tell us which registrations you already have. Use the official Udyam portal directly for free MSME registration.",
  144: "For the Delhi trust service, outline the charitable objectives, intended trustees and proposed office address. Ask what deed preparation the quote covers.",
  145: "Tell us which entity needs a tax deduction account number and whether you are applying for a new number or correcting an existing record.",
  146: "Outline the proposed non-profit objectives, planned activities and founder roles. Discuss the intended name and incorporation scope with the team.",
  147: "For a one person company, identify the proposed member, nominee and business activity. Tell us the state where you plan to register the office.",
  148: "For employer PF registration, prepare establishment details, employee strength and payroll start date. Mention any previous establishment code.",
  149: "For employer ESI registration, tell us where your establishment operates, the number of employees and whether there are branch locations.",
  150: "This option covers preparation without a CA signature. Specify the financial year and whether you have a trial balance or need bookkeeping first.",
  157: "Identify the change needed in your import export code record, such as the address or bank details, and whether the underlying business documents have changed.",
  161: "For an individual applicant, describe the brand and the goods or services it represents. Ask whether the estimate covers a search, how many classes it includes and how official charges are calculated.",
  162: "For an individual deductor, specify the quarter, type of payments and whether payment challans and deductee records are reconciled.",
  163: "For an organisation’s quarterly TDS return, note the payment categories and number of deductees. Flag any corrections to earlier statements.",
  164: "Tell us which financial year you are planning for and whether you need an estimate, a review of earlier payments or help with the next instalment.",
  165: "For an LUT request, specify the financial year and the nature of your export supplies. Mention whether you have filed an undertaking previously.",
  166: "For a director KYC enquiry, note the filing year and whether the director’s contact details have changed since the previous filing.",
  167: "Explain why you want to surrender the director identification number and whether it has been used for any appointments.",
  168: "For a proposed company closure, note the last trading date, any remaining assets or debts and the status of annual filings.",
  169: "For a single-page site with a logo and business email, outline the sections, preferred domain and business email. Ask about renewal costs for the domain and hosting.",
  170: "For the 20-page shop package with a logo and business email, estimate the product count and describe your checkout, shipping and payment needs. Ask how product pages count toward the package.",
  171: "Tell us the domain, subdomains and hosting platform. Mention whether this is a first SSL installation or a renewal. Keep private keys out of the enquiry.",
  172: "Share the brand name, intended audience and where the logo will appear. Ask for the file formats you need for print and digital use.",
  173: "Choose single or double sided artwork and describe the contact details, colour scheme and print size you need. Confirm whether printing is included.",
  174: "For a one-page brochure, outline the offer, audience and main call to action. Mention whether the final file is for print or digital distribution.",
  175: "Describe the campaign, page size and preferred language for your pamphlet. Ask about artwork revisions and print-ready files.",
  176: "For the ten-directory listing package, identify your business category and existing listings. Ask which directories are included and how duplicates will be handled.",
  177: "Identify the city you actually serve and the products or services to highlight. Ask which pages will be reviewed and how changes will be measured.",
  178: "For a one-time Google Ads setup, describe the campaign goal, landing page and budget. Ask how the setup charge differs from ad spend and ongoing management.",
  179: "For a one-time Facebook Ads setup, identify the audience, campaign objective and creative assets available. Confirm who will manage the campaign after setup.",
  180: "Choose the social networks, business name and profile imagery. Discuss page ownership and handover before the pages are created.",
  187: "For quality management certification support, describe the processes, sites and teams in scope and whether you already maintain a quality manual.",
  188: "For occupational health and safety management, outline your sites, workforce and activities. Mention any existing safety procedures and audit records.",
  189: "For business continuity management, identify critical operations, recovery priorities and any continuity exercises already completed.",
  190: "For food safety management, outline your food products, processing stages and sites. Mention any existing food safety plan or audit history.",
};
export function guidance(id: string, name: string) {
  const n = Number(id);
  if (n >= 88 && n <= 96 && n !== 92)
    return (
      "For this " +
      (n < 92 ? "monthly regular" : "QRMP") +
      " filing option, check that your invoice count fits the " +
      (name.match(/\d+(?= Invoice)/i)?.[0] || "listed") +
      " invoice tier. " +
      (n === 91
        ? "Prepare the Excel export and flag credit notes separately."
        : "Mention the period, any credit notes and how you keep your sales register.")
    );
  if (n >= 119 && n <= 123)
    return (
      "Check the certificate type and validity in this package against the portal where you will sign. " +
      (n === 121
        ? "Confirm your existing token is compatible before choosing the option without a token."
        : n === 123
          ? "Identify the organisation and the person authorised to sign for it."
          : "Tell us whether you need a first issue or renewal and whether you already have a token.")
    );
  if (n >= 128 && n <= 136)
    return (
      (n >= 134
        ? "For renewal, check your existing FSSAI certificate, expiry date and any changes in activity. "
        : "Describe your food business, product types and premises. ") +
      "Ask the team to confirm the applicable registration or licence level, duration and separate official charges."
    );
  if (n >= 151 && n <= 156)
    return (
      "Compare the turnover band with your current accounts. " +
      (n < 154
        ? "The package includes digital tax payment support. For a monthly quote, estimate invoices and bank transactions per month and mention any backlog."
        : "The package includes bookkeeping, returns, reconciliation and digital tax payment support. For a yearly quote, identify the financial year, GST filing history and periods needing reconciliation.")
    );
  if (n >= 158 && n <= 160)
    return (
      "For an IEC application, check the " +
      ["company", "partnership", "proprietorship"][n - 158] +
      " name against the bank and address records. Tell us whether you have previously applied for a code."
    );
  if (n >= 181 && n <= 186)
    return (
      "Planning to join " +
      name.split(" ")[0] +
      "? " +
      (n < 184
        ? "Describe your product categories, catalogue size and pickup location. Check whether the quote includes product uploads."
        : "Specify the outlet location, menu size and delivery area. Ask about onboarding for additional outlets.")
    );
  return prompts[id];
}
export const references: Record<string, string> = {
  gst: "https://tutorial.gst.gov.in/userguide/registration/Apply_for_Registration_Normal_Taxpayer.htm",
  itr: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/file-itr-1-sahaj-online",
  company: "https://www.mca.gov.in/content/mca/global/en/help-faq/faqs/company-services/incorporation.html",
  trademark: "https://ipindia.gov.in/pages/trade-marks/learn/forms-and-official-fees",
  udyam: "https://www.udyamregistration.gov.in/Important.aspx",
};
export const sourceKey: Record<string, string> = {
  78: "gst",
  86: "gst",
  87: "gst",
  112: "itr",
  126: "udyam",
  127: "udyam",
  140: "company",
  141: "company",
  143: "udyam",
  146: "company",
  147: "company",
  161: "trademark",
};
