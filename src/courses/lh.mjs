// Life & Health (CO) — Colorado Life and Accident & Health producer license
// Built from the Pearson VUE Colorado Insurance Content Outlines (effective 1/1/2024, #120606)
// and the Colorado Insurance Licensing Candidate Handbook (#120600, July 2026 edition, rev. 09/2026).
// Currency audit: November 29, 2026.
// Question shapes:
//  ["mc", prompt, [options], correctIndex, why]
//  ["tf", statement, true|false, why]
//  ["fill", "sentence with ___", [options], correctIndex, why]
//  ["match", prompt, [[term, meaning], ...]]
export default {
  id: "lh",
  name: "Life & Health (CO)",
  long: "Colorado Life & Health Producer License",
  color: "lh",
  exam: {
    questions: "Two exams: Life (01) 80 scored + 10 pretest; Accident & Health (02) 80 scored + 11 pretest",
    time: "2 hours per exam",
    pass: "Scaled score on a 0–100 scale, cut set by the Division (practice target 70)",
    passNum: 70,
    scored: 80,
    minutes: 120,
    vendor: "Pearson VUE test centers (online testing ended 12/15/2025), for the Colorado Division of Insurance",
    note: "Colorado gives Life and Accident & Health as two separate exams (no combined exam), each 50 general-knowledge plus 30 Colorado-law scored questions. You must finish 50 hours of approved pre-licensing training per line first, then apply on Sircon or NIPR within a year of passing. The fee is $41 for up to two exams in one session, and you must wait 24 hours before booking a retake.",
  },
  // Item counts from the official outlines: Life 50 general + 30 Colorado; A&H 50 general + 30 Colorado.
  // Weight = items / 160 total scored items. The "common" Colorado section appears on both exams
  // (20 Life items + 19 A&H items), so it is one study section here.
  outline: [
    { id: "l1", name: "Life: Types of Policies (incl. annuities)", weight: 9.4 },
    { id: "l2", name: "Life: Provisions, Riders, Options, and Exclusions", weight: 9.4 },
    { id: "l3", name: "Life: Application, Underwriting, Delivery, Contract Law", weight: 7.5 },
    { id: "l4", name: "Life: Retirement and Other Insurance Concepts", weight: 5 },
    { id: "h1", name: "A&H: Types of Policies", weight: 10 },
    { id: "h2", name: "A&H: Policy Provisions, Clauses, and Riders", weight: 9.4 },
    { id: "h3", name: "A&H: Social Insurance", weight: 3.7 },
    { id: "h4", name: "A&H: Other Insurance Concepts", weight: 3.1 },
    { id: "h5", name: "A&H: Field Underwriting Procedures", weight: 5 },
    { id: "co", name: "Colorado Law Common to All Lines (both exams)", weight: 24.4 },
    { id: "lco", name: "Colorado Law Pertinent to Life Only", weight: 6.3 },
    { id: "hco", name: "Colorado Law Pertinent to Sickness and Accident Only", weight: 6.8 },
  ],
  sources: [
    { title: "Pearson VUE: Colorado Insurance", url: "https://www.pearsonvue.com/us/en/co/insurance.html" },
    { title: "Pearson VUE: Colorado Insurance Licensing Candidate Handbook (#120600)", url: "https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120600.pdf" },
    { title: "Pearson VUE: Colorado Insurance Content Outlines (#120606, eff. 1/1/2024)", url: "https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120606.pdf" },
    { title: "Pearson VUE: Insurance Practice Tests", url: "https://www.pearsonvue.com/practicetests/insurance" },
    { title: "Colorado Division of Insurance: Producers", url: "https://doi.colorado.gov/insurance-industry/for-producers/agents" },
    { title: "Colorado Division of Insurance: Colorado Option", url: "https://doi.colorado.gov/colorado-option" },
    { title: "NIPR: Colorado resident individual licensing", url: "https://nipr.com/licensing-center/state-requirements/colorado-resident-licensing-individual" },
    { title: "C.R.S. 10-2-201 (pre-licensing education)", url: "https://colorado.public.law/statutes/crs_10-2-201" },
    { title: "C.R.S. 10-2-801 (license discipline, reporting)", url: "https://colorado.public.law/statutes/crs_10-2-801" },
    { title: "C.R.S. 10-2-704 (fiduciary duty, commingling)", url: "https://colorado.public.law/statutes/crs_10-2-704" },
    { title: "C.R.S. 10-3-1104 and 10-3-1108 (unfair practices, penalties)", url: "https://colorado.public.law/statutes/crs_10-3-1108" },
    { title: "C.R.S. 10-7-302 (life free look)", url: "https://colorado.public.law/statutes/crs_10-7-302" },
    { title: "C.R.S. 10-7-109 (suicide)", url: "https://colorado.public.law/statutes/crs_10-7-109" },
    { title: "3 CCR 702-4, Reg. 4-1-4 (replacement)", url: "https://www.law.cornell.edu/regulations/colorado/3-CCR-702-4-1-4-7" },
    { title: "3 CCR 702-4, Reg. 4-1-11 (annuity best interest)", url: "https://www.law.cornell.edu/regulations/colorado/department-700/division-702/3-CCR-702-4/section-3-CCR-702-4-Series-4-1/regulation-4-1-11" },
    { title: "C.R.S. 10-16-104, 10-16-108, 10-16-140 (health mandates, continuation, grace)", url: "https://colorado.public.law/statutes/crs_10-16-108" },
    { title: "C.R.S. 10-20-104 (Life & Health Insurance Protection Association limits)", url: "https://colorado.public.law/statutes/crs_10-20-104" },
  ],
  units: [
    // ───────────────────────── LIFE GENERAL KNOWLEDGE ─────────────────────────
    {
      t: "How insurance contracts work",
      d: "Risk, contract law and getting a policy issued",
      sec: "l3",
      co: false,
      lessons: [
        {
          t: "Risk & contract law",
          teach: [
            ["Risk and insurable interest", "**Pure risk** is a chance of loss only (death, illness). It is insurable. **Speculative risk** is a chance of loss *or* gain (gambling, investing). It is not.\n\nInsurance works by the **law of large numbers**: pool enough similar people and losses become predictable.\n\n**Insurable interest** means the owner would suffer a real loss if the insured died: yourself, a spouse, close family, a business partner, a key employee, a creditor (up to the debt). For life insurance it must exist **at application**, not at death."],
            ["Elements of a contract", "Every contract needs four things:\n• **Offer and acceptance**: the applicant offers by applying (usually with the first premium); the insurer accepts by issuing\n• **Consideration**: the applicant gives the application statements and premium; the insurer gives its promise to pay\n• **Competent parties**: of legal age and sound mind\n• **Legal purpose**: no insurable interest or a criminal aim voids the contract"],
            ["What makes insurance contracts unusual", "• **Aleatory**: unequal exchange. A $40 premium might lead to a $250,000 payout.\n• **Adhesion**: the insurer writes it, take it or leave it, so **ambiguities are read in favor of the insured**\n• **Unilateral**: only the insurer makes a legally enforceable promise; the owner can stop paying anytime\n• **Conditional**: the insurer pays only if conditions are met (premiums paid, proof of loss filed)\n\nApplication answers are **representations** (true to the best of your knowledge). A **warranty** is a statement guaranteed literally true. A misrepresentation voids coverage only if it is **material**. **Concealment** is withholding a material fact."],
          ],
          q: [
            ["mc", "Which risk can be insured?", ["Losing money on a stock trade", "Losing a poker hand", "Dying before your mortgage is paid off", "A new restaurant failing to turn a profit"], 2, "Insurers cover pure risk, where the only outcomes are loss or no loss. The others are speculative risks with a chance of gain."],
            ["mc", "In a life insurance contract, the applicant's consideration is:", ["The application statements and the first premium", "The insurer's promise to pay", "The agent's signature", "The beneficiary designation"], 0, "The applicant gives the application and initial premium; the insurer's promise to pay is its consideration."],
            ["mc", "A policy's wording is unclear and a court rules for the insured. Which contract feature explains this?", ["Aleatory", "Unilateral", "Conditional", "Adhesion"], 3, "In a contract of adhesion the insurer drafted every word, so it bears the cost of any ambiguity."],
            ["mc", "All of the following are elements of a legal contract EXCEPT:", ["Offer and acceptance", "A notarized signature", "Consideration", "Competent parties"], 1, "The four elements are offer and acceptance, consideration, competent parties and legal purpose. Notarization is not required."],
            ["tf", "Statements on a life insurance application are generally treated as warranties that must be literally true.", false, "They are representations, true to the best of the applicant's knowledge. Only material misrepresentations can void coverage."],
            ["fill", "For life insurance, insurable interest must exist at the time of ___.", ["application", "death", "each premium payment", "the first policy anniversary"], 0, "It must exist when the policy is applied for. It need not still exist at death (for example, after a divorce)."],
            ["match", "Match the contract feature", [["Aleatory", "Unequal exchange of value"], ["Adhesion", "Ambiguity favors the insured"], ["Unilateral", "Only the insurer is bound"], ["Conditional", "Insured must meet terms to collect"]]],
          ],
        },
        {
          t: "Application, underwriting & delivery",
          teach: [
            ["The application", "The application has general information, medical history and the agent's report. The **proposed insured must sign** (and the owner, if different), plus the producer.\n\nIf the applicant makes a mistake, the producer should have the applicant **correct it and initial the change**, or start a new application. Never use correction fluid and never change answers yourself. An incomplete application is sent back and delays coverage.\n\nIf a policy will **replace** existing coverage, replacement forms are required (Colorado rules are in the Colorado units)."],
            ["Receipts and when coverage starts", "• **Conditional receipt** (most common): given when the first premium is paid with the application. Coverage starts on the **application date (or exam date, if later)** *if* the applicant turns out insurable as applied.\n• **Binding receipt**: temporary coverage right away, usually for a limited time, even before underwriting is done.\n• **No premium with the application**: coverage starts only when the policy is **delivered**, the premium is collected and the producer gets a **statement of good health**.\n\nAt delivery, explain the policy, riders, exclusions and any **rating** (a substandard premium)."],
            ["Underwriting tools and federal laws", "Underwriters classify risk: **preferred, standard, substandard (rated)** or declined.\n\nSources: the application, **attending physician statement (APS)**, paramedical exam, **MIB** (Medical Information Bureau, a member database of prior application data) and **inspection / consumer reports**.\n\n• **Fair Credit Reporting Act**: applicant must be told a consumer report may be ordered; if coverage is declined or rated because of it, the insurer must say so and name the reporting agency\n• **HIPAA**: protects health information privacy; disclose at point of sale\n• **HIV testing**: requires the applicant's informed written consent\n• **USA PATRIOT Act / anti-money laundering**: insurers run AML programs and report suspicious activity; large cash is a red flag\n• **Gramm-Leach-Bliley**: privacy notice on how personal information is shared; customers can opt out of sharing with unaffiliated third parties\n• **STOLI / IOLI**: stranger-originated life insurance, bought for investors who lack insurable interest. It is prohibited."],
          ],
          q: [
            ["mc", "An applicant pays the first premium and gets a conditional receipt. She is examined two days later and dies in a car crash before the policy is issued. Underwriting shows she was insurable as applied. The insurer:", ["Owes nothing because the policy was never delivered", "Refunds the premium only", "Pays the death benefit", "Pays half the face amount"], 2, "Under a conditional receipt, coverage dates back to the application (or exam) if the applicant was insurable as applied."],
            ["mc", "No premium was collected with the application. When the policy is delivered, the producer should:", ["Collect the premium and obtain a signed statement of good health", "Leave it with the applicant and collect the premium next month", "Backdate coverage to the application date", "Ask the insurer to issue a binding receipt"], 0, "Coverage begins only when the premium is paid and the insured confirms continued good health at delivery."],
            ["mc", "An applicant answers a question incorrectly on a paper application. The BEST way to fix it is to:", ["Use correction fluid and write the right answer", "Have the producer change the answer later", "Leave it and attach a note to the underwriter", "Have the applicant correct it and initial the change"], 3, "The applicant must initial any change so it is clearly the applicant's own statement."],
            ["mc", "Under the Fair Credit Reporting Act, an insurer that declines an applicant because of a consumer report must:", ["Keep the reason confidential", "Tell the applicant and identify the reporting agency", "Refund double the premium", "Get the Commissioner's approval"], 1, "The FCRA requires an adverse-action notice naming the agency so the consumer can check and dispute the report."],
            ["mc", "Which is NOT a typical underwriting source for individual life insurance?", ["Attending physician statement", "MIB report", "The applicant's federal tax returns from ten years ago", "Paramedical exam"], 2, "APS, MIB and paramedical exams are standard. Decade-old tax returns are not a routine underwriting source."],
            ["tf", "A life insurer may test an applicant for HIV without telling the applicant, as long as the result is kept confidential.", false, "HIV testing requires the applicant's informed written consent."],
            ["fill", "Investors arranging a policy on a stranger's life with no insurable interest is called ___.", ["STOLI", "a viatical", "a key person plan", "a split-dollar plan"], 0, "Stranger-originated life insurance (STOLI) is prohibited because investors lack insurable interest."],
            ["match", "Match the law to its purpose", [["Fair Credit Reporting Act", "Accuracy and notice for consumer reports"], ["USA PATRIOT Act", "Anti-money laundering programs"], ["Gramm-Leach-Bliley", "Privacy notice and opt-out"], ["HIPAA", "Health information privacy"]]],
          ],
        },
      ],
    },
    {
      t: "Life insurance policies",
      d: "Term, whole, universal, variable and indexed",
      sec: "l1",
      co: false,
      lessons: [
        {
          t: "Term and whole life",
          teach: [
            ["Term life", "**Temporary** coverage for a set period (10, 20, 30 years). **No cash value**, so it is the cheapest coverage per dollar.\n\n• **Level term**: same death benefit throughout\n• **Decreasing term**: shrinking benefit, often to match a **mortgage**\n• **Annually renewable term (ART)**: renews each year, premium rises with age\n• **Return of premium term**: refunds premiums if you outlive the term; costs more\n\n**Renewable**: can renew without new evidence of insurability (at an older-age premium). **Convertible**: can switch to permanent coverage without evidence of insurability."],
            ["Whole life", "**Ordinary (straight) whole life**: level premiums for life, guaranteed death benefit, guaranteed **cash value** that equals the face amount at maturity (age 100 or 121).\n\n**Limited-pay whole life**: premiums for a limited time (like 20-pay or paid-up at 65) but coverage for life. Higher premiums, faster cash value.\n\n**Single-premium whole life**: one lump sum. Immediate large cash value, but it is usually a **modified endowment contract** for taxes."],
            ["Who is who", "**Owner**: controls the policy (names beneficiaries, takes loans) and usually pays premiums.\n**Insured**: the person whose life is covered.\n**Beneficiary**: receives the death benefit.\n\nThe owner and insured are often the same person, but not always. A parent can own a policy on a child."],
          ],
          q: [
            ["mc", "A 30-year-old father wants the most death benefit for the lowest premium to protect his family until his kids finish college. Which is MOST suitable?", ["20-year level term", "Single-premium whole life", "Limited-pay whole life", "Variable universal life"], 0, "Term buys the most coverage per dollar because it has no cash value, and a 20-year term matches the need."],
            ["mc", "Which term policy is commonly used to cover the balance of a home mortgage?", ["Level term", "Return of premium term", "Annually renewable term", "Decreasing term"], 3, "The death benefit shrinks along with the mortgage balance."],
            ["mc", "A term policy lets the insured switch to whole life without proving insurability. This feature is:", ["Renewable", "Convertible", "Level", "Paid-up"], 1, "Convertibility allows an exchange to permanent coverage without new medical underwriting."],
            ["mc", "Compared with ordinary whole life of the same face amount, a 20-pay whole life policy has:", ["Lower premiums and slower cash value", "No cash value", "Higher premiums and faster cash value growth", "Coverage only for 20 years"], 2, "Squeezing lifetime premiums into 20 years means larger payments and quicker cash value, but coverage still lasts for life."],
            ["mc", "All of the following describe ordinary whole life EXCEPT:", ["Coverage for a set number of years only", "Guaranteed cash value", "Level premium", "Guaranteed death benefit"], 0, "Coverage for a set number of years describes term. Whole life lasts for the insured's whole life."],
            ["tf", "Term life insurance builds cash value that the owner can borrow against.", false, "Term is pure protection with no cash value."],
            ["fill", "An annually renewable term policy's premium ___ each year.", ["increases", "decreases", "stays level", "is waived"], 0, "ART renews each year at the insured's new, older age, so the premium rises."],
          ],
        },
        {
          t: "Universal, variable, indexed & joint",
          teach: [
            ["Universal life", "**Universal life (UL)** unbundles the policy: premiums go into a cash account, the insurer deducts monthly **cost of insurance** and expenses, and credits interest (with a guaranteed minimum).\n\n• **Flexible premiums**: pay more, less or skip, as long as cash value covers charges\n• **Adjustable death benefit**\n• **Option A (Option 1)**: level death benefit\n• **Option B (Option 2)**: increasing benefit = face amount **plus** cash value\n\n**Interest-sensitive whole life** has fixed premiums like whole life but credits current interest rates to the cash value."],
            ["Variable and indexed life", "**Variable whole life** and **variable universal life (VUL)**: cash value sits in a **separate account** of subaccounts (like mutual funds). The owner bears the investment risk; cash value is **not guaranteed**. VUL combines flexible premiums with investment choices.\n\nVariable products are securities: a producer needs a **life license plus FINRA registration** (Colorado also requires its Variable Life and Variable Annuity Products authority).\n\n**Indexed life** credits interest based on a market index (like the S&P 500), subject to a **cap** and a **floor** (often 0%), so the cash value can't drop because of index losses."],
            ["Joint plans", "• **Joint life (first-to-die)**: covers two people, pays at the **first** death. Often used by couples or business partners.\n• **Survivorship life (second-to-die)**: pays at the **second** death. Cheaper; often used for estate taxes owed after both spouses die."],
          ],
          q: [
            ["mc", "Which policy lets the owner change premium payments and adjust the death benefit?", ["Ordinary whole life", "Single-premium whole life", "Decreasing term", "Universal life"], 3, "Flexibility in premiums and face amount is the hallmark of universal life."],
            ["mc", "A UL policy has a $200,000 face amount and $30,000 of cash value under Option B. The death benefit is:", ["$170,000", "$230,000", "$200,000", "$30,000"], 1, "Option B pays face plus cash value: $200,000 + $30,000 = $230,000."],
            ["mc", "In a variable life policy, who bears the investment risk?", ["The insurer", "The state guaranty association", "The policyowner", "The beneficiary only"], 2, "Cash value in the separate account rises and falls with the subaccounts, so the owner carries the risk."],
            ["mc", "To sell variable universal life in Colorado, a producer needs:", ["A life license and FINRA securities registration", "Only a life license", "Only a FINRA registration", "A health license"], 0, "Variable products are both insurance and securities. Colorado's handbook requires an active Life license and verifies FINRA registration."],
            ["mc", "A married couple wants coverage to pay estate taxes due after both have died, at the lowest premium. Which is MOST suitable?", ["Joint life (first-to-die)", "Annually renewable term", "Two decreasing term policies", "Survivorship (second-to-die) life"], 3, "Second-to-die pays when the money is needed, and covering the second death is cheaper."],
            ["tf", "An indexed life policy's cash value typically has a floor that protects it from losses when the index falls.", true, "Index credits are subject to a cap and a floor (often 0%), so market drops don't reduce credited interest below the floor."],
            ["match", "Match the policy", [["Universal life", "Flexible premium, adjustable benefit"], ["Variable life", "Separate account, owner bears risk"], ["Indexed life", "Credits tied to an index with a cap"], ["Joint life", "Pays at first death"]]],
          ],
        },
      ],
    },
    {
      t: "Annuities",
      d: "Turning savings into lifetime income",
      sec: "l1",
      co: false,
      lessons: [
        {
          t: "Annuity types and payouts",
          teach: [
            ["What an annuity does", "Life insurance protects against dying too soon. An annuity protects against **living too long** (outliving your money).\n\n• **Annuitant**: the person whose life the payments are based on\n• **Accumulation period**: money goes in and grows **tax-deferred**\n• **Annuity (payout) period**: money comes out as income\n\nFunding: **single premium** (one deposit) or **flexible premium** (ongoing deposits).\nTiming: **immediate** (payments start within about a year, so single premium only) or **deferred**."],
            ["Fixed, variable, indexed", "• **Fixed annuity**: insurer guarantees a minimum interest rate; insurer bears investment risk\n• **Variable annuity**: separate account subaccounts; owner bears risk; a security (needs FINRA registration). Purchase units in accumulation are **accumulation units**; at payout they convert to **annuity units**.\n• **Indexed annuity**: interest tied to an index with a cap and participation rate, plus a floor that protects principal\n\nMost deferred annuities have **surrender charges** for early withdrawals during the first several years."],
            ["Payout options", "• **Life only (straight life)**: highest payment; stops at death, nothing to heirs\n• **Life with period certain**: lifetime payments, guaranteed for at least, say, 10 years\n• **Refund life (cash or installment)**: if the annuitant dies early, the unpaid premium goes to a beneficiary\n• **Joint and survivor**: payments continue while either of two people lives; lower payment\n• **Period certain** or **fixed amount**: not lifetime, just a set time or amount\n\nRule of thumb: the more guarantees, the **lower** the payment."],
          ],
          q: [
            ["mc", "An annuity mainly protects against:", ["Dying too soon", "Outliving your savings", "Disability", "Medical bills"], 1, "Annuities address longevity risk by paying income for life."],
            ["mc", "Which payout option gives the highest monthly payment for a given amount?", ["Joint and 100% survivor", "Life with 20-year period certain", "Life only", "Cash refund life"], 2, "With no guarantee to heirs, the insurer can pay the most each month."],
            ["mc", "A 64-year-old wants guaranteed lifetime income for herself and her husband, whoever lives longer. Which option is MOST suitable?", ["Joint and survivor", "Life only", "10-year period certain only", "Fixed amount"], 0, "Joint and survivor pays as long as either spouse is alive."],
            ["mc", "Which annuity transfers investment risk to the contract owner?", ["Fixed annuity", "Single-premium immediate fixed annuity", "Indexed annuity with a 0% floor", "Variable annuity"], 3, "Variable annuity values follow the subaccounts, so the owner bears the risk."],
            ["mc", "All of the following are true of an immediate annuity EXCEPT:", ["It is bought with a single premium", "It has a long accumulation period", "Payments begin within about a year", "It can pay for the annuitant's life"], 1, "An immediate annuity skips accumulation; that is the point of buying it."],
            ["tf", "The person whose life expectancy determines annuity payments is the annuitant.", true, "The annuitant is the measuring life; the owner and annuitant are often, but not always, the same."],
            ["fill", "During the accumulation period, a variable annuity owner buys ___ units.", ["accumulation", "annuity", "dividend", "paid-up"], 0, "Accumulation units are bought while saving; they convert to annuity units at payout."],
          ],
        },
      ],
    },
    {
      t: "Policy provisions & riders",
      d: "The fine print every policy carries",
      sec: "l2",
      co: false,
      lessons: [
        {
          t: "Key provisions & beneficiaries",
          teach: [
            ["Standard provisions", "• **Entire contract**: the policy plus the attached application is the whole contract\n• **Insuring clause**: the insurer's basic promise to pay\n• **Free look**: time after delivery to return the policy for a full refund (Colorado: **15 days**; see the Colorado units)\n• **Grace period**: usually **30 or 31 days** after a missed premium; coverage stays in force. If the insured dies in the grace period, the benefit is paid **minus the overdue premium**.\n• **Incontestability**: after **2 years**, the insurer can't contest the policy for misstatements on the application\n• **Misstatement of age or gender**: benefit is adjusted to what the premium would have bought at the true age\n• **Suicide**: suicide within the exclusion period returns premiums only (Colorado limits it to the **first policy year**)\n• **Reinstatement**: a lapsed policy can usually be reinstated within **3 years** (some policies allow 5) with evidence of insurability and back premiums plus interest\n• **Assignment**: **absolute** (all rights transferred) or **collateral** (temporary, to secure a loan)"],
            ["Beneficiaries", "• **Primary**: first in line. **Contingent**: paid only if all primaries have died.\n• **Revocable**: owner can change anytime. **Irrevocable**: must consent to changes and to loans or assignments.\n• **Per stirpes**: a deceased beneficiary's share passes to that person's children. **Per capita**: split among surviving named beneficiaries.\n• **Class designation**: like “my children”\n• **Minors** can't receive proceeds directly; use a guardian, trust or custodial (UTMA) account.\n• **Common disaster** (Uniform Simultaneous Death Act): if the insured and primary beneficiary die together with no proof who died first, the insured is presumed to have **survived**, so proceeds go to the contingent beneficiary or the estate."],
            ["Exclusions", "Life policies may exclude or limit death from **war**, **aviation** (other than as a fare-paying passenger) and **hazardous occupations or hobbies**. Instead of an exclusion, the insurer may charge an extra (rated) premium."],
          ],
          q: [
            ["mc", "An insured dies 3 years after buying a policy, and the insurer learns he understated his weight on the application. The insurer most likely:", ["Can deny the claim for misrepresentation", "Pays only the premiums back", "Must pay because the contestable period has passed", "Reduces the benefit by half"], 2, "After the 2-year contestable period, the insurer can't void the policy for application misstatements."],
            ["mc", "An insured with a $100,000 policy misses the premium due June 1 and dies June 20. The insurer pays:", ["$100,000 minus the overdue premium", "Nothing; the policy lapsed", "$100,000 plus a refund of premium", "Only the cash value"], 0, "Death during the grace period is covered; the unpaid premium is deducted from the benefit."],
            ["mc", "An insured lied about her age, claiming to be 35 when she was 40. At death the insurer will:", ["Deny the claim", "Pay the full face amount", "Refund all premiums", "Pay the amount the premium would have bought at age 40"], 3, "The misstatement of age provision adjusts the benefit to the true age."],
            ["mc", "The owner wants to change the beneficiary, but the current beneficiary is irrevocable. The owner:", ["Can change it anytime", "Needs the irrevocable beneficiary's consent", "Must ask the Commissioner", "Must wait for the incontestable period"], 1, "An irrevocable beneficiary has a vested interest and must consent."],
            ["mc", "A beneficiary designation reads “my children, per stirpes.” One child dies before the insured, leaving two kids. That child's share goes to:", ["The surviving children equally", "The insured's estate", "The deceased child's two kids", "The insurer"], 2, "Per stirpes passes a deceased beneficiary's share down that branch of the family."],
            ["tf", "When the insured and primary beneficiary die in a common accident with no proof of who died first, the law presumes the beneficiary survived.", false, "The Uniform Simultaneous Death Act presumes the insured survived, so proceeds go to the contingent beneficiary or estate."],
            ["mc", "Which is NOT a common life insurance exclusion?", ["Death from heart disease", "Private pilot aviation", "Hazardous hobbies", "Act of war"], 0, "Illness such as heart disease is exactly what life insurance covers. War, aviation and hazardous activity are the usual exclusions."],
            ["match", "Match the provision", [["Entire contract", "Policy plus attached application"], ["Incontestability", "No contest after 2 years"], ["Collateral assignment", "Temporary transfer to secure a loan"], ["Contingent beneficiary", "Paid if all primaries are dead"]]],
          ],
        },
        {
          t: "Options, dividends & riders",
          teach: [
            ["Cash value options", "**Policy loans**: borrow against cash value; unpaid loans plus interest are subtracted from the death benefit.\n**Automatic premium loan (APL)**: if a premium is missed after the grace period, the insurer borrows it from the cash value to keep the policy in force.\n\n**Nonforfeiture options** (the cash value can't be forfeited if you stop paying):\n• **Cash surrender**: take the cash, coverage ends\n• **Reduced paid-up**: smaller permanent policy, no more premiums\n• **Extended term**: same face amount as term insurance for as long as the cash value buys. Usually the **automatic** option."],
            ["Dividends and settlement options", "**Participating** policies (usually from mutual insurers) pay **dividends**, a return of premium overcharge. Not guaranteed, and not taxable up to premiums paid.\n\nDividend options: **cash**, **reduce premium**, **accumulate at interest** (interest is taxable), **paid-up additions**, **one-year term** additions.\n\n**Settlement options** for the death benefit: **lump sum**, **interest only** (insurer holds principal), **fixed period**, **fixed amount**, **life income** options."],
            ["Riders", "• **Waiver of premium**: premiums waived if the insured becomes totally disabled (usually after a waiting period like 6 months). On UL it's **waiver of monthly deduction**.\n• **Payor benefit**: on a child's policy, waives premiums if the adult payor dies or is disabled\n• **Guaranteed insurability**: buy more coverage at set ages or events (marriage, birth) without evidence\n• **Accidental death (AD&D)**: extra benefit, often double (double indemnity), for accidental death; dismemberment pays for loss of limbs or sight\n• **Term rider / other insureds**: adds term coverage on the insured or a family member\n• **Accelerated death benefit**: pays part of the benefit early if terminally ill; **long-term care rider** does the same for LTC\n• **Cost of living**: increases coverage with inflation\n• **Return of premium**: refunds premiums under set conditions"],
          ],
          q: [
            ["mc", "A policyowner stops paying premiums and wants to keep the full face amount for as long as possible. Which option?", ["Reduced paid-up", "Cash surrender", "Accumulate at interest", "Extended term"], 3, "Extended term keeps the full face amount for as long as the cash value can buy term coverage."],
            ["mc", "Which nonforfeiture option provides a smaller amount of permanent coverage with no further premiums?", ["Extended term", "Reduced paid-up", "Automatic premium loan", "One-year term dividend"], 1, "Reduced paid-up uses the cash value as a single premium for a smaller whole life policy."],
            ["mc", "An insured dies with a $250,000 policy and an unpaid $20,000 loan. The beneficiary receives:", ["$250,000", "$270,000", "$230,000", "$20,000"], 2, "Outstanding loans are subtracted: $250,000 − $20,000 = $230,000."],
            ["mc", "Which rider lets an insured buy more coverage after having a child without a medical exam?", ["Guaranteed insurability", "Waiver of premium", "Payor benefit", "Accelerated death benefit"], 0, "Guaranteed insurability allows added coverage at set ages or life events without evidence of insurability."],
            ["mc", "All of the following are dividend options EXCEPT:", ["Paid-up additions", "Reduce premium", "Accumulate at interest", "Extended term"], 3, "Extended term is a nonforfeiture option, not a dividend option."],
            ["tf", "Policy dividends are generally not taxable because they are treated as a return of overpaid premium.", true, "Dividends aren't income until they exceed premiums paid. Interest earned on accumulated dividends is taxable."],
            ["fill", "The ___ rider keeps a policy in force without premiums if the insured becomes totally disabled.", ["waiver of premium", "accidental death", "cost of living", "return of premium"], 0, "Waiver of premium pays the premiums during a qualifying disability."],
          ],
        },
      ],
    },
    {
      t: "Life taxes, business & retirement",
      d: "Taxation, group life, business uses, retirement plans and Social Security",
      sec: "l4",
      co: false,
      lessons: [
        {
          t: "Taxes and group life",
          teach: [
            ["Individual life taxation", "• **Premiums**: not tax-deductible for individuals\n• **Death benefit**: lump sum generally **income-tax-free** to the beneficiary; interest from settlement options is taxable\n• **Cash value growth**: tax-deferred\n• **Surrender**: gain above **cost basis** (premiums paid minus dividends received) is taxed as ordinary income. Example: $60,000 cash value − $45,000 premiums = $15,000 taxable.\n• **Policy loans**: not taxable while the policy stays in force\n• **Accelerated death benefits** for terminal illness: generally tax-free"],
            ["Modified endowment contracts", "A policy funded too fast fails the IRS **7-pay test** and becomes a **modified endowment contract (MEC)**. Once a MEC, always a MEC.\n\nMEC distributions (including loans) are taxed **LIFO**: gains come out first as ordinary income, plus a **10% penalty before 59½**. The death benefit is still tax-free.\n\n**Section 1035 exchanges** are tax-free swaps: life → life, life → annuity, annuity → annuity (and to qualified LTC). Annuity → life is **not** allowed."],
            ["Group life", "One **master policy** goes to the employer; employees get **certificates**. Usually group **term**, issued without individual medical underwriting.\n\n• **Contributory**: employees pay part; usually at least 75% must enroll\n• **Noncontributory**: employer pays all; **100%** of eligible employees covered\n• **Conversion privilege**: an employee leaving the group has **31 days** to convert to an individual permanent policy without evidence of insurability (death in those 31 days is covered)\n• **Taxes**: employer-paid group term up to **$50,000** is tax-free to the employee; the cost of coverage above $50,000 is taxable income"],
          ],
          q: [
            ["mc", "A woman paid $45,000 in premiums and surrenders her whole life policy for $60,000. How much is taxable?", ["$0", "$15,000", "$45,000", "$60,000"], 1, "Only the gain over cost basis is taxable: $60,000 − $45,000 = $15,000, as ordinary income."],
            ["mc", "A beneficiary receives a $500,000 lump-sum death benefit. Income tax owed is generally:", ["Capital gains on the full amount", "Ordinary income on the full amount", "None", "Tax on the amount over $50,000"], 2, "Lump-sum life insurance death proceeds are generally excluded from income."],
            ["mc", "A policy becomes a modified endowment contract when it:", ["Fails the 7-pay test", "Is owned by a business", "Has a loan outstanding", "Pays dividends"], 0, "Funding faster than seven level annual premiums would allow triggers MEC status."],
            ["mc", "Which exchange can NOT be done tax-free under Section 1035?", ["Life policy to annuity", "Annuity to annuity", "Life policy to life policy", "Annuity to life policy"], 3, "Moving from an annuity to life insurance is not allowed; the others are permitted."],
            ["mc", "An employer pays for $80,000 of group term life on an employee. The employee has taxable income for the cost of:", ["$80,000 of coverage", "$30,000 of coverage", "$50,000 of coverage", "None of it"], 1, "The first $50,000 of employer-paid group term is excluded; the cost of the remaining $30,000 is taxable."],
            ["tf", "An employee leaving a group life plan generally has 31 days to convert to an individual policy without proving insurability.", true, "The conversion privilege runs 31 days and requires no evidence of insurability."],
            ["fill", "A noncontributory group plan must cover ___ of eligible employees.", ["100%", "75%", "50%", "10%"], 0, "Because the employer pays everything, all eligible employees are covered."],
          ],
        },
        {
          t: "Business uses, retirement & Social Security",
          teach: [
            ["Needs analysis and business uses", "**Needs analysis** sizes coverage: final expenses, debts, mortgage, income replacement, college, emergency fund.\n\nBusiness uses:\n• **Key person**: business owns and is beneficiary on a vital employee; premiums not deductible\n• **Buy-sell**: funds a purchase of a deceased owner's share. **Cross-purchase**: each owner owns a policy on the others. **Entity (stock redemption)**: the business owns one policy per owner.\n• **Executive bonus (Section 162)**: employer pays premiums on a policy the executive owns; deductible to employer, taxable to the executive\n• **Split-dollar**: employer and employee share premiums and benefits\n\n**Third-party ownership**: someone other than the insured owns the policy (with insurable interest at application). **Life settlement**: an owner sells a policy to a third party for more than cash value but less than face. A **viatical** settlement involves a terminally or chronically ill insured."],
            ["Retirement plans", "**Qualified plans** meet IRS and ERISA rules: employer contributions are **deductible**, growth is **tax-deferred**, they can't discriminate in favor of highly paid employees, and withdrawals are taxable (10% penalty before 59½ unless an exception applies).\n\n• **401(k)**: employee salary deferrals, often with a match\n• **403(b)**: for public schools and nonprofits\n• **SEP**: employer-funded IRAs for small businesses\n• **SIMPLE**: small employers (100 or fewer employees)\n• **Traditional IRA**: possibly deductible contributions, taxable withdrawals\n• **Roth IRA**: after-tax contributions; qualified withdrawals tax-free\n\n**Required minimum distributions** now start at **73** for traditional accounts (not Roth IRAs during the owner's life).\n\n**Nonqualified plans** (like deferred compensation for executives) can favor select employees, but the employer deducts only when benefits are paid."],
            ["Social Security basics", "Social Security (OASDI) is federal social insurance funded by payroll taxes. Workers earn up to **4 credits** a year; **40 credits** makes you **fully insured** for retirement.\n\n• **Full retirement age**: 67 for anyone born in 1960 or later; reduced benefits as early as 62\n• **Disability**: must be unable to do any substantial gainful work, expected to last at least 12 months or end in death; **5-month waiting period**\n• **Survivor benefits**: for a surviving spouse and minor children\n\nLife insurance fills the gap Social Security leaves (it was never designed to replace a full income)."],
          ],
          q: [
            ["mc", "Three partners each own a policy on the other two to fund a buyout. This is:", ["An entity (stock redemption) plan", "Key person insurance", "A cross-purchase plan", "Split-dollar"], 2, "In cross-purchase, owners buy policies on each other."],
            ["mc", "A company buys a policy on its top engineer, naming itself beneficiary. The premiums are:", ["Not tax-deductible", "Tax-deductible as a business expense", "Taxable income to the engineer", "Deductible only after 2 years"], 0, "Key person premiums aren't deductible because the business is the beneficiary."],
            ["mc", "All of the following are features of a qualified retirement plan EXCEPT:", ["Employer contributions are deductible", "Growth is tax-deferred", "It must follow ERISA rules", "It may favor only top executives"], 3, "Qualified plans can't discriminate in favor of highly paid employees. Nonqualified plans can."],
            ["mc", "A teacher at a public school district would most likely have access to a:", ["SIMPLE IRA", "403(b) plan", "Section 162 bonus plan", "Keogh plan"], 1, "403(b) plans serve public schools and tax-exempt organizations."],
            ["mc", "An elderly owner sells his unneeded $500,000 policy to an investor for $120,000, more than its cash value. This is a:", ["1035 exchange", "Viatical loan", "Life settlement", "Policy surrender"], 2, "A life settlement is a sale of a policy to a third party for more than cash value but less than face."],
            ["tf", "To be fully insured for Social Security retirement benefits, a worker generally needs 40 credits.", true, "Forty credits (about 10 years of work) makes a worker fully insured."],
          ],
        },
      ],
    },
    // ───────────────────────── ACCIDENT & HEALTH GENERAL KNOWLEDGE ─────────────────────────
    {
      t: "Health insurance policies",
      d: "Medical expense, disability, AD&D, LTC and more",
      sec: "h1",
      co: false,
      lessons: [
        {
          t: "Medical expense plans",
          teach: [
            ["Medical expense coverage", "**Basic** hospital, medical and surgical policies pay first-dollar for specific services, with low limits.\n\n**Major medical** covers a broad range of costs with a **deductible**, **coinsurance** (like 80/20) and an **out-of-pocket maximum** after which the plan pays 100%.\n\nExample: $2,000 deductible, 80/20, $10,000 bill. You pay $2,000, then 20% of $8,000 = $1,600. Total $3,600; plan pays $6,400."],
            ["Managed care plans", "• **HMO**: prepaid care through a network. A **primary care physician (gatekeeper)** refers you to specialists. Out-of-network care isn't covered except emergencies. Emphasizes **preventive care**.\n• **PPO**: network of providers who agreed to discounted fees. No gatekeeper; out-of-network is covered at a higher cost to you.\n• **POS**: a hybrid; you pick a PCP, but can go out of network for higher cost-sharing."],
            ["Tax-favored accounts", "• **HSA (Health Savings Account)**: must be paired with a qualified **high-deductible health plan (HDHP)**. Contributions are deductible, growth tax-free, and withdrawals for qualified medical costs tax-free. The account belongs to the employee and rolls over. Annual limits change yearly. Can't contribute once enrolled in Medicare.\n• **FSA (Flexible Spending Account)**: employer plan funded by pre-tax salary reductions; generally **use it or lose it** (limited carryover or grace period allowed)\n• **HRA (Health Reimbursement Arrangement)**: funded **only by the employer**; reimburses employee medical costs"],
          ],
          q: [
            ["mc", "A plan has a $1,000 deductible and 80/20 coinsurance. The insured has a $6,000 covered bill. How much does the insured pay (ignoring the out-of-pocket max)?", ["$2,000", "$1,000", "$1,200", "$5,000"], 0, "$1,000 deductible + 20% of the remaining $5,000 ($1,000) = $2,000."],
            ["mc", "Which plan requires a primary care physician to refer members to specialists?", ["PPO", "Hospital indemnity", "Indemnity major medical", "HMO"], 3, "The HMO's PCP acts as a gatekeeper."],
            ["mc", "Which account must be paired with a high-deductible health plan?", ["FSA", "HSA", "HRA", "Dependent care account"], 1, "Only HSA eligibility requires a qualified HDHP."],
            ["mc", "All of the following are true of an HSA EXCEPT:", ["Unused money rolls over each year", "The employee owns the account", "It is funded only by the employer", "Qualified medical withdrawals are tax-free"], 2, "Employees, employers or both can fund an HSA. Employer-only funding describes an HRA."],
            ["tf", "PPO members can see out-of-network providers, but they usually pay more to do so.", true, "PPOs cover out-of-network care at higher cost-sharing."],
            ["fill", "After a major medical plan's ___ is reached, the plan pays 100% of covered costs for the rest of the year.", ["out-of-pocket maximum", "deductible", "copay", "elimination period"], 0, "The out-of-pocket maximum caps the insured's annual cost-sharing."],
            ["match", "Match the account", [["HSA", "Paired with an HDHP, owned by employee"], ["FSA", "Pre-tax salary reduction, use it or lose it"], ["HRA", "Funded only by the employer"], ["HMO", "Gatekeeper PCP and network"]]],
          ],
        },
        {
          t: "Disability, AD&D, LTC & other policies",
          teach: [
            ["Disability income", "Replaces part of earned **income** when you can't work due to sickness or injury.\n\n• **Elimination period**: waiting period before benefits start. Longer = **cheaper**.\n• **Benefit period**: how long benefits last (2 years, 5 years, to 65)\n• **Own occupation**: disabled if you can't do *your* job (more favorable)\n• **Any occupation**: disabled only if you can't do any job you're suited for by education and experience\n\nBusiness versions:\n• **Business overhead expense**: pays rent, utilities and staff while the owner is disabled; premiums deductible, benefits taxable\n• **Disability buy-out**: funds purchase of a disabled owner's share, often in a lump sum\n• **Key employee disability**: pays the business if a key employee is disabled\n• **Group disability**: short-term and long-term plans for employees"],
            ["AD&D and limited policies", "**Accidental death and dismemberment** pays the **principal sum** for accidental death and a **capital sum** (a percentage of the principal) for loss of limbs or sight.\n\nOther policies:\n• **Dental** and **vision**\n• **Cancer / specified disease** and **critical illness**: pay for named conditions\n• **Hospital indemnity**: fixed amount per day in the hospital, regardless of actual costs\n• **Short-term medical**: temporary coverage, not ACA-compliant\n• **Accident-only**\n• **Worksite (voluntary)** plans sold through employers, often employee-paid"],
            ["Long-term care and Medigap", "**Long-term care (LTC)** pays for care that regular health insurance and Medicare mostly don't: nursing homes, assisted living, home health, adult day care, respite care. Levels: **skilled**, **intermediate**, **custodial**.\n\nBenefit trigger: inability to perform **2 of 6 activities of daily living** (bathing, dressing, eating, toileting, transferring, continence) **or** cognitive impairment. Policies are guaranteed renewable and must offer **inflation protection**; there's a **30-day free look**.\n\n**Medicare supplement (Medigap)**: private policies that fill Medicare's gaps (deductibles, coinsurance). Standardized plans with letter names. **Open enrollment**: 6 months starting the month you're 65 or older and enrolled in Part B, with no medical underwriting. 30-day free look."],
          ],
          q: [
            ["mc", "To lower a disability income premium, the insured could:", ["Choose a longer elimination period", "Choose a longer benefit period", "Switch to own-occupation coverage", "Add a cost-of-living rider"], 0, "A longer waiting period means fewer claims paid, so the premium drops."],
            ["mc", "A surgeon wants disability coverage that pays if she can't operate, even if she could teach. Which definition is MOST suitable?", ["Any occupation", "Workers compensation", "Presumptive only", "Own occupation"], 3, "Own occupation pays when you can't do your specific job."],
            ["mc", "A dentist wants coverage that pays office rent and staff salaries if he is disabled. Which policy?", ["Disability buy-out", "Business overhead expense", "Key employee disability", "Hospital indemnity"], 1, "Business overhead expense covers the practice's ongoing costs during the owner's disability."],
            ["mc", "An AD&D policy pays a percentage of the principal sum for loss of a hand. That amount is called the:", ["Elimination amount", "Residual benefit", "Capital sum", "Face value"], 2, "The principal sum is for death; the capital sum is the percentage paid for dismemberment."],
            ["mc", "LTC benefits typically begin when the insured can't perform how many activities of daily living?", ["2 of 6", "1 of 6", "4 of 6", "All 6"], 0, "The standard trigger is 2 of 6 ADLs or a cognitive impairment."],
            ["mc", "All of the following are activities of daily living EXCEPT:", ["Bathing", "Transferring", "Continence", "Driving"], 3, "The six ADLs are bathing, dressing, eating, toileting, transferring and continence. Driving is not one."],
            ["tf", "A hospital indemnity policy pays a fixed daily amount regardless of the actual hospital bill.", true, "It pays a set benefit per day of confinement, not the actual expenses."],
            ["fill", "Medigap open enrollment lasts ___ months, starting when a person is 65+ and enrolled in Part B.", ["6", "3", "12", "24"], 0, "During that 6-month window, insurers can't deny coverage or charge more for health conditions."],
          ],
        },
      ],
    },
    {
      t: "Health policy provisions",
      d: "Uniform provisions, cost sharing and renewability",
      sec: "h2",
      co: false,
      lessons: [
        {
          t: "Mandatory and optional provisions",
          teach: [
            ["Mandatory uniform provisions (the timeline)", "Individual health policies carry standard (NAIC uniform) provisions:\n\n• **Entire contract**: policy plus attached application; changes need an officer's endorsement\n• **Time limit on certain defenses** (incontestable): after **2 years**, misstatements (other than fraud) can't void coverage\n• **Grace period**: **7 days** weekly premium, **10 days** monthly, **31 days** all others\n• **Reinstatement**: if the insurer doesn't act within **45 days** of a reinstatement application with premium, it's reinstated. Accidents covered right away; sickness after **10 days**.\n• **Notice of claim**: within **20 days** of loss\n• **Claim forms**: insurer must send within **15 days** of notice\n• **Proof of loss**: within **90 days** of loss\n• **Time of payment of claims**: immediately (or as the law requires); disability paid at least monthly\n• **Payment of claims**: to the insured, or the beneficiary for death benefits\n• **Physical exam and autopsy**: insurer may require, at its own expense (autopsy where not forbidden by law)\n• **Legal actions**: no suit until **60 days** after proof of loss, and not after **3 years**\n• **Change of beneficiary**: insured can change unless irrevocable"],
            ["Optional provisions", "• **Change of occupation**: more hazardous job → benefits reduced to what the premium buys; less hazardous → premium refund\n• **Misstatement of age**: benefits adjusted\n• **Illegal occupation**: no benefits for loss resulting from committing a felony or illegal occupation\n• **Relation of earnings to insurance**: disability benefits can be cut if total coverage exceeds the insured's earnings\n• Others: other insurance with this insurer, intoxicants and narcotics, unpaid premium, cancellation"],
          ],
          q: [
            ["mc", "Under the uniform provisions, written notice of claim should be given within how many days of a loss?", ["10", "20", "31", "90"], 1, "Notice of claim is due within 20 days, or as soon as reasonably possible."],
            ["mc", "An insured pays health premiums monthly. The grace period is:", ["7 days", "31 days", "10 days", "60 days"], 2, "7 days for weekly, 10 for monthly, 31 for all other modes."],
            ["mc", "A lapsed health policy is reinstated. Sickness is covered only if it begins:", ["More than 10 days after reinstatement", "Immediately", "After 45 days", "After 90 days"], 0, "Accidents are covered at once; sickness after 10 days, to prevent buying coverage after getting sick."],
            ["mc", "An insured moves to a more hazardous job without telling the insurer and is then hurt. The insurer will:", ["Deny the claim", "Pay the full benefit", "Cancel the policy retroactively", "Pay what the premium would have bought at the riskier job"], 3, "The change of occupation provision reduces benefits to match the premium for the new occupation."],
            ["mc", "All of the following are mandatory uniform provisions EXCEPT:", ["Grace period", "Change of occupation", "Proof of loss", "Legal actions"], 1, "Change of occupation is an optional provision."],
            ["tf", "An insured may sue the insurer over a claim the day after filing proof of loss.", false, "The legal actions provision requires waiting 60 days after proof of loss, and suit must come within 3 years."],
            ["match", "Match the time limit", [["Notice of claim", "20 days"], ["Claim forms sent", "15 days"], ["Proof of loss", "90 days"], ["Reinstatement decision", "45 days"]]],
          ],
        },
        {
          t: "Cost sharing, riders & renewability",
          teach: [
            ["Cost-sharing and limits", "• **Deductible**: amount the insured pays first\n• **Coinsurance**: percentage split after the deductible\n• **Copayment**: flat fee per visit or prescription\n• **Eligible expenses**: what the policy covers\n• **Usual, reasonable and customary (URC)**: the most the plan pays for a service in that area\n• **Pre-authorization**: approval needed before certain care\n• **Probationary period**: time after issue before certain sicknesses are covered\n• **Preexisting conditions**: ACA-compliant major medical plans can't exclude them; some other policy types still limit them\n• **Maximum limits**: ACA plans can't put lifetime or annual dollar limits on essential health benefits; some other policies still have per-cause or lifetime limits"],
            ["Riders and renewability", "Riders:\n• **Impairment (exclusion) rider**: excludes a specific condition instead of declining the applicant\n• **Guaranteed insurability / future increase option**: buy more disability coverage later without evidence\n• **Waiver of premium**: waives premiums during a long disability\n\nRenewability, from best to worst for the insured:\n• **Noncancelable**: insurer can't cancel or raise premiums (usually to 65)\n• **Guaranteed renewable**: can't cancel; premiums can rise only for the **whole class**\n• **Conditionally renewable**: can be nonrenewed for stated reasons (like leaving employment)\n• **Optionally renewable**: insurer may decline at a renewal date\n• **Cancelable**: insurer can cancel anytime with notice"],
          ],
          q: [
            ["mc", "Which renewability provision prevents the insurer from cancelling the policy AND from raising the premium?", ["Guaranteed renewable", "Conditionally renewable", "Noncancelable", "Optionally renewable"], 2, "Noncancelable locks both coverage and premium; guaranteed renewable allows class-wide premium increases."],
            ["mc", "An applicant has a history of knee surgery. Instead of declining him, the insurer issues the policy with a rider excluding the knee. This is a(n):", ["Impairment rider", "Waiver of premium rider", "Future increase option", "Coordination of benefits"], 0, "An impairment (exclusion) rider removes coverage for one condition."],
            ["mc", "A guaranteed renewable policy's premium can be increased:", ["For one insured who files many claims", "Only after age 75", "Never", "Only for an entire class of insureds"], 3, "Rates can change only on a class basis, never singling out one insured."],
            ["mc", "A plan pays only up to the typical charge for a procedure in that area. This limit is called:", ["Copayment", "URC charges", "Coinsurance", "Elimination period"], 1, "Usual, reasonable and customary charges cap what the plan considers eligible."],
            ["mc", "Which of these is a rider rather than a cost-sharing feature?", ["Deductible", "Coinsurance", "Waiver of premium", "Copayment"], 2, "Waiver of premium is a rider that relieves the insured of premiums; the others are amounts the insured pays toward care."],
            ["tf", "A flat $30 fee each time an insured visits a doctor is a copayment.", true, "Copayments are flat dollar amounts per service."],
            ["fill", "A period after issue during which certain sicknesses aren't covered is a ___ period.", ["probationary", "grace", "free look", "benefit"], 0, "The probationary period guards against people buying coverage for an illness they already expect."],
          ],
        },
      ],
    },
    {
      t: "Medicare, Medicaid & Social Security",
      d: "Government health and disability programs",
      sec: "h3",
      co: false,
      lessons: [
        {
          t: "Social insurance programs",
          teach: [
            ["Medicare", "Federal health insurance for people **65+**, people on Social Security disability for 24 months, and people with end-stage renal disease.\n\n• **Part A (hospital)**: inpatient hospital, skilled nursing facility after a qualifying hospital stay (up to 100 days per benefit period, with daily coinsurance after day 20), hospice, some home health. Premium-free if you or a spouse worked 40 quarters.\n• **Part B (medical)**: doctors and outpatient care; monthly premium; generally pays **80%** after a deductible\n• **Part C (Medicare Advantage)**: private plans that replace A and B, often with Part D\n• **Part D**: prescription drugs through private plans\n\nMedicare does **not** cover long-term custodial care."],
            ["Medicaid", "A joint **federal-state** program for people with **low income and limited assets**. In Colorado it is called **Health First Colorado**. It is the main payer for long-term nursing home care for people who have spent down their assets."],
            ["Social Security disability", "Social Security Disability Insurance pays workers who can't do **any substantial gainful activity** because of a condition expected to last **12 months** or result in death. There is a **5-month waiting period**. The strict definition is why private disability income insurance is still needed."],
          ],
          q: [
            ["mc", "Which part of Medicare covers inpatient hospital care?", ["Part A", "Part B", "Part C", "Part D"], 0, "Part A is hospital insurance."],
            ["mc", "Medicare Part B generally pays what share of approved charges after the deductible?", ["50%", "20%", "100%", "80%"], 3, "Part B pays 80%; the beneficiary owes 20% coinsurance, which Medigap can cover."],
            ["mc", "Which program is the main payer for long-term custodial nursing home care for people with few assets?", ["Medicare Part A", "Medicaid", "Medigap", "Medicare Part D"], 1, "Medicaid, a needs-based program, pays for long-term custodial care after assets are spent down."],
            ["mc", "All of the following are true of Medicare Advantage (Part C) EXCEPT:", ["It is offered by private insurers", "It replaces Original Medicare Parts A and B", "It is a Medicaid program for low-income people", "It often includes drug coverage"], 2, "Part C is a private-plan alternative to Original Medicare, not a Medicaid program."],
            ["tf", "Social Security disability benefits begin after a 5-month waiting period.", true, "SSDI pays starting with the sixth full month of disability."],
            ["fill", "Medicaid is jointly funded by the federal government and the ___.", ["states", "insurers", "employers", "counties only"], 0, "Each state runs its own Medicaid program with federal matching funds."],
            ["match", "Match the Medicare part", [["Part A", "Hospital"], ["Part B", "Doctors and outpatient"], ["Part C", "Medicare Advantage"], ["Part D", "Prescription drugs"]]],
          ],
        },
      ],
    },
    {
      t: "Group health & other concepts",
      d: "Group plans, COBRA, taxes, COB and cost control",
      sec: "h4",
      co: false,
      lessons: [
        {
          t: "Group plans, taxes and coordination",
          teach: [
            ["Group health basics", "One **master contract** to the employer; employees get **certificates**. Group coverage is usually issued **without individual underwriting** because the group was formed for a reason other than buying insurance.\n\n**COBRA** (federal): employers with **20+ employees** must let departing workers and dependents keep group coverage. **18 months** for job loss or reduced hours; **29 months** if disabled; **36 months** for dependents after death, divorce or loss of dependent status. Premium can be up to **102%** of the group rate.\n\nOther ACA basics: dependents can stay on a parent's plan to **26**; no preexisting-condition exclusions; no lifetime or annual dollar limits on essential health benefits; marketplace **metal tiers** (bronze, silver, gold, platinum)."],
            ["Taxes on health coverage", "• **Employer-paid** group medical premiums: deductible to the employer, tax-free to the employee; benefits tax-free\n• **Individual medical** premiums: deductible only as itemized medical expenses above an income threshold (self-employed people can deduct health premiums)\n• **Disability income**: if the **employee** paid with after-tax money, benefits are **tax-free**. If the **employer** paid, benefits are **taxable**.\n• **Business overhead expense**: premiums deductible, benefits taxable"],
            ["Coordination and cost control", "• **Coordination of benefits**: when two group plans cover someone, the **primary** plan pays first and the secondary pays what's left, never more than 100% of the cost. For children, the **birthday rule**: the parent whose birthday comes first in the year has the primary plan.\n• **Nonduplication**: a policy won't pay benefits already paid by another\n• **Occupational vs. non-occupational**: work injuries belong to **workers compensation**; most group health plans cover **non-occupational** losses only\n• **Subrogation**: after paying a claim, the insurer can recover from the at-fault third party\n• **Cost containment**: preadmission certification, second surgical opinions, utilization review, case management, outpatient surgery"],
          ],
          q: [
            ["mc", "An employee paid her own disability premiums with after-tax dollars. Her monthly benefits are:", ["Tax-free", "Fully taxable", "Taxable above $50,000", "Taxed as capital gains"], 0, "Benefits from after-tax, employee-paid premiums are received tax-free."],
            ["mc", "Under COBRA, a worker who quits a job with an employer of 50 employees can usually continue group health for:", ["6 months", "Until age 65", "36 months", "18 months"], 3, "Termination of employment allows 18 months of COBRA continuation."],
            ["mc", "A child is covered under both parents' group plans. Mom's birthday is March 10, Dad's is July 2. Which plan is primary?", ["Dad's, because he is older", "Mom's, under the birthday rule", "Whichever plan is cheaper", "They split each claim 50/50"], 1, "The birthday rule makes the plan of the parent whose birthday falls earlier in the calendar year primary."],
            ["mc", "An insurer pays a claim for an insured hit by a drunk driver and then sues the driver to recover. This is:", ["Coordination of benefits", "Nonduplication", "Subrogation", "Utilization review"], 2, "Subrogation lets the insurer step into the insured's rights against the responsible party."],
            ["mc", "Which of these is a cost containment method?", ["Preadmission certification", "Waiving all deductibles", "Paying any provider's full billed charge", "Dropping network contracts"], 0, "Preadmission certification reviews a hospital stay before it happens. The other choices would raise costs."],
            ["tf", "Under COBRA, the former employee can be charged up to 102% of the group premium.", true, "The extra 2% covers administrative costs."],
          ],
        },
      ],
    },
    {
      t: "Field underwriting for health",
      d: "Applications, receipts, delivery and replacement",
      sec: "h5",
      co: false,
      lessons: [
        {
          t: "Taking a health application",
          teach: [
            ["The producer as field underwriter", "The producer is the insurer's first underwriter. Ask every question, record answers accurately, and have the applicant sign. Explain the **sources of insurability information** the insurer may use (MIB, medical records, consumer reports under the FCRA) and provide the **HIPAA privacy** notice.\n\nIf premium is collected, give a **receipt** (usually conditional) and submit the application and premium to the insurer promptly. A conditional receipt may require a medical exam before coverage applies."],
            ["Delivery and replacement", "At **delivery**, explain coverage, riders, exclusions and any **rating** or impairment rider. If no premium was paid with the application, collect it and get a statement of good health.\n\nWhen a new health policy **replaces** existing coverage, warn the applicant not to drop the old policy until the new one is in force, and that new waiting periods or limits may apply. States require a replacement notice (Colorado's is in the Colorado units)."],
          ],
          q: [
            ["mc", "A producer collects the first premium with a health application. The producer should:", ["Hold the application until the next sales meeting", "Wait for the policy to be issued before giving a receipt", "Deposit the premium in a personal account", "Give the applicant a receipt and submit both to the insurer promptly"], 3, "The receipt documents payment and any interim coverage; the money and application go promptly to the insurer."],
            ["mc", "At policy delivery, a producer finds an impairment rider was added. The producer should:", ["Remove the rider", "Explain the rider to the insured and get any required signature", "Deliver without mentioning it", "Return the policy and cancel the sale"], 1, "Explaining riders, exclusions and ratings at delivery is a core field underwriting duty."],
            ["mc", "A client replacing her health policy asks when to cancel the old one. The BEST advice is:", ["Cancel it today to save money", "Cancel it after the first claim on the new policy", "Keep it until the new policy is issued and in force", "Let it lapse during underwriting"], 2, "Dropping old coverage first risks a gap if the new application is declined or rated."],
            ["mc", "All of the following are duties of the producer when taking a health application EXCEPT:", ["Deciding whether the insurer will accept the risk", "Explaining sources of insurability information", "Recording answers accurately", "Getting the applicant's signature"], 0, "The insurer's underwriters make the final risk decision; the producer gathers accurate information."],
            ["tf", "A conditional receipt may make coverage depend on completing a required medical exam.", true, "Conditional coverage applies only if the applicant meets the insurer's conditions, which can include an exam."],
            ["fill", "When no premium is collected with an application, the producer should get a statement of ___ at delivery.", ["good health", "replacement", "suitability", "beneficiary change"], 0, "It confirms the insured's health hasn't changed since applying."],
          ],
        },
      ],
    },
    // ───────────────────────── COLORADO LAW ─────────────────────────
    {
      t: "Colorado: Commissioner & licensing",
      d: "Who regulates you, how you get and keep a license",
      sec: "co",
      co: true,
      lessons: [
        {
          t: "The Commissioner and your license",
          teach: [
            ["The Colorado Commissioner", "Insurance is regulated by the states. In Colorado, the **Commissioner of Insurance** heads the **Division of Insurance**, part of the Department of Regulatory Agencies (DORA). The **governor appoints** the Commissioner, with **Senate confirmation**.\n\nThe Commissioner enforces the insurance laws, adopts regulations, examines insurers, holds hearings, issues **cease-and-desist orders**, assesses penalties and can **suspend or revoke** licenses.\n\nWhen the Division sends you an inquiry, you must give a complete answer within **20 calendar days** unless it sets a different deadline (Reg. 1-1-8)."],
            ["Getting licensed", "Anyone who sells, solicits or negotiates insurance in Colorado needs a producer license for that line.\n\n1. Be at least **18**.\n2. Finish **50 hours** of approved pre-licensing training **per line** (Life; Accident & Health), each including **3 hours of ethics** (C.R.S. 10-2-201). Training is good for **1 year**.\n3. Pass the Pearson VUE exam for each line.\n4. Apply online through **Sircon** or **NIPR** within **1 year** of passing; answer background questions and upload documents for any Yes answer.\n\nExemptions: certain designations (for Life: CLU, ChFC, CFP, FLMI, LUTCF, CEBS, CIC) waive pre-licensing; a resident license held in another state within the last 90 days waives pre-licensing and the exam."],
            ["Keeping your license", "• **Continuation** every **2 years**, on the last day of your **birth month**. There is **no grace period**.\n• **CE**: **24 hours** every cycle (at least **18** in your lines, **3 ethics**, 3 of your choice), starting with your **second** cycle. Up to **12** extra hours can carry over if taken in the last **120 days** of a cycle.\n• **Long-term care**: before selling LTC, **16 hours** of LTC training (8 on the Colorado **LTC Partnership**, in a classroom); then **5 classroom hours** every cycle.\n• **Annuities**: a one-time **4-hour** best-interest training before selling (Reg. 4-1-11).\n• Report a change of **name, address or email** within **30 days**.\n• Report an **administrative action** in another state or by a Colorado agency within **30 days** of its final disposition, and a **criminal prosecution** within 30 days of the initial pretrial hearing.\n• If your license is **revoked**, you can't reapply for **2 years**."],
          ],
          q: [
            ["mc", "Who appoints Colorado's Commissioner of Insurance?", ["Voters in a statewide election", "The state legislature by majority vote", "The NAIC", "The governor, with Senate confirmation"], 3, "The governor appoints the Commissioner, and the Senate must confirm."],
            ["mc", "How many hours of pre-licensing education does Colorado require for the Life line of authority?", ["20", "50", "40", "None"], 1, "C.R.S. 10-2-201 requires at least 50 hours per line, including 3 hours of ethics."],
            ["mc", "A Colorado producer moves across Denver. She must notify the Division within:", ["10 days", "60 days", "30 days", "At her next continuation"], 2, "Name, address and email changes are due within 30 days."],
            ["mc", "How many CE hours must a Colorado resident Life and Health producer complete each 2-year continuation cycle (after the first cycle)?", ["24, including 3 ethics", "12, all ethics", "30, including 6 ethics", "18, with no ethics requirement"], 0, "24 hours: at least 18 in the producer's lines, 3 ethics and 3 of choice."],
            ["mc", "All of the following are true of Colorado license continuation EXCEPT:", ["It occurs every 2 years", "It is due on the last day of the producer's birth month", "CE is not required in the first cycle", "There is a 30-day grace period after the expiration date"], 3, "Colorado has no grace period for continuation; everything must be received by the expiration date."],
            ["mc", "A producer wants to start selling long-term care insurance. Before her first LTC sale she must complete:", ["Nothing extra beyond her license", "16 hours of LTC training, 8 of them on the LTC Partnership in a classroom", "A separate LTC license exam", "4 hours of annuity training"], 1, "Colorado has no separate LTC license but requires 16 hours of LTC training first, then 5 classroom hours each cycle."],
            ["tf", "A Colorado producer must respond to an inquiry from the Division of Insurance within 20 calendar days unless the Division sets a different deadline.", true, "Regulation 1-1-8 sets the 20-calendar-day default."],
            ["fill", "A Colorado producer whose license is revoked can't apply for a new license for ___ years.", ["2", "1", "5", "10"], 0, "C.R.S. 10-2-801 bars reapplication for 2 years after revocation or surrender to avoid discipline."],
          ],
        },
        {
          t: "Producer conduct & unfair practices",
          teach: [
            ["Money and controlled business", "• **Fiduciary duty**: premiums you collect are held **in trust**. Send them to the insurer by the contract due date (or within **45 days** if none). Return premiums owed to a client within **30 days**.\n• **No commingling**: don't mix premium money with your personal funds.\n• **Commissions**: only pay or share commissions with properly licensed persons.\n• **Controlled business**: a license can't be used mainly to insure yourself, your spouse, your employer or your own business. It's presumed if, in any 12 months, controlled-business premiums **exceed** all your other premiums."],
            ["Unfair trade practices (C.R.S. 10-3-1104)", "• **Misrepresentation**: misstating policy terms, benefits or dividends, or misrepresenting to induce a lapse or replacement (that last one is **twisting**)\n• **Defamation**: false or maliciously critical statements about an insurer's or person's finances\n• **Boycott, coercion and intimidation**\n• **Unfair discrimination**: treating people of the same class and risk differently; classifying solely by sex, marital status or blindness unless justified by actuarial data\n• **Rebating**: giving any part of the premium or commission, or anything of value not stated in the policy, to induce a sale. Prohibited unless the law expressly allows it.\n• **Unfair claims practices**: such as misrepresenting coverage or not paying claims promptly"],
            ["Penalties and fraud", "When the Commissioner finds an unfair practice, a **cease-and-desist order** is required. The Commissioner may also impose a penalty of up to **$3,000 per violation** (up to $30,000 total). For an insurer that knew or should have known, up to **$30,000 per violation** (up to $750,000 a year). Licenses can be suspended or revoked.\n\n**Colorado fraud statute (10-1-128)**: a **fraudulent insurance act** is knowingly presenting materially false information, or concealing material information, on an application or claim with intent to defraud. Applications and claim forms must carry a **fraud warning**. People who report suspected fraud in good faith are **immune** from lawsuits."],
          ],
          q: [
            ["mc", "A producer tells a client he'll pay her first month's premium out of his commission if she buys today. This is:", ["Twisting", "Controlled business", "Rebating", "Defamation"], 2, "Offering value not stated in the policy to induce a sale is rebating, which Colorado prohibits."],
            ["mc", "A producer misrepresents a client's existing policy to convince her to drop it and buy a new one. This is:", ["Twisting", "Rebating", "Churning by the insurer", "Coercion"], 0, "Twisting is misrepresentation used to induce a lapse or replacement."],
            ["mc", "A producer tells prospects a competing insurer is about to go bankrupt, knowing it isn't true. This is:", ["Controlled business", "Rebating", "Unfair discrimination", "Defamation"], 3, "False, injurious statements about another's financial condition are defamation."],
            ["mc", "A Colorado producer collects a premium and the contract sets no due date. She must remit it to the insurer within:", ["15 days", "45 days", "30 days", "90 days"], 1, "C.R.S. 10-2-704 requires remittance by the contract due date, or within 45 days of receipt if there isn't one."],
            ["mc", "A license is presumed to be used for controlled business when:", ["The producer insures any relative", "The producer writes more than 25 policies a year", "Controlled-business premiums exceed all other premiums in a 12-month period", "The producer works for an insurer"], 2, "Colorado's test is whether controlled-business premiums exceed all other premiums over 12 months."],
            ["mc", "All of the following are unfair trade practices in Colorado EXCEPT:", ["Giving a factual, complete written comparison of two policies", "Twisting", "Rebating", "Defamation of an insurer"], 0, "A fair, factual policy comparison that lets the client make an informed decision isn't misrepresentation."],
            ["tf", "When the Colorado Commissioner finds an unfair trade practice, a cease-and-desist order must be issued, and fines and license action may be added.", true, "C.R.S. 10-3-1108 requires a cease-and-desist order and permits monetary penalties and suspension or revocation."],
            ["tf", "A producer may deposit client premiums into her personal checking account as long as she remits them on time.", false, "Premiums are held in trust and may not be commingled with personal funds."],
          ],
        },
      ],
    },
    {
      t: "Colorado: Life & annuity law",
      d: "Replacement, best interest and Colorado life policy rules",
      sec: "lco",
      co: true,
      lessons: [
        {
          t: "Replacement & annuity best interest",
          teach: [
            ["Replacement (Reg. 4-1-4)", "A **replacement** is a new life policy or annuity bought when an existing one will be lapsed, surrendered, converted, reduced or borrowed against.\n\nProducer duties:\n• Get a **statement signed by the applicant and producer** about whether existing coverage will be replaced\n• If so, present and **read the replacement notice** no later than **when the application is taken**, list the policies being replaced, and have it signed\n• **Leave copies** of all sales material with the applicant and send copies to the insurer\n\nReplacing insurer duties:\n• Notify the existing insurer within **5 business days**\n• Give the owner a **30-day** right to return the new policy for a full refund\n• Keep replacement records for **5 years** or until the next exam, whichever is later"],
            ["Annuity best interest (Reg. 4-1-11)", "When recommending an annuity, a producer must act in the consumer's **best interest** and not put the producer's or insurer's financial interest ahead of the consumer's. Four obligations:\n• **Care**: know the consumer's financial situation, insurance needs and objectives; have a reasonable basis for the recommendation; explain it\n• **Disclosure**: before the sale, disclose your role, which insurers you represent and how you're paid\n• **Conflict of interest**: identify and avoid, or reasonably manage and disclose, material conflicts\n• **Documentation**: write down the recommendation and its basis\n\nThis standard does **not** make the producer a fiduciary. Records are kept **5 years**. Before selling annuities, complete a one-time **4-hour** annuity training course."],
          ],
          q: [
            ["mc", "Under Colorado's replacement regulation, when must the producer present the replacement notice?", ["Within 30 days after the policy is issued", "Only if the client asks", "At policy delivery", "No later than when the application is taken"], 3, "The notice must be presented and read no later than when the application is taken."],
            ["mc", "A Colorado client buys a new annuity to replace an old one. How long does she have to return the new contract for a full refund?", ["10 days", "30 days", "15 days", "60 days"], 1, "Reg. 4-1-4 requires the replacing insurer to give a 30-day right to return."],
            ["mc", "The replacing insurer must notify the existing insurer of a proposed replacement within:", ["45 days", "30 days", "5 business days", "90 days"], 2, "Notice goes to the existing insurer within 5 business days."],
            ["mc", "All of the following are obligations under Colorado's annuity best-interest rule EXCEPT:", ["Acting as a fiduciary", "Disclosure", "Care", "Documentation"], 0, "The four obligations are care, disclosure, conflict of interest and documentation. The rule says it creates no fiduciary duty."],
            ["mc", "A newly licensed Colorado life producer wants to sell a fixed indexed annuity. Before the sale he must:", ["Get the Commissioner's written approval", "Pass the Series 6", "Wait one year", "Take a 4-hour annuity training course"], 3, "Reg. 4-1-11 requires a one-time 4-credit-hour annuity training course before selling annuities."],
            ["tf", "Under Colorado's annuity rule, records of recommendations must be kept for 5 years after the transaction is completed.", true, "Reg. 4-1-11 sets 5-year record retention."],
          ],
        },
        {
          t: "Colorado life policy rules",
          teach: [
            ["Free look, suicide, lapse notice", "• **Free look**: Colorado life policies give the owner **15 days** from delivery to return the policy for a premium refund (C.R.S. 10-7-302). Replacements get **30 days**.\n• **Suicide**: after the **first policy year**, suicide can't be used to deny a life claim, sane or insane (C.R.S. 10-7-109). In practice the exclusion lasts at most 1 year.\n• **Lapse notice**: before a policy lapses for nonpayment, the insurer must mail (or email, with consent) a notice to the owner at least **25 days** before the lapse takes effect, giving the reason. Policies paid monthly or more often are excluded."],
            ["Proceeds, group life, insurable interest", "• **Interest on proceeds**: death benefits earn interest from the **date of death**. If the insurer hasn't paid within **30 days** after receiving a complete claim, interest rises to **2 points above the federal discount rate**.\n• **Group life conversion**: a departing employee has **31 days** to convert to an individual policy (any form except term) without evidence of insurability; death within those 31 days is paid under the group policy.\n• **Insurable interest and consent**: a policy on another adult's life needs the insured's **written consent**, except noncontributory group life. A spouse may consent for a spouse, and a parent for a minor child. Employers, creditors and charities need prior written consent to insure someone."],
          ],
          q: [
            ["mc", "How long is the free-look period for a newly issued individual life policy in Colorado (not a replacement)?", ["10 days", "15 days", "20 days", "30 days"], 1, "C.R.S. 10-7-302 gives 15 days from delivery."],
            ["mc", "An insured dies by suicide 14 months after a Colorado life policy was issued. The insurer:", ["Pays half", "Refunds premiums only", "Pays the full death benefit", "Owes nothing"], 2, "After the first policy year, suicide is not a defense in Colorado."],
            ["mc", "A Colorado insurer must send a lapse notice at least how many days before an annual-premium policy lapses?", ["25", "10", "31", "60"], 0, "C.R.S. 10-7-105.5 requires notice at least 25 days before the lapse takes effect."],
            ["mc", "A company wants to buy life insurance on its CFO. Under Colorado law it needs:", ["Nothing, a business always has insurable interest", "Board approval only", "The Commissioner's approval", "The CFO's prior written consent"], 3, "Business entities have insurable interest in key people only with their prior written consent."],
            ["mc", "Colorado death benefit interest begins accruing from:", ["The date the claim is approved", "The date of death", "30 days after proof of loss", "The policy anniversary"], 1, "C.R.S. 10-7-112 runs interest from the date of death."],
            ["tf", "In Colorado, a departing employee who converts group life coverage may choose an individual term policy.", false, "The converted policy may be any form the insurer customarily issues except term insurance."],
          ],
        },
      ],
    },
    {
      t: "Colorado: Health insurance law",
      d: "Colorado mandates, continuation, small group and specialty products",
      sec: "hco",
      co: true,
      lessons: [
        {
          t: "Mandates, grace and continuation",
          teach: [
            ["Required coverage", "• **Newborns**: covered from **birth**, including congenital defects. If an extra premium is needed, notify and pay within **31 days** of birth to keep coverage.\n• **Maternity**: normal pregnancy covered like any other condition; minimum stays of **48 hours** after vaginal delivery and **96 hours** after a C-section\n• **Complications of pregnancy**: covered like any other sickness\n• **Adopted children**: same coverage as natural children from placement\n• **Mental health and substance use**: coverage no less extensive than for physical illness (parity)\n• **Diabetes**: equipment, supplies and self-management training\n• **Screenings**: annual prostate screening for men over 50; breast cancer screening\n• **Home health and hospice**: must be offered on expense-incurred medical policies"],
            ["Grace period and continuation", "• **Grace period** (C.R.S. 10-16-140, individual and small group plans): **31 days**; **3 months** for people receiving a federal premium subsidy\n• **State continuation** (C.R.S. 10-16-108): an employee covered for at least **6 months** can continue group health for up to **18 months**. Elect in writing within **30 days** of termination (60 days if the employer failed to give notice). This helps employees of small employers not subject to federal COBRA."],
            ["The Colorado Option", "Since 2023, carriers in the **individual and small group** markets must offer a standardized **Colorado Option** plan at the **bronze, silver and gold** levels wherever they offer other plans (HB21-1232), with premium-reduction targets."],
          ],
          q: [
            ["mc", "A Colorado health plan requires an added premium for a newborn. To keep the baby's coverage, the parent must notify the insurer and pay within:", ["10 days of birth", "60 days of birth", "31 days of birth", "The next open enrollment"], 2, "Notice and premium are due within 31 days; the baby is covered from birth in the meantime."],
            ["mc", "Under Colorado's state continuation law, an eligible employee can continue group health coverage for up to:", ["18 months", "12 months", "6 months", "36 months"], 0, "C.R.S. 10-16-108 allows up to 18 months."],
            ["mc", "To qualify for Colorado state continuation, the employee must have been covered under the group plan for at least:", ["30 days", "3 months", "1 year", "6 months"], 3, "Six months of continuous coverage before termination is required."],
            ["mc", "A Colorado marketplace enrollee who gets a federal premium subsidy misses a payment. Her grace period is:", ["10 days", "3 months", "31 days", "6 months"], 1, "Subsidized enrollees get a 3-month grace period; others get 31 days."],
            ["mc", "All of the following are required Colorado health coverages EXCEPT:", ["Newborn coverage from birth", "Complications of pregnancy", "Cosmetic surgery on request", "Diabetes supplies and training"], 2, "Elective cosmetic surgery isn't mandated. The others are Colorado mandates."],
            ["tf", "Colorado requires a minimum hospital stay of 48 hours after a normal vaginal delivery and 96 hours after a cesarean.", true, "C.R.S. 10-16-104 sets these minimums, unless the provider and mother agree to an earlier discharge."],
            ["tf", "The Colorado Option is a standardized plan offered in the large group market only.", false, "It applies to the individual and small group markets, at the bronze, silver and gold levels."],
          ],
        },
        {
          t: "Small group, disclosure & safety nets",
          teach: [
            ["Small group and sales rules", "• A **small employer** in Colorado has **1 to 100** eligible employees (C.R.S. 10-16-102).\n• An **eligible employee** is a full-time employee in a genuine employer-employee relationship.\n• Small group plans are **guaranteed issue**: carriers must accept any small employer during open and special enrollment.\n• **Commission disclosure** (C.R.S. 10-16-133): when selling health coverage, tell the buyer at the **start of the sale** that you'll be paid a commission by the carrier, and provide the standard compensation schedule. You may charge a fee for advice on an individual plan only if you take no commission on it and disclose the fee in writing. You can't charge a fee to help someone enroll in **Medicaid** or the Children's Basic Health Plan (CHP+)."],
            ["Specialty products and the guaranty association", "• **Medicare supplement** and **long-term care** policies follow Colorado's versions of the NAIC models, including outlines of coverage and **30-day free looks**. Colorado runs a **Long-Term Care Partnership** program, which is why LTC producers need partnership training.\n• **Colorado Life & Health Insurance Protection Association** steps in if a member insurer fails. Limits per person: **$300,000** life death benefit; **$100,000** life cash value; **$250,000** annuity values; **$500,000** hospital/medical/surgical; **$300,000** disability; **$300,000** LTC; generally **$300,000** overall (higher for hospital/medical)."],
          ],
          q: [
            ["mc", "Under Colorado law, a small employer has how many eligible employees?", ["1 to 100", "2 to 50", "1 to 50", "20 or more"], 0, "Colorado defines a small employer as averaging 1 to 100 eligible employees."],
            ["mc", "When must a Colorado producer disclose that she'll receive a commission on a health plan sale?", ["Only if the client asks", "At renewal", "After the policy is issued", "At the start of the sale"], 3, "C.R.S. 10-16-133 requires disclosure at the beginning of the sale."],
            ["mc", "Which fee is a Colorado health producer prohibited from charging?", ["A written, disclosed fee for advice on an individual plan when the producer takes no commission on it", "A fee for helping a client enroll in Medicaid", "A commission paid by the carrier and disclosed at the start of the sale", "A fee charged by an unrelated tax preparer"], 1, "Commissioner rules bar producer fees for helping someone enroll in Medicaid or the Children's Basic Health Plan."],
            ["mc", "The Colorado Life & Health Insurance Protection Association covers life insurance death benefits up to:", ["$100,000", "$250,000", "$300,000", "$500,000"], 2, "The death benefit limit is $300,000 per life; cash values are limited to $100,000."],
            ["mc", "What is the Colorado guaranty association's limit for annuity values?", ["$250,000", "$100,000", "$300,000", "$500,000"], 0, "Annuity cash and withdrawal values are protected up to $250,000."],
            ["tf", "Colorado small group health plans are guaranteed issue during open and special enrollment periods.", true, "Small employer carriers must accept any small employer that applies during those periods."],
            ["fill", "Colorado's long-term care insurance program that protects assets from Medicaid spend-down is the LTC ___.", ["Partnership", "Option", "Exchange", "Guaranty Fund"], 0, "Partnership policies protect assets dollar for dollar if Medicaid is later needed; producers need 8 classroom hours on it."],
          ],
        },
      ],
    },
  ],
};
