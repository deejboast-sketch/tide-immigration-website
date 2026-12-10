/* Content for Tide Immigration Services.
   Edit text here, then run `node src/build.js` to regenerate the site. */

const categories = [
  // Personal
  { id: "study-work", audience: "personal", title: "Study & Work", icon: "cap", blurb: "Education and employment routes for individuals.",
    services: ["study-in-the-uk", "skilled-worker-visa", "switching-visa-categories", "super-priority-service"] },
  { id: "family", audience: "personal", title: "Family & Relationships", icon: "heart", blurb: "Bringing partners, fiancés and dependent relatives to the UK.",
    services: ["uk-spouse-visa", "uk-fiance-visa", "adult-dependent-relative"] },
  { id: "settlement", audience: "personal", title: "Settlement & Residency", icon: "home", blurb: "Permanent status, citizenship and long-term residency.",
    services: ["british-citizenship", "leave-to-remain", "private-life-in-the-uk", "eu-settlement-scheme"] },
  { id: "complex", audience: "personal", title: "Complex / Human Rights", icon: "shield", blurb: "Sensitive and complex applications with expert handling.",
    services: ["asylum-and-protection", "recourse-to-public-funds", "fee-waiver-application"] },
  // Business
  { id: "sponsorship", audience: "business", title: "Hiring & Sponsorship", icon: "building", blurb: "License your business to sponsor international talent.",
    services: ["sponsor-licence", "temporary-workers"] },
  { id: "high-skill", audience: "business", title: "High-Skill & Growth Visas", icon: "trend", blurb: "Routes for in-demand professionals and scaling teams.",
    services: ["skilled-worker-visa", "scale-up-visa", "global-talent-visa"] },
  { id: "entrepreneur", audience: "business", title: "Entrepreneur & Investment", icon: "rocket", blurb: "Founders, investors and high potential individuals.",
    services: ["innovator-founder-visa", "investor-visa", "high-potential-individual"] },
];

const defaultSteps = [
  { t: "Free initial call", d: "Call the office or message us on WhatsApp. We listen, ask the right questions and tell you honestly whether you have a case." },
  { t: "Strategy & document checklist", d: "You receive a clear plan, a fixed fee and a tailored checklist of exactly what evidence is needed." },
  { t: "Preparation & review", d: "We prepare forms, legal representations and supporting letters, then quality-check everything before submission." },
  { t: "Submission & follow-through", d: "We submit, guide you through biometrics and stay with you until a decision is made — and beyond." },
];

const services = {
  /* ---------------- PERSONAL: Study & Work ---------------- */
  "study-in-the-uk": {
    title: "Study in the UK",
    short: "Student and Child Student visas for universities, colleges and independent schools.",
    facts: [["Who it's for", "International students with a UK offer"], ["Key document", "Confirmation of Acceptance for Studies (CAS)"], ["Pathway", "Can lead to the Graduate route"]],
    intro: [
      "Studying in the UK opens doors to world-class education and long-term career opportunities. The Student visa route is points-based, and small errors — a missing bank statement, funds held for the wrong period, or a mismatch with your CAS — are among the most common reasons for refusal.",
      "We help students and their families get it right first time, from checking your CAS details and financial evidence to preparing for a credibility interview."
    ],
    eligibility: [
      "An unconditional offer and CAS from a licensed student sponsor",
      "Sufficient funds for course fees and living costs, held for the required period",
      "Proof of English language ability at the required level",
      "Genuine intention to study, with academic progression where relevant",
      "Parental consent and arrangements for applicants under 18",
    ],
    help: [
      ["CAS & offer review", "We check your CAS for errors before you apply — it's far easier to fix early."],
      ["Financial evidence", "We review bank statements, loans and sponsor letters against the strict rules."],
      ["Credibility interviews", "Mock interview preparation so you can explain your study plans with confidence."],
      ["Dependants & extensions", "Advice on whether family members can join you and on extending or switching later."],
    ],
    faqs: [
      ["Can my family come with me on a Student visa?", "Since January 2024, most students can only bring dependants if they are on a postgraduate research programme (such as a PhD) or hold government-funded scholarships. We'll confirm the current position for your course."],
      ["Can I work while studying?", "Most degree-level students can work part-time during term and full-time during official vacations, subject to conditions on their visa. Some roles, such as self-employment, are not permitted."],
      ["What happens after I graduate?", "Eligible graduates may apply for the Graduate route, which lets you stay and work for a period after your studies, or switch into a work route such as the Skilled Worker visa."],
    ],
  },
  "skilled-worker-visa": {
    title: "Skilled Worker Visa",
    short: "Work in the UK for an approved employer in an eligible skilled role — with a route to settlement.",
    facts: [["Who it's for", "Professionals with a UK job offer"], ["Key document", "Certificate of Sponsorship (CoS)"], ["Pathway", "Can lead to settlement (ILR)"]],
    intro: [
      "The Skilled Worker visa is the UK's main long-term work route. It requires a genuine job offer from a Home Office–licensed sponsor, in an eligible occupation, at or above the relevant salary threshold.",
      "The skill and salary requirements were raised significantly in 2025, and the rules continue to evolve. Whether you're an individual applicant or an employer recruiting from overseas, we make sure the role, the salary and the paperwork all line up."
    ],
    eligibility: [
      "A job offer from a UK employer holding a valid sponsor licence",
      "A Certificate of Sponsorship for an eligible occupation code",
      "A salary meeting the general threshold and the going rate for the role",
      "English language at the required level (B1 or above)",
      "Criminal record certificate for certain health, education and care roles",
    ],
    help: [
      ["Occupation code check", "We confirm the SOC code is correct and eligible — a common cause of refusals."],
      ["Salary assessment", "We assess whether any salary discounts (new entrant, PhD, Immigration Salary List) apply."],
      ["Dependant applications", "Partner and children applications prepared and submitted alongside yours."],
      ["Extensions & ILR", "Planning your path from first visa through to Indefinite Leave to Remain."],
    ],
    faqs: [
      ["Can I change employer on a Skilled Worker visa?", "Yes, but you must make a new application with your new sponsor before starting the new role (with limited exceptions for supplementary work)."],
      ["How long does it take to settle?", "Skilled Workers have historically qualified for settlement after five years. The government has proposed changes to settlement qualifying periods, so we'll advise on the rules in force when you apply."],
      ["My employer doesn't have a sponsor licence — what now?", "We can help your employer apply for a sponsor licence. See our Sponsor Licence service for businesses."],
    ],
  },
  "switching-visa-categories": {
    title: "Switching Visa Categories",
    short: "Move from one immigration route to another from within the UK without leaving the country.",
    facts: [["Who it's for", "Visa holders whose circumstances have changed"], ["Applied from", "Inside the UK, in most cases"], ["Timing", "Before your current visa expires"]],
    intro: [
      "Life rarely stands still. A graduate lands a sponsored job, a worker marries a British citizen, a student decides to set up a business. Many routes allow you to switch in-country — but not all, and some switches are expressly prohibited.",
      "We map out exactly which routes are open to you, the right timing and how to avoid gaps in lawful status that could affect future settlement."
    ],
    eligibility: [
      "Current, valid leave in the UK (or a pending in-time application)",
      "Your current route must permit switching into the new category",
      "You must meet all requirements of the new route on the date of application",
      "No breaches of immigration conditions such as unauthorised work",
    ],
    help: [
      ["Route mapping", "A clear assessment of every route available to you, with pros and cons."],
      ["Continuous residence", "Protecting your qualifying period towards settlement when switching."],
      ["Section 3C leave", "Making sure you stay lawful while an in-time application is pending."],
      ["Full application", "From documents to submission, handled end to end."],
    ],
    faqs: [
      ["Can a visitor switch to another visa in the UK?", "Generally no. Visitors usually cannot switch in-country, except in narrow circumstances, and must apply from abroad."],
      ["Will switching reset my clock for settlement?", "It depends on the routes involved. Time on some routes counts towards settlement on others, while some do not combine. We'll explain how it applies to you."],
    ],
  },
  "super-priority-service": {
    title: "Super Priority Service",
    short: "Fast-track decisions on eligible UK applications — usually by the end of the next working day.",
    facts: [["Who it's for", "Applicants who need a fast decision"], ["Typical decision", "End of next working day*"], ["Availability", "Limited daily slots"]],
    intro: [
      "When timing really matters — a start date, travel plans or an expiring visa — the Home Office's Super Priority Service can deliver a decision in a fraction of the standard processing time for eligible applications.",
      "Slots are limited and the service is only worthwhile if the application is decision-ready on day one. We prepare your application to the highest standard so the speed isn't wasted on a request for further evidence."
    ],
    eligibility: [
      "The application type must be eligible for the priority or super priority service",
      "A slot must be available on the day you book",
      "The additional Home Office fee must be paid",
      "All documents should be complete and ready at the point of submission",
    ],
    help: [
      ["Eligibility check", "We confirm whether super priority is available for your route."],
      ["Decision-ready files", "Complete, well-organised evidence so the caseworker can decide quickly."],
      ["Booking support", "Guidance on securing slots and biometric appointments promptly."],
      ["Contingency planning", "A plan B if a slot isn't available or the case is complex."],
    ],
    notice: "*Decision times are not guaranteed by the Home Office. Complex cases may take longer even when a priority service is paid for.",
    faqs: [
      ["Is a fast decision guaranteed?", "No. The Home Office aims to decide within its published service standards, but complex cases — for example where an interview is needed — can take longer."],
      ["Is super priority available for every visa?", "No. Availability depends on the route and on whether you apply from inside or outside the UK. We'll confirm before you pay."],
    ],
  },

  /* ---------------- PERSONAL: Family ---------------- */
  "uk-spouse-visa": {
    title: "UK Spouse Visa",
    short: "Join or remain with your British or settled husband, wife or civil partner in the UK.",
    facts: [["Who it's for", "Spouses & civil partners of British/settled persons"], ["Route length", "Typically 5 years to settlement"], ["Key test", "Genuine relationship & financial requirement"]],
    intro: [
      "The spouse visa allows partners of British citizens and people with settled status to live together in the UK. It's one of the most scrutinised routes — caseworkers look closely at the genuineness of the relationship, the financial requirement and accommodation.",
      "The minimum income requirement has changed in recent years and may change again. We'll confirm the current figure, show you which sources of income and savings can be combined, and build a persuasive, well-evidenced application."
    ],
    eligibility: [
      "You are legally married or in a civil partnership with a British or settled person",
      "Your relationship is genuine and subsisting and you intend to live together",
      "You meet the financial requirement through income, savings or exemptions",
      "Adequate accommodation without overcrowding or reliance on public funds",
      "English language at the required level, unless exempt",
    ],
    help: [
      ["Financial requirement", "We work through payslips, self-employment, pensions and savings rules with you."],
      ["Relationship evidence", "Curating evidence that tells a clear, credible story of your relationship."],
      ["In-country & overseas", "Entry clearance applications and in-country switches, plus extensions."],
      ["Refusals & appeals", "Reviewing refusals and advising on reapplication or appeal options."],
    ],
    faqs: [
      ["Can I apply from inside the UK?", "Sometimes. You may switch in-country if you hold leave on a route that permits it. Visitors and short-term leave holders usually must apply from abroad."],
      ["What if we don't meet the income threshold?", "There may be alternatives, such as combining savings, relying on certain benefits that exempt you from the threshold, or arguing exceptional circumstances under Article 8."],
      ["Can my children join me?", "Children can usually apply as dependants alongside you, subject to the relevant requirements."],
    ],
  },
  "uk-fiance-visa": {
    title: "UK Fiancé Visa",
    short: "Come to the UK to marry or form a civil partnership with your British or settled partner.",
    facts: [["Who it's for", "Engaged couples planning to marry in the UK"], ["Initial stay", "Up to 6 months"], ["Next step", "Switch to spouse visa after marrying"]],
    intro: [
      "The fiancé(e) visa (and proposed civil partner visa) lets you enter the UK to marry your partner within six months. After the wedding, you can switch in-country to the spouse route without leaving the UK.",
      "You'll need to show that the relationship is genuine, that you genuinely intend to marry, and that the financial and accommodation requirements are met — just as for the spouse route."
    ],
    eligibility: [
      "Your partner is a British citizen or has settled status in the UK",
      "You have met in person and genuinely intend to marry within six months",
      "Evidence of wedding plans, such as a booked venue or notice of marriage",
      "You meet the financial, accommodation and English language requirements",
    ],
    help: [
      ["Wedding planning evidence", "Advice on what proof of plans the Home Office expects to see."],
      ["Finance & accommodation", "Ensuring both requirements are evidenced in the correct format."],
      ["Switching to spouse", "Seamless transition to the spouse route after the marriage."],
      ["Visitor alternative", "Advice on the Marriage Visitor visa if you don't plan to live in the UK."],
    ],
    faqs: [
      ["Can I work on a fiancé visa?", "No. Fiancé visa holders cannot work in the UK until they switch to the spouse route."],
      ["What if the wedding is delayed?", "If you cannot marry within six months, you may be able to apply to extend your stay — but you'll need a good reason and evidence."],
    ],
  },
  "adult-dependent-relative": {
    title: "Adult Dependent Relative",
    short: "Bring an elderly parent or relative to the UK when they need long-term personal care.",
    facts: [["Who it's for", "Relatives needing long-term care"], ["Sponsor", "British, settled or certain protected persons"], ["Difficulty", "One of the most demanding routes"]],
    intro: [
      "The Adult Dependent Relative route allows a parent, grandparent, sibling or adult child to settle in the UK when, due to age, illness or disability, they require long-term personal care that is unavailable or unaffordable in their home country.",
      "It has a very high refusal rate. Success depends on detailed medical evidence and a clear demonstration that suitable care cannot reasonably be obtained abroad. We build these applications with exceptional care."
    ],
    eligibility: [
      "The relative needs long-term personal care to perform everyday tasks",
      "The required care is not available or not affordable in their country",
      "No one in their country can reasonably provide the care",
      "The UK sponsor can provide adequate maintenance, accommodation and care without public funds",
    ],
    help: [
      ["Medical evidence strategy", "Guidance on the reports needed from doctors and care specialists."],
      ["Care availability evidence", "Researching and evidencing why care abroad is unavailable or unsuitable."],
      ["Sponsor undertakings", "Preparing the sponsor's financial and care undertakings."],
      ["Human rights arguments", "Advancing Article 8 grounds where the rules alone may not be met."],
    ],
    faqs: [
      ["Can I bring my parents because I want to look after them?", "Wanting to care for a parent is not enough on its own. The rules require proof that they need long-term personal care which cannot be reasonably obtained in their home country."],
      ["Is there an English language requirement?", "There is no English language requirement on entry for this route."],
    ],
  },

  /* ---------------- PERSONAL: Settlement ---------------- */
  "british-citizenship": {
    title: "British Citizenship",
    short: "Naturalisation and registration as a British citizen, including for children.",
    facts: [["Who it's for", "Settled residents & eligible children"], ["Key tests", "Residence, good character, Life in the UK"], ["Result", "British passport & full rights"]],
    intro: [
      "Becoming a British citizen is the final step in many immigration journeys. Most adults apply for naturalisation after holding settled status, while children and certain others may register as British citizens.",
      "The good character requirement is assessed strictly — even minor issues such as unpaid fines, past immigration breaches or undisclosed matters can lead to refusal and loss of a substantial fee. We review your history carefully before you apply."
    ],
    eligibility: [
      "Indefinite Leave to Remain, settled status or equivalent (usually held for 12 months, unless married to a British citizen)",
      "Meeting the residence requirements, including limits on absences",
      "Good character, including criminal record and immigration history",
      "Life in the UK test pass and English language at B1 or above",
    ],
    help: [
      ["Absences calculation", "We calculate your absences precisely and address any excess."],
      ["Good character review", "A confidential review of anything that might cause concern."],
      ["Child registration", "Registration applications for children born in or outside the UK."],
      ["Referees & ceremony", "Guidance on referees, submission and your citizenship ceremony."],
    ],
    faqs: [
      ["How long must I wait after getting ILR?", "Usually 12 months, unless you are married to or in a civil partnership with a British citizen, in which case you may be able to apply as soon as you get ILR."],
      ["Do I lose my other nationality?", "The UK allows dual citizenship, but some other countries do not. Check the rules of your other country of nationality before applying."],
    ],
  },
  "leave-to-remain": {
    title: "Leave to Remain",
    short: "Extensions of stay and Indefinite Leave to Remain (ILR) across all major routes.",
    facts: [["Who it's for", "Anyone extending or settling in the UK"], ["Types", "Limited & Indefinite Leave to Remain"], ["Timing", "Apply before current leave expires"]],
    intro: [
      "Leave to Remain covers both extensions of your current permission and Indefinite Leave to Remain (ILR) — permanent residence that frees you from immigration time limits and opens the path to citizenship.",
      "Settlement rules are currently under reform, with proposals to change the qualifying period for many routes. We'll advise on the rules that apply to you and the best timing for your application."
    ],
    eligibility: [
      "Continuous lawful residence for the qualifying period of your route",
      "Absences from the UK within permitted limits",
      "Meeting the specific requirements of your route (e.g. salary, relationship)",
      "Life in the UK test and English language for ILR",
      "No serious suitability issues such as criminality or deception",
    ],
    help: [
      ["Qualifying date check", "Calculating your earliest eligible date and continuous residence."],
      ["Absences & gaps", "Addressing excess absences or short gaps in lawful residence."],
      ["All routes covered", "Work, family, long residence and private life routes."],
      ["Dependants", "Settlement applications for partners and children together."],
    ],
    faqs: [
      ["Can I apply early for ILR?", "Applications can generally be made up to 28 days before you complete the qualifying period. Applying too early can lead to refusal."],
      ["What if my visa expires while my application is pending?", "If you applied before your leave expired, your existing conditions usually continue while the application is decided (known as section 3C leave)."],
    ],
  },
  "private-life-in-the-uk": {
    title: "Private Life in the UK",
    short: "Applications based on long residence and strong ties to the UK under Article 8.",
    facts: [["Who it's for", "Long-term residents without another route"], ["Legal basis", "Article 8 ECHR & Immigration Rules"], ["Route", "Typically 10 years to settlement"]],
    intro: [
      "The private life route protects people who have built their lives in the UK — for example, children who have lived here for seven years, young adults who have spent half their life here, or people facing very significant obstacles to integration abroad.",
      "These applications turn on evidence and persuasive legal argument. We gather school, medical and community records and present your story in a way that engages the Rules and human rights law."
    ],
    eligibility: [
      "Continuous residence for the required period, which varies by age and circumstances",
      "Or very significant obstacles to integration in the country you would return to",
      "Meeting suitability requirements regarding criminality and conduct",
      "Strong evidence of residence and ties to the UK",
    ],
    help: [
      ["Residence evidence", "Building a year-by-year evidence file proving continuous residence."],
      ["Legal representations", "Detailed submissions applying the Rules and Article 8 case law."],
      ["Fee waiver", "Applying for a fee waiver where you cannot afford the fees."],
      ["Refusal challenges", "Appeals and reconsideration requests where applications are refused."],
    ],
    faqs: [
      ["I have no lawful status — can I still apply?", "Yes, private life applications can be made by people without current leave, though your immigration history will be considered."],
      ["How long until I can settle?", "The private life route is usually a longer route to settlement, made up of successive periods of leave. We'll explain the current rules."],
    ],
  },
  "eu-settlement-scheme": {
    title: "EU Settlement Scheme",
    short: "Pre-settled and settled status for EU, EEA and Swiss citizens and their families.",
    facts: [["Who it's for", "EU/EEA/Swiss citizens & family members"], ["Status", "Pre-settled or settled status"], ["Late applications", "Accepted with reasonable grounds"]],
    intro: [
      "The EU Settlement Scheme (EUSS) protects the rights of EU, EEA and Swiss citizens who were living in the UK by 31 December 2020, and their family members. While the main deadline has passed, late applications and family joiner applications are still accepted in the right circumstances.",
      "We help with late applications, joining family members, upgrades from pre-settled to settled status, and challenges where status has been refused."
    ],
    eligibility: [
      "Residence in the UK by 31 December 2020 (or a qualifying family relationship)",
      "Reasonable grounds for any late application",
      "Continuous residence evidence for settled status",
      "No serious criminality or other suitability issues",
    ],
    help: [
      ["Late applications", "Presenting compelling reasonable grounds for missing the deadline."],
      ["Family joiners", "Applications for spouses, partners, children and dependent relatives."],
      ["Pre-settled to settled", "Making sure your upgrade goes through and your status is secure."],
      ["Administrative reviews", "Challenging incorrect EUSS decisions."],
    ],
    faqs: [
      ["Will my pre-settled status convert automatically?", "The Home Office has introduced automatic conversion for many pre-settled status holders who meet the requirements. We can check your position and help if anything goes wrong."],
      ["Can my family still join me?", "Many family members can still apply as joining family members if the relationship existed before the end of 2020, or in other qualifying cases."],
    ],
  },

  /* ---------------- PERSONAL: Complex ---------------- */
  "asylum-and-protection": {
    title: "Asylum & Protection",
    short: "Sensitive, confidential support with asylum claims and humanitarian protection.",
    facts: [["Who it's for", "People fearing persecution or serious harm"], ["Legal basis", "Refugee Convention & ECHR"], ["Approach", "Confidential and trauma-informed"]],
    intro: [
      "If you cannot return to your home country because you fear persecution or serious harm, you may be entitled to protection in the UK. Asylum claims are among the most important — and most difficult — applications anyone will make.",
      "We provide calm, confidential and trauma-informed support, helping you prepare your account, gather supporting evidence and understand each stage of the process."
    ],
    eligibility: [
      "A well-founded fear of persecution for a Convention reason, or a real risk of serious harm",
      "Being unable or unwilling, owing to that fear, to seek protection from your own country",
      "No safe option to relocate within your own country",
      "You are physically in the UK when making the claim",
    ],
    help: [
      ["Witness statement", "Helping you present a clear, detailed and consistent account."],
      ["Interview preparation", "Explaining what to expect at screening and substantive interviews."],
      ["Supporting evidence", "Country information, expert reports and medical evidence."],
      ["Fresh claims", "Further submissions where new evidence has emerged."],
    ],
    notice: "Asylum work may need to be carried out by advisers regulated at the appropriate level. We will always confirm at the outset who will handle your case and, where needed, refer you to trusted specialists.",
    faqs: [
      ["Will my information be kept confidential?", "Yes. Your information is kept strictly confidential and, in protection claims, is not shared with the authorities of your home country."],
      ["Can I work while my claim is pending?", "Asylum seekers generally cannot work, but you may be able to apply for permission to work in certain roles if your claim has been outstanding for more than 12 months through no fault of your own."],
    ],
  },
  "recourse-to-public-funds": {
    title: "Recourse to Public Funds",
    short: "Change of conditions applications to lift the 'No Recourse to Public Funds' (NRPF) condition.",
    facts: [["Who it's for", "Families facing financial hardship"], ["Application", "Change of conditions"], ["Key test", "Destitution or child welfare risk"]],
    intro: [
      "Many visas carry a 'No Recourse to Public Funds' (NRPF) condition, preventing access to most benefits and housing assistance. When circumstances change — job loss, illness, relationship breakdown — that condition can leave families in real hardship.",
      "If you are on the family or private life routes, you may be able to apply to have the condition lifted. We prepare strong, evidence-based change of conditions applications."
    ],
    eligibility: [
      "You hold leave on a qualifying route, typically family or private life",
      "You are destitute or at imminent risk of destitution",
      "Or there are reasons relating to the welfare of a child",
      "Or there are exceptional circumstances relating to your income",
    ],
    help: [
      ["Eligibility assessment", "Confirming whether a change of conditions is available to you."],
      ["Financial evidence", "Presenting your income, outgoings and circumstances clearly."],
      ["Child welfare arguments", "Highlighting the best interests of any children involved."],
      ["Urgent cases", "Prioritising applications where families face immediate hardship."],
    ],
    faqs: [
      ["Is there a fee for a change of conditions?", "There is no Home Office fee for a change of conditions application."],
      ["Will lifting NRPF affect my settlement?", "Having the condition lifted can affect the length of your route to settlement in some cases. We'll explain the consequences before you apply."],
    ],
  },
  "fee-waiver-application": {
    title: "Fee Waiver Application",
    short: "Apply for exemption from Home Office fees when you genuinely cannot afford them.",
    facts: [["Who it's for", "Applicants unable to afford fees"], ["Covers", "Application fee and, where eligible, the IHS"], ["Routes", "Mainly family & private life"]],
    intro: [
      "Home Office application fees and the Immigration Health Surcharge can run into thousands of pounds. If you're applying on a human rights basis and cannot afford them, you may be eligible for a fee waiver.",
      "Fee waiver requests are assessed strictly and need full, honest financial disclosure. We help you present your circumstances clearly so that the waiver — and your main application — proceed smoothly."
    ],
    eligibility: [
      "You are applying on a qualifying route, usually based on family or private life",
      "You are destitute, at risk of destitution, or cannot afford the fee",
      "Or there are exceptional financial circumstances",
      "You can provide full evidence of income, outgoings and support",
    ],
    help: [
      ["Financial statement", "A clear breakdown of your income, outgoings and support."],
      ["Evidence gathering", "Bank statements, tenancy, benefits and third-party support letters."],
      ["Main application", "Preparing your substantive application ready to submit once granted."],
      ["Refusal review", "Reconsideration requests where a waiver is wrongly refused."],
    ],
    faqs: [
      ["How long does a fee waiver take?", "Processing times vary. You should apply in good time, and before your current leave expires, so that you remain lawfully in the UK."],
      ["Do I need to provide bank statements?", "Yes. The Home Office expects recent statements for all accounts, and an explanation of how you meet your living costs."],
    ],
  },

  /* ---------------- BUSINESS ---------------- */
  "sponsor-licence": {
    title: "Sponsor Licence",
    short: "Obtain and maintain a Home Office licence to sponsor skilled workers from overseas.",
    facts: [["Who it's for", "UK employers recruiting internationally"], ["Validity", "Long-term, subject to compliance"], ["Key risk", "Compliance audits & visits"]],
    intro: [
      "A sponsor licence allows your business to recruit workers from outside the UK. The application is a test of your HR systems as much as your paperwork — and the Home Office may visit before or after granting a licence.",
      "We guide you through the full process: preparing your supporting documents, appointing key personnel, readiness for compliance visits, and ongoing support once the licence is granted."
    ],
    eligibility: [
      "A genuine, lawfully operating UK business",
      "Suitable key personnel (Authorising Officer, Key Contact, Level 1 User)",
      "HR systems able to meet sponsor record-keeping and reporting duties",
      "Genuine vacancies that meet the skill and salary requirements",
      "No unspent relevant criminal convictions among key personnel",
    ],
    help: [
      ["Application & documents", "Preparing the online application and mandatory supporting documents."],
      ["Compliance audit", "A mock audit of your HR systems before the Home Office visits."],
      ["SMS training", "Training your team on the Sponsor Management System and duties."],
      ["Ongoing support", "Assigning CoS, reporting changes and licence renewals or suspensions."],
    ],
    steps: [
      { t: "Discovery call", d: "We understand your hiring plans, roles and timeline and confirm eligibility." },
      { t: "HR compliance review", d: "We audit your systems and fix gaps before the Home Office sees them." },
      { t: "Application submission", d: "We prepare and submit the licence application with the right document set." },
      { t: "Licence & first hires", d: "Once licensed, we help you assign Certificates of Sponsorship and onboard staff." },
    ],
    faqs: [
      ["How long does a sponsor licence take?", "Standard processing is typically around eight weeks, with a priority service available for an extra fee subject to availability."],
      ["What happens if we breach our duties?", "The Home Office can downgrade, suspend or revoke a licence. We can help you put robust processes in place and respond if action is taken."],
    ],
  },
  "temporary-workers": {
    title: "Temporary Workers",
    short: "Temporary Worker routes for creative, charity, religious, seasonal and exchange roles.",
    facts: [["Who it's for", "Organisations hosting temporary staff"], ["Routes", "Creative, Charity, Religious, GAE & more"], ["Duration", "Short-term, route-specific"]],
    intro: [
      "Temporary Worker routes allow organisations to bring in overseas talent for specific, time-limited purposes — from performers and religious workers to interns on approved exchange schemes and seasonal staff.",
      "Each route has its own sponsor requirements and limits. We help organisations obtain the right licence and individuals apply under the correct category."
    ],
    eligibility: [
      "A sponsor licensed for the relevant Temporary Worker route",
      "A valid Certificate of Sponsorship for the specific role",
      "Meeting the maintenance requirement or sponsor certification",
      "Intention to leave at the end of the permitted stay",
    ],
    help: [
      ["Route selection", "Identifying the correct Temporary Worker category for the role."],
      ["Licence applications", "Obtaining or extending your licence to cover temporary routes."],
      ["Worker applications", "Preparing individual applications for the workers you sponsor."],
      ["Compliance", "Keeping records and reporting in line with sponsor duties."],
    ],
    faqs: [
      ["Can temporary workers switch to the Skilled Worker route?", "Some can switch in-country while others must leave and apply from abroad. It depends on the specific route."],
      ["Can we sponsor a performer for a single event?", "Yes, the Creative Worker route can cover short engagements, and there are concessions for some individual events."],
    ],
  },
  "scale-up-visa": {
    title: "Scale-up Visa",
    short: "A flexible route for talented individuals joining fast-growing UK businesses.",
    facts: [["Who it's for", "Hires at qualifying high-growth companies"], ["Sponsorship", "Only for the first 6 months"], ["Pathway", "Can lead to settlement"]],
    intro: [
      "The Scale-up visa is designed for businesses that have demonstrated rapid growth. After the first six months with the sponsoring scale-up, the worker is free to change jobs without further sponsorship.",
      "We help qualifying businesses obtain Scale-up sponsor status and support individuals through their applications and extensions."
    ],
    eligibility: [
      "A job offer from a Home Office–recognised scale-up sponsor",
      "A role at the required skill level and salary threshold",
      "English language at the required level",
      "For the business: evidence of qualifying growth in turnover or employees",
    ],
    help: [
      ["Scale-up sponsor status", "Evidencing your growth figures to qualify as a scale-up sponsor."],
      ["Individual applications", "Initial applications, extensions and dependant applications."],
      ["Post-sponsorship planning", "Advice on income requirements for extensions once unsponsored."],
      ["Settlement planning", "A clear roadmap from first grant to ILR."],
    ],
    faqs: [
      ["How does a business qualify as a scale-up?", "Businesses usually need to show significant annual growth in turnover or employees over a three-year period, with a minimum number of employees at the start. We'll check the current criteria."],
      ["Can I change employer?", "Yes. After the first six months with your sponsor, you can work for other employers without needing new sponsorship."],
    ],
  },
  "global-talent-visa": {
    title: "Global Talent Visa",
    short: "For leaders and emerging leaders in academia, research, arts, culture and digital technology.",
    facts: [["Who it's for", "Exceptional talent & promise"], ["Sponsorship", "None required"], ["Pathway", "Fast route to settlement possible"]],
    intro: [
      "The Global Talent visa offers unparalleled flexibility — no job offer, no sponsor and the freedom to work, be self-employed or change jobs. Most applicants first need an endorsement from an approved body in their field.",
      "Endorsement criteria are demanding and evidence-heavy. We help you select and present your strongest achievements, letters of recommendation and evidence to meet the criteria."
    ],
    eligibility: [
      "An endorsement from an approved body (or an eligible prestigious prize)",
      "Recognised as a leader or potential leader in your field",
      "Fields include science, engineering, humanities, medicine, arts & culture and digital technology",
      "Strong documentary evidence and letters of recommendation",
    ],
    help: [
      ["Endorsement strategy", "Matching your achievements to the endorsing body's criteria."],
      ["Evidence portfolio", "Selecting and presenting your strongest evidence."],
      ["Recommendation letters", "Guidance on who should write and what the letters should cover."],
      ["Visa stage", "The second-stage visa application and dependant applications."],
    ],
    faqs: [
      ["Do I need a job offer?", "No. The Global Talent visa doesn't require a job offer, and you can work for any employer or be self-employed."],
      ["How quickly can I settle?", "Depending on your field and endorsement category, you may qualify for settlement in as little as three years. We'll confirm the current rules."],
    ],
  },
  "innovator-founder-visa": {
    title: "Start-up Visa (Innovator Founder)",
    short: "For entrepreneurs establishing an innovative, viable and scalable business in the UK.",
    facts: [["Who it's for", "Founders with an innovative business idea"], ["Key requirement", "Endorsement from an approved body"], ["Pathway", "Can lead to settlement"]],
    intro: [
      "The Innovator Founder route replaced the Start-up and Innovator visas. It is for experienced or first-time entrepreneurs with a business idea that is new, innovative, viable and scalable — endorsed by a Home Office–approved endorsing body.",
      "We help you shape your business plan to meet the endorsement criteria, prepare for the endorsement interview and then secure your visa."
    ],
    eligibility: [
      "Endorsement from an approved endorsing body",
      "An innovative, viable and scalable business idea",
      "Active involvement in the day-to-day running of the business",
      "English language at the required level and sufficient maintenance funds",
    ],
    help: [
      ["Business plan review", "Strengthening your plan against innovation, viability and scalability tests."],
      ["Endorsement preparation", "Mock interviews and pitch coaching for endorsing body assessments."],
      ["Visa application", "Preparing and submitting the visa application once endorsed."],
      ["Checkpoints & settlement", "Planning for contact point meetings and qualifying for ILR."],
    ],
    faqs: [
      ["Is there a minimum investment?", "The previous £50,000 minimum investment requirement was removed when the Innovator Founder route launched, although you must still show your business is viable."],
      ["Can I work for another employer?", "You may be able to undertake some employment outside your business, subject to conditions. We'll advise on what's permitted."],
    ],
  },
  "investor-visa": {
    title: "Investor Visa",
    short: "Advice for existing Tier 1 Investors and on investment-led alternatives for new applicants.",
    facts: [["Who it's for", "High-net-worth individuals & existing investors"], ["Status", "Tier 1 Investor closed to new applicants"], ["Alternatives", "Innovator Founder, Global Talent & more"]],
    intro: [
      "The Tier 1 (Investor) route closed to new applicants in February 2022. Existing Tier 1 Investors can still apply to extend their stay and for settlement, within the timeframes set by the Home Office.",
      "For new high-net-worth clients, we advise on the best alternative routes — including Innovator Founder, Global Talent and family routes — and on how to structure your UK plans."
    ],
    eligibility: [
      "Existing Tier 1 Investor visa holders seeking extension or settlement",
      "Maintaining qualifying investments throughout the relevant period",
      "Meeting continuous residence and absence requirements",
      "New applicants: assessment against alternative business or talent routes",
    ],
    help: [
      ["Extensions & ILR", "Applications for existing investors before the route fully closes."],
      ["Investment evidence", "Demonstrating that qualifying investments were maintained."],
      ["Alternative routes", "Strategic advice for new investors on the best route available."],
      ["Family members", "Dependant applications for partners and children."],
    ],
    faqs: [
      ["Can I still apply for a new Investor visa?", "No. The route closed to new applicants in 2022. We can advise you on alternative routes that may suit your circumstances."],
      ["I'm already a Tier 1 Investor — what should I do?", "Speak to us early. Extension and settlement deadlines apply, and your investments must have been maintained correctly."],
    ],
  },
  "high-potential-individual": {
    title: "High Potential Individual",
    short: "For recent graduates of top global universities to live and work in the UK without sponsorship.",
    facts: [["Who it's for", "Recent graduates of top-ranked universities"], ["Sponsorship", "None required"], ["Duration", "Typically 2 years (3 for PhD)"]],
    intro: [
      "The High Potential Individual (HPI) visa allows recent graduates from eligible top-ranked universities outside the UK to come to the UK and work, look for work or be self-employed — without a job offer or sponsor.",
      "It's a great stepping stone into the UK job market. We check your eligibility and help you plan your next move into a longer-term route such as Skilled Worker."
    ],
    eligibility: [
      "A qualifying degree awarded in the last five years by an eligible university",
      "The university appeared on the Global Universities List for the relevant year",
      "Degree verification through the designated credentials service",
      "English language at the required level and sufficient funds",
    ],
    help: [
      ["Eligibility check", "Confirming your university and graduation year qualify."],
      ["Credentials verification", "Guidance on the degree verification process."],
      ["Application", "Preparing your visa application and supporting documents."],
      ["Next-step planning", "Mapping a switch to Skilled Worker or another long-term route."],
    ],
    faqs: [
      ["Can I extend the HPI visa?", "No. The HPI visa cannot be extended, but you may be able to switch to another route such as Skilled Worker before it expires."],
      ["Does it lead to settlement?", "Not directly. Time on HPI doesn't count towards settlement, so planning your next route early is important."],
    ],
  },
};

const insights = [
  {
    slug: "how-to-avoid-common-visa-refusals",
    title: "Seven common reasons UK visa applications are refused — and how to avoid them",
    meta: "Guide · 6 min read",
    excerpt: "From financial evidence in the wrong format to unexplained travel history, these are the issues we see most often.",
    icon: "doc",
    body: [
      ["p", "Most refusals aren't caused by applicants being ineligible — they're caused by avoidable mistakes in how an application is prepared. Here are the issues we see most often."],
      ["h2", "1. Financial evidence in the wrong format"],
      ["p", "Many routes have strict rules on what financial documents are accepted, the period they must cover and how recent they must be. A statement that is one day out of date can be enough for a refusal."],
      ["h2", "2. Missing or inconsistent documents"],
      ["p", "Caseworkers compare information across your form and documents. Different dates, spellings or employment details raise doubts about credibility."],
      ["h2", "3. Not disclosing previous refusals or convictions"],
      ["p", "Failing to disclose a past refusal, overstay or conviction is often treated far more seriously than the underlying issue — and can lead to a ban for deception."],
      ["h2", "4. Applying under the wrong route"],
      ["p", "Some people qualify for more than one route. Choosing the wrong one can cost time, money and future settlement eligibility."],
      ["h2", "5. Weak relationship evidence"],
      ["p", "For family routes, the Home Office must be satisfied your relationship is genuine and subsisting. Evidence should show a consistent story over time."],
      ["h2", "6. Overlooking English language and test requirements"],
      ["p", "Using a test that isn't approved, or one that has expired, is a surprisingly common reason for refusal."],
      ["h2", "7. Leaving it too late"],
      ["p", "Applying close to your visa expiry leaves no time to fix problems. Start early and get advice before you submit."],
      ["cta", "Worried about your application? Call our office or send us a WhatsApp message for a free initial chat."],
    ],
  },
  {
    slug: "sponsor-licence-compliance-checklist",
    title: "Sponsor licence compliance: an employer's checklist",
    meta: "Business · 5 min read",
    excerpt: "The record-keeping and reporting duties every licensed sponsor must get right to protect their licence.",
    icon: "building",
    body: [
      ["p", "Holding a sponsor licence is a privilege, not a right. The Home Office expects sponsors to act as an extension of immigration control, and compliance visits can happen with little notice."],
      ["h2", "Right to work checks"],
      ["p", "Carry out and retain compliant right to work checks for every employee — not just sponsored workers — before employment starts."],
      ["h2", "Reporting duties"],
      ["p", "Report relevant changes through the Sponsor Management System within the required timescales, such as a sponsored worker not starting, unauthorised absences, or changes to their role or salary."],
      ["h2", "Record keeping"],
      ["p", "Keep copies of key documents for each sponsored worker, including passports, contact details, absence records and evidence of recruitment where required."],
      ["h2", "Genuine vacancies and salaries"],
      ["p", "Ensure the role you assign a Certificate of Sponsorship for genuinely exists, matches the occupation code and is paid at the correct rate."],
      ["h2", "Key personnel"],
      ["p", "Keep your Authorising Officer, Key Contact and Level 1 Users up to date, and make sure they understand their responsibilities."],
      ["cta", "Want a mock compliance audit? Call our office to arrange one before the Home Office visits."],
    ],
  },
  {
    slug: "spouse-visa-financial-requirement-explained",
    title: "The spouse visa financial requirement, explained",
    meta: "Family · 5 min read",
    excerpt: "Which income sources count, how savings can be used and what to do if you fall short.",
    icon: "heart",
    body: [
      ["p", "The financial requirement is often the hardest part of a spouse or partner application. The minimum income figure has changed in recent years, so always check the current threshold before applying."],
      ["h2", "Sources of income that may count"],
      ["ul", ["Salaried or non-salaried employment in the UK", "Self-employment and director income (with specified evidence)", "Pension income", "Non-employment income such as property rental", "Cash savings above a set threshold"]],
      ["h2", "Using savings"],
      ["p", "Savings can be used on their own or combined with income in certain categories. They usually need to have been held for a specified period and must be in an accessible form."],
      ["h2", "Exemptions"],
      ["p", "If the sponsor receives certain disability or carer-related benefits, a different test may apply — showing 'adequate maintenance' instead of meeting the income threshold."],
      ["h2", "If you fall short"],
      ["p", "Where refusal would result in unjustifiably harsh consequences, an application may still succeed on exceptional circumstances grounds. These cases need careful legal argument."],
      ["cta", "Not sure if you meet the requirement? Message us on WhatsApp with your situation."],
    ],
  },
  {
    slug: "preparing-for-settlement-ilr",
    title: "Preparing for Indefinite Leave to Remain: what to do now",
    meta: "Settlement · 4 min read",
    excerpt: "Practical steps to take a year before your ILR date to make settlement straightforward.",
    icon: "home",
    body: [
      ["p", "Settlement is a major milestone. A little preparation in the year before you apply can make the process far smoother — especially while settlement rules are under review."],
      ["h2", "Track your absences"],
      ["p", "Keep a record of every trip outside the UK. Absences above permitted limits can break continuous residence."],
      ["h2", "Book your Life in the UK test"],
      ["p", "Most ILR applicants need to pass the Life in the UK test. Book it early so it doesn't delay your application."],
      ["h2", "Check your English language evidence"],
      ["p", "Make sure you have an accepted qualification or test at the required level, or confirm you are exempt."],
      ["h2", "Keep your documents organised"],
      ["p", "Payslips, bank statements, tenancy agreements and employer letters are easier to gather as you go than all at once."],
      ["cta", "Approaching your settlement date? Call our office to plan your ILR application."],
    ],
  },
];

const faqs = [
  { group: "Getting started", items: [
    ["How do I get started?", "Simply call our office on 020 4621 5752 or send us a WhatsApp message. We'll have an initial conversation about your circumstances and explain your options and next steps."],
    ["Do you offer fixed fees?", "Yes. After understanding your case, we provide a clear, fixed professional fee in writing before any work begins, so there are no surprises. Home Office fees are separate and set by the government."],
    ["Can you help if I'm outside the UK?", "Absolutely. We regularly help clients applying from overseas. Consultations can take place by phone, video call or WhatsApp."],
    ["Which languages do you speak?", "Please ask when you call — we'll do our best to arrange support in your preferred language."],
  ]},
  { group: "Applications & timelines", items: [
    ["How long will my application take?", "Processing times depend on the route and where you apply from. We'll give you a realistic timeline at the outset and advise on priority services where available."],
    ["What documents will I need?", "Every case is different. Once instructed, we send you a tailored checklist so you know exactly what to gather."],
    ["My application was refused — can you help?", "Yes. We review refusal decisions, explain why the application failed and advise on the best route forward, whether that's a fresh application, administrative review or appeal."],
  ]},
  { group: "About Tide Immigration", items: [
    ["Are you regulated?", "Yes. Tide Immigration Services is regulated by the Immigration Advice Authority (IAA), the body that oversees immigration advisers in the UK."],
    ["Where are your offices?", "We have offices in Watford (Iveco House, Watford WD17 1ET), Slough (268 Bath Rd, Slough SL1 4DX) and Manchester (Spaces / Regus, Peter House, Oxford St, Manchester M1 5AN). Meetings are by appointment."],
    ["Do you work with businesses?", "Yes. We help employers obtain and manage sponsor licences, recruit international talent and stay compliant."],
  ]},
];

const reviews = [
  { name: "Aisha Rahman", when: "2 weeks ago", service: "skilled-worker-visa",
    text: "Tide handled my Skilled Worker visa from start to finish. The team was responsive, transparent on fees, and got my decision in under three weeks. Genuinely the most professional advisors I've worked with." },
  { name: "James Whitcombe", when: "1 month ago", service: "sponsor-licence",
    text: "We engaged Tide for our sponsor licence application. They demystified the entire process, prepared every document and our licence was granted first time. Highly recommend for any UK employer." },
  { name: "Priya Shah", when: "1 month ago", service: "uk-spouse-visa",
    text: "Outstanding spouse visa support. Honest, calm and incredibly thorough — they spotted issues with our evidence that would have caused a refusal. Worth every penny." },
  { name: "Oluwaseun Adebayo", when: "2 months ago", service: "leave-to-remain",
    text: "My ILR application felt complex until I spoke to Tide. They built a clear strategy, prepared the bundle, and I was granted indefinite leave to remain without a single query from the Home Office." },
  { name: "Marta Kowalski", when: "3 months ago", service: null,
    text: "After two previous refusals elsewhere, Tide took on my case and won at appeal. Honest about prospects, brilliant on strategy. I am forever grateful." },
  { name: "David Chen", when: "3 months ago", service: "global-talent-visa",
    text: "Global Talent endorsement secured. The team coached me through the evidence narrative and presented my portfolio in the strongest possible light." },
];

module.exports = { categories, services, defaultSteps, insights, faqs, reviews };
