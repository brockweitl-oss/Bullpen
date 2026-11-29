// SIE — Securities Industry Essentials (v2)
// Built against the FINRA SIE Content Outline (finra.org, PDF dated 2025-10).
// Currency audit: November 29, 2026 (FINRA, SEC, MSRB, IRS and SSA sources listed in sources).
// Question shapes:
//  ["mc", prompt, [options], correctIndex, why]
//  ["tf", statement, true|false, why]
//  ["fill", "sentence with ___", [options], correctIndex, why]
//  ["match", prompt, [[term, meaning], ...]]
export default {
  id: "sie",
  name: "SIE",
  long: "Securities Industry Essentials",
  color: "sie",
  exam: {
    questions: "75 scored + 5 unscored",
    time: "1 hr 45 min",
    pass: "70%",
    passNum: 70,
    scored: 75,
    minutes: 105,
    vendor: "FINRA, at a Prometric test center or online",
    note: "The entry-level FINRA exam on basic industry knowledge. Anyone 18 or older can take it without a firm sponsor, a pass stays valid for four years, and you still need a representative exam like the Series 7 (plus a sponsoring firm) to register. The fee is $100. Starting January 19, 2027, the wait after a failed attempt drops to 15 days (60 days after a third or later failure within two years).",
  },
  outline: [
    { id: "k1", name: "Knowledge of Capital Markets", weight: 16, items: 12 },
    { id: "k2", name: "Understanding Products and Their Risks", weight: 44, items: 33 },
    { id: "k3", name: "Understanding Trading, Customer Accounts and Prohibited Activities", weight: 31, items: 23 },
    { id: "k4", name: "Overview of the Regulatory Framework", weight: 9, items: 7 },
  ],
  sources: [
    { title: "FINRA: Securities Industry Essentials (SIE) Exam", url: "https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam" },
    { title: "FINRA SIE Content Outline (PDF)", url: "https://www.finra.org/sites/default/files/2025-10/SIE_Content_Outline.pdf" },
    { title: "FINRA: free official SIE Practice Test (75 questions, untimed)", url: "https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam/practice-test" },
    { title: "FINRA Regulatory Notice 26-05: gift limit raised to $300 (effective March 30, 2026)", url: "https://www.finra.org/rules-guidance/notices/26-05" },
    { title: "SSA: ABLE accounts, 2026 edition (onset age 46)", url: "https://www.ssa.gov/ssi/spotlights/spot-able.html" },
    { title: "FINRA SIE Content Outline structure: 75 scored + 5 unscored items, 1 hr 45 min", url: "https://www.finra.org/sites/default/files/2025-10/SIE_Content_Outline.pdf" },
    { title: "FINRA Regulatory Notice 26-18: shorter exam retake waits (15 and 60 days) from January 19, 2027", url: "https://www.finra.org/rules-guidance/notices/26-18" },
    { title: "MSRB Notice 2026-04: Rule G-20 gift limit raised to $300 (June 1, 2026 for FINRA-member dealers)", url: "https://www.msrb.org/sites/default/files/2026-05/MSRB%20Notice%202026-04.pdf" },
    { title: "FINRA Regulatory Notice 26-20: Rule 3290 replaces Rules 3270 and 3280, effective October 25, 2027", url: "https://www.finra.org/rules-guidance/notices/26-20" },
    { title: "FINRA: SEC approves outside activities Rule 3290 (September 15, 2026)", url: "https://www.finra.org/compliance-tools/weekly-archive/09162026" },
    { title: "FINRA Regulatory Notice 26-24: Rule 2210 projections and targeted returns, effective February 1, 2027", url: "https://www.finra.org/rules-guidance/notices/26-24" },
    { title: "FINRA Regulatory Notice 26-10: intraday margin standards replace day trading margin rules (June 4, 2026)", url: "https://www.finra.org/rules-guidance/notices/26-10" },
    { title: "FINRA Regulatory Notice 26-11: intraday margin interpretations and investor education", url: "https://www.finra.org/rules-guidance/notices/26-11" },
    { title: "FINRA Regulatory Notice 26-13: Rule 3210 exemption for Trump accounts (June 17, 2026)", url: "https://www.finra.org/rules-guidance/notices/26-13" },
    { title: "SEC fact sheet: Regulation S-P amendments (30-day customer notice, incident response program)", url: "https://www.sec.gov/files/34-100155-fact-sheet.pdf" },
    { title: "SEC Regulation S-P small entity compliance guide (72-hour service provider notice; compliance dates Dec 3, 2025 and June 3, 2026)", url: "https://www.sec.gov/files/rules/final/2024/regulation-s-p-small-entity-compliance-guide.pdf" },
    { title: "SEC Release 34-105656: tick size and access fee compliance moved to first business day of November 2027", url: "https://www.sec.gov/files/rules/exorders/2026/34-105656.pdf" },
    { title: "SEC: Treasury clearing implementation (Dec 31, 2026 cash; June 30, 2027 repo)", url: "https://www.sec.gov/securities-topics/treasury-clearing-implementation" },
    { title: "IRS IR-2026-136: 2027 401(k) and IRA limits (2026 figures for comparison)", url: "https://www.irs.gov/node/167581" },
    { title: "IRS Rev. Proc. 2025-32: 2026 ABLE limit $20,000, gift exclusion $19,000", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { title: "IRS Rev. Proc. 2026-35: 2027 ABLE limit $20,000, gift exclusion $20,000", url: "https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" },
    { title: "IRS Publication 970: 529 qualified K-12 and postsecondary credentialing expenses", url: "https://www.irs.gov/pub/irs-pdf/p970.pdf" },
    { title: "Public Law 119-21, sec. 70413: 529 K-12 limit raised to $20,000 for years after 2025", url: "https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm" },
    { title: "IRS: Treasury and IRS guidance on Trump accounts", url: "https://www.irs.gov/node/152951" },
  ],
  units: [
    // ───────────────────────── Section 1: Capital markets (16%) ─────────────────────────
    {
      t: "Capital markets",
      d: "Regulators, market players, offerings and the economy",
      sec: "k1",
      co: false,
      lessons: [
        {
          t: "Regulators & market players",
          teach: [
            ["The SEC and the SROs", "The **SEC** (Securities and Exchange Commission) is the federal regulator, created by the **Securities Exchange Act of 1934**. Its mission: protect investors, keep markets fair and orderly, and help companies raise capital.\n\n**SROs** (self-regulatory organizations) write and enforce rules for their members under SEC oversight:\n\n• **FINRA**: broker-dealers and their reps; runs your exams\n• **MSRB**: writes municipal securities rules but does **not** enforce them (FINRA and bank regulators do)\n• **Cboe**: an options exchange with its own rules"],
            ["Other agencies", "• **Treasury / IRS**: the Treasury issues government debt; the IRS collects taxes\n• **State regulators**: enforce state 'blue-sky' laws. **NASAA** is their association; it writes model rules but isn't a regulator itself\n• **Federal Reserve**: runs monetary policy and sets margin credit rules (Regulation T)\n• **SIPC**: protects customers when a broker-dealer **fails**: up to **$500,000 per customer, of which no more than $250,000 may be cash**. It never covers market losses.\n• **FDIC**: insures **bank deposits** (generally $250,000 per depositor, per bank, per ownership category). It does **not** cover stocks, bonds or mutual funds."],
            ["Who does what", "• **Investors**: retail (individuals), institutional (pension funds, insurers), and **accredited** (wealthy or professional enough to buy private offerings)\n• **Broker-dealers**: an **introducing** firm handles customers but sends trades to a **clearing** firm that holds the money and securities. A **prime broker** serves big clients like hedge funds.\n• **Investment advisers** give advice for a fee; **municipal advisors** advise cities and states on bond deals\n• **Market makers** post two-sided quotes (bid and ask) and trade from inventory\n• **Transfer agents** keep the list of owners; **custodians** hold assets\n• **DTCC** handles clearing and settlement; the **OCC** issues and guarantees listed options"],
          ],
          q: [
            ["mc", "Which organization writes rules for municipal securities but cannot enforce them?", ["FINRA", "The SEC", "The MSRB", "NASAA"], 2, "The MSRB is rule-writing only. FINRA and bank regulators enforce its rules."],
            ["mc", "A broker-dealer fails owing a customer $380,000 in securities and $290,000 in cash. What is the most SIPC will cover?", ["$500,000", "$670,000", "$630,000", "$250,000"], 0, "SIPC covers up to $500,000 total per customer, with cash capped at $250,000. $380,000 securities + $250,000 cash = $630,000, but the $500,000 overall cap applies."],
            ["tf", "FDIC insurance protects a customer's mutual fund shares bought through a bank.", false, "FDIC covers deposits like checking, savings and CDs. Securities are never FDIC insured, even when sold at a bank."],
            ["mc", "A small firm takes customer orders but sends them to another firm that holds the customers' cash and securities and settles the trades. The small firm is a(n):", ["Prime broker", "Introducing broker", "Clearing firm", "Transfer agent"], 1, "Introducing brokers handle the customer relationship; the clearing firm carries the accounts and settles trades."],
            ["mc", "Which are self-regulatory organizations (SROs)?\nI. FINRA\nII. MSRB\nIII. SEC\nIV. Cboe", ["I and III", "II and III", "I, II, III and IV", "I, II and IV"], 3, "FINRA, the MSRB and exchanges like Cboe are SROs. The SEC is the federal government regulator that oversees them."],
            ["match", "Match the participant to its job", [["Transfer agent", "Keeps the record of who owns the shares"], ["Market maker", "Posts bids and asks, trades from inventory"], ["Municipal advisor", "Advises a city on its bond issue"], ["Custodian", "Holds assets for safekeeping"]]],
            ["tf", "NASAA is the association of state securities regulators and can itself fine broker-dealers.", false, "NASAA writes model rules and coordinates states. Enforcement belongs to each state's securities regulator."],
          ],
        },
        {
          t: "Markets & offerings",
          teach: [
            ["Four markets", "• **Primary market**: issuers sell **new** securities to raise money (an **IPO** is a company's first public sale; a **follow-on** is a later sale of new shares)\n• **Secondary market**: investors trade with each other, on an exchange or **over the counter (OTC)** through dealer networks\n• **Third market**: exchange-listed stocks traded OTC\n• **Fourth market**: institutions trading directly with each other, usually through electronic networks, without a broker-dealer in the middle"],
            ["Underwriting", "An **investment banker** (underwriter) helps the issuer sell securities. Big deals use a **syndicate** of underwriters.\n\n• **Firm commitment**: the underwriter **buys the whole issue** and resells it, so it bears the risk of unsold shares\n• **Best efforts**: the underwriter acts as agent and returns what it can't sell\n\nThe underwriter's profit is the **spread**: public offering price minus what it pays the issuer."],
            ["Registration under the 1933 Act", "Public offerings register with the SEC. After filing there's a **cooling-off period** (at least 20 days): no sales, but the firm may take **indications of interest** and hand out a **preliminary prospectus** ('red herring'). Buyers get the **final prospectus**.\n\nThe SEC **does not approve** any offering; it only checks disclosure.\n\n**Shelf registration** lets an issuer register once and sell in pieces over up to three years. States have their own **blue-sky** registration.\n\nMunicipal bonds use an **official statement** instead of a prospectus, and 529 plans use a **program disclosure document**."],
            ["Private offerings", "**Regulation D** lets companies sell without SEC registration in a private placement. Under Rule 506(b) the issuer may sell to unlimited **accredited investors** plus up to **35** non-accredited but sophisticated buyers.\n\nAn individual is **accredited** with income over **$200,000** ($300,000 with a spouse) in each of the last two years, or net worth over **$1 million not counting the primary home**, or by holding a Series 7, 65 or 82.\n\n**Rule 144A** allows private resales to big institutions (qualified institutional buyers). **Rule 147** covers intrastate offerings sold only to residents of one state."],
          ],
          q: [
            ["mc", "A pension fund buys 500,000 shares of a listed stock directly from an insurance company over an electronic network, with no broker-dealer involved. This trade took place in the:", ["Primary market", "Third market", "Fourth market", "Secondary exchange floor"], 2, "Institution-to-institution trading without a broker-dealer is the fourth market."],
            ["mc", "In which underwriting does the investment bank bear the risk of unsold shares?", ["Best efforts", "Firm commitment", "All-or-none best efforts", "Shelf takedown"], 1, "In a firm commitment the underwriter buys the whole issue, so any shares it can't resell are its problem."],
            ["tf", "During the cooling-off period, a rep may accept a customer's check for shares of the new issue.", false, "No sales during cooling-off. Reps can only take non-binding indications of interest and deliver the red herring."],
            ["fill", "A newly issued municipal bond is described to buyers in an ___ rather than a prospectus.", ["official statement", "offering memorandum", "Form CRS", "annual report"], 0, "Munis are exempt from 1933 Act registration; the disclosure document is the official statement."],
            ["mc", "Which would let an individual qualify as an accredited investor?\nI. Income over $200,000 in each of the last two years, expecting the same this year\nII. Net worth over $1 million counting the value of her home\nIII. Holding a Series 65 license in good standing\nIV. Net worth over $1 million not counting her primary residence", ["I and II", "I, III and IV", "III and IV", "I, II, III and IV"], 1, "Income, net worth excluding the primary home, or a Series 7, 65 or 82 qualify. The home can't be counted in net worth, so II fails."],
            ["tf", "When the SEC lets a registration statement become effective, it has approved the investment's merits.", false, "The SEC reviews disclosure only. Claiming SEC approval is an unlawful representation under the 1933 Act."],
            ["match", "Match the offering term", [["Shelf registration", "Register once, sell in pieces later"], ["Red herring", "Preliminary prospectus"], ["Rule 144A", "Private resales to big institutions"], ["Blue-sky laws", "State securities registration"]]],
            ["mc", "An underwriter buys an issue from the company at $19.25 per share and sells it to the public at $20.00. The $0.75 is the:", ["Spread", "Markup", "Concession to the issuer", "Commission"], 0, "Public offering price minus the price paid to the issuer is the underwriting spread."],
          ],
        },
        {
          t: "The economy & the Fed",
          teach: [
            ["The business cycle", "The economy moves **expansion → peak → contraction → trough**, then expands again. **GDP** (gross domestic product) is the value of everything produced inside the country; **GNP** counts what a country's residents produce anywhere.\n\nA **recession** is a significant decline in activity, often described as two straight quarters of falling GDP.\n\n**Cyclical** stocks (autos, homebuilders) swing with the cycle; **defensive** stocks (utilities, food, health care) hold up in downturns; **growth** stocks reinvest profits to grow fast."],
            ["Indicators", "• **Leading** (move before the economy): building permits, new orders, stock prices, jobless claims\n• **Coincident** (move with it): GDP, industrial production, personal income\n• **Lagging** (move after): duration of unemployment, the prime rate, consumer debt levels\n\n**Inflation** is a general rise in prices, usually measured by the **CPI**."],
            ["Monetary vs. fiscal policy", "**Fiscal policy** = taxes and government spending, set by **Congress and the President**. Keynesian economists favor using it to steady the economy.\n\n**Monetary policy** = the money supply and interest rates, run by the **Federal Reserve**. Monetarists focus on it.\n\nFed tools:\n• **Open market operations** (the most used): **buying** Treasuries adds money and **lowers** rates; selling does the opposite\n• **Discount rate**: what the Fed charges banks to borrow from it\n• **Reserve requirements** (set at 0% since 2020)\n\nThe **federal funds rate** is what banks charge each other for overnight loans. The **prime rate** is what banks charge their best corporate borrowers."],
            ["International factors", "The **balance of payments** tracks money flowing in and out of the U.S. A deficit means more money flows out than in.\n\nWhen the **U.S. dollar weakens**, U.S. exports get cheaper abroad (good for exporters) and imports cost more. A **stronger dollar** helps importers and Americans traveling abroad.\n\nFinancial statements: the **balance sheet** is a snapshot of assets, liabilities and equity on one date; the **income statement** shows revenue, expenses and profit over a period."],
          ],
          q: [
            ["mc", "To fight rising inflation, the Fed would most likely:", ["Buy Treasuries in the open market", "Sell Treasuries in the open market", "Cut the discount rate", "Lower income tax rates"], 1, "Selling securities drains money from banks and pushes rates up, which cools spending. Tax changes are fiscal policy, not the Fed's."],
            ["mc", "All of the following are leading economic indicators EXCEPT:", ["Building permits", "New orders for durable goods", "Average duration of unemployment", "Stock prices"], 2, "Unemployment duration changes after the economy has turned, so it lags. The others move ahead of the economy."],
            ["tf", "The federal funds rate is the rate banks charge each other on overnight loans of reserves.", true, "The discount rate is the Fed's lending rate to banks; fed funds is bank-to-bank."],
            ["mc", "The U.S. dollar falls sharply against the euro. Who benefits MOST?", ["A U.S. importer of German cars", "An American tourist in Paris", "A U.S. company that exports machinery to Europe", "A U.S. investor holding only U.S. Treasuries"], 2, "A weak dollar makes U.S. goods cheaper for foreign buyers, which helps exporters."],
            ["match", "Match the economic term", [["Fiscal policy", "Congress and the President"], ["Monetary policy", "The Federal Reserve"], ["Balance sheet", "Assets and liabilities on one date"], ["Income statement", "Revenue and profit over a period"]]],
            ["mc", "Which sector is usually considered defensive?", ["Electric utilities", "Automakers", "Luxury travel", "Homebuilders"], 0, "People keep paying for electricity in a recession, so utility earnings hold up."],
            ["fill", "An economist who believes the money supply is the main driver of the economy is a ___.", ["monetarist", "Keynesian", "supply-sider", "mercantilist"], 0, "Monetarists focus on money supply; Keynesians emphasize government spending and taxes."],
          ],
        },
        {
          t: "More offering rules",
          teach: [
            ["Other prospectus tools", "• **Summary prospectus (Rule 431)**: a shorter document that summarizes the full prospectus; investors can still get the full one\n• **Free writing prospectus (FWP, Rules 164 and 433)**: once a registration statement is filed, the issuer and underwriters may use other written offers (a term sheet, a slide deck, an email) if they carry a legend telling investors where to find the prospectus. Many must be filed with the SEC.\n• **Rule 145**: when shareholders vote on a merger, consolidation, reclassification or transfer of assets for stock, the new securities are treated as **offered and sold**, so they generally must be registered (usually on Form S-4)"],
            ["Conduct during a distribution", "• **Regulation M** stops underwriters, issuers and their affiliates from bidding for or buying the offered security during the **restricted period**, so they can't push the price up. **Stabilization** (a bid to keep the price from falling) is allowed at or **below** the offering price, with disclosure.\n• **FINRA Rule 2269**: a firm recommending a security must disclose in writing if it is **participating in the distribution** of that security\n• **FINRA Rule 5250**: a market maker may not take **payments from an issuer** for quoting or making a market in its stock\n• **FINRA Rule 2266**: firms give customers **SIPC** contact information when an account opens and **annually**"],
          ],
          q: [
            ["mc", "Shareholders of two public companies vote on a merger in which holders of one company will receive new shares of the other. Under SEC Rule 145, those new shares:", ["Are exempt because no one pays cash", "Are treated as offered and sold, so they generally must be registered", "Can be issued only to accredited investors", "Must be held 6 months before any vote"], 1, "Rule 145 treats a shareholder vote on a merger or reclassification as a sale of the new securities, which triggers 1933 Act registration."],
            ["tf", "A free writing prospectus may be used only after the registration statement has been filed and must carry a legend saying where to get the prospectus.", true, "FWPs are post-filing written offers under Rules 164 and 433; the legend directs investors to the statutory prospectus."],
            ["mc", "During an IPO, the managing underwriter enters a bid to keep the stock from falling below the offering price. This is:", ["Illegal manipulation in every case", "Permitted stabilization under Regulation M if it is at or below the offering price", "Front running", "Marking the open"], 1, "Regulation M permits disclosed stabilizing bids at or below the public offering price; bidding above it is not allowed."],
            ["mc", "A firm recommends a bond issue that it is also helping to underwrite. Under FINRA Rule 2269 the firm must:", ["Refuse the trade", "Disclose its participation in the distribution in writing", "Get FINRA's approval first", "Charge no markup"], 1, "Rule 2269 requires written disclosure of the firm's participation or interest in a primary or secondary distribution."],
            ["tf", "A market maker may accept a monthly fee from an issuer in exchange for publishing quotes in the issuer's stock.", false, "FINRA Rule 5250 bars market makers from accepting issuer payments for quoting or making a market."],
            ["match", "Match the offering rule", [["Rule 431", "Summary prospectus"], ["Rule 145", "Mergers and reclassifications treated as sales"], ["Regulation M", "Limits underwriter buying during a distribution"], ["Rule 2266", "SIPC information at opening and yearly"]]],
          ],
        },
      ],
    },
    // ───────────────────────── Section 2: Products and risks (44%) ─────────────────────────
    {
      t: "Stocks",
      d: "Common, preferred, rights, warrants, ADRs and restricted stock",
      sec: "k2",
      co: false,
      lessons: [
        {
          t: "Common & preferred stock",
          teach: [
            ["Common stock", "**Common stock** is ownership (equity). Shareholders get:\n\n• **Voting rights**: elect the board, approve major changes\n• **Dividends**, only if the board declares them\n• **Limited liability**: you can lose only what you invested\n• **Residual claim**: in liquidation, common is paid **last**\n\nLiquidation order: secured creditors → unsecured creditors (debentures) → subordinated debt → **preferred** → **common**."],
            ["Voting math", "You own 100 shares and 3 board seats are up.\n\n• **Statutory**: up to 100 votes for each seat\n• **Cumulative**: 300 votes total, spread any way, even all on one candidate. This **helps minority shareholders**.\n\nShares: **authorized** (maximum allowed) → **issued** (actually sold) → **treasury** (bought back; no vote, no dividends). **Outstanding** = issued − treasury. Companies buy back stock under SEC Rule 10b-18's safe harbor."],
            ["Preferred stock", "**Preferred** pays a **fixed dividend** stated as a percent of par (usually $100) and ranks ahead of common. It usually has **no vote** and acts like a bond: when rates rise, its price falls.\n\n• **Cumulative**: missed dividends pile up and must be paid before common gets anything\n• **Callable**: the issuer can buy it back\n• **Convertible**: can be swapped for common. Conversion ratio = par ÷ conversion price. Example: $100 par convertible at $25 = **4 common shares**."],
          ],
          q: [
            ["mc", "You own 300 shares and 4 board seats are up. Under cumulative voting, the most votes you can cast for ONE candidate is:", ["300", "75", "1,200", "600"], 2, "Cumulative voting: 300 shares × 4 seats = 1,200 votes, which can all go to one candidate."],
            ["mc", "A company liquidates. Rank who is paid first to last:", ["Preferred, bondholders, common", "Secured bondholders, debenture holders, preferred, common", "Common, preferred, bondholders", "Debenture holders, secured bondholders, common, preferred"], 1, "Creditors before owners, secured before unsecured, preferred before common."],
            ["tf", "Treasury stock is counted in outstanding shares and receives dividends.", false, "Treasury stock was bought back by the issuer. It doesn't vote, gets no dividends, and is excluded from outstanding shares."],
            ["mc", "A 6% cumulative preferred ($100 par) paid nothing last year and nothing this year. Before common can get a dividend, the company must pay each preferred share:", ["$6", "$12", "$0; missed dividends are forgiven", "$100"], 1, "Cumulative arrears: $6 for last year plus $6 for this year = $12 per share."],
            ["fill", "A $100 par convertible preferred converts at $20, so each share converts into ___ common shares.", ["5", "20", "2", "50"], 0, "Conversion ratio = par ÷ conversion price = $100 ÷ $20 = 5 shares."],
            ["mc", "Which security's price is MOST sensitive to changes in interest rates?", ["Common stock of a tech growth company", "Straight (non-convertible) preferred stock", "A warrant", "A 3-month T-bill"], 1, "Straight preferred pays a fixed dividend forever with no maturity, so it reacts to rates like a long bond."],
            ["mc", "Common stockholders have all of the following EXCEPT:", ["The right to vote for the board", "A guaranteed quarterly dividend", "Limited liability", "A residual claim on assets"], 1, "Common dividends are paid only if the board declares them; they are never guaranteed."],
          ],
        },
        {
          t: "Rights, warrants, ADRs & restricted stock",
          teach: [
            ["Rights vs. warrants", "**Rights** (preemptive rights) let existing shareholders buy new shares to keep their percentage ownership. They're **short-term** (weeks) and priced **below** market.\n\n**Warrants** are **long-term** (years), often attached to bonds or preferred as a 'sweetener'. When issued, their exercise price is **above** market. Both can trade separately."],
            ["ADRs", "An **American Depositary Receipt** represents shares of a foreign company held by a U.S. bank. It trades in U.S. dollars on U.S. markets and pays dividends in dollars.\n\nKey risks: **currency risk** (a weaker foreign currency lowers the ADR's value) and **political risk** in the home country."],
            ["Restricted and control stock: Rule 144", "**Restricted stock** was bought in a private placement (not registered). **Control stock** is owned by **affiliates**: officers, directors, or holders of 10% or more.\n\nUnder **Rule 144**, restricted stock of an SEC-reporting company must be held **6 months** (1 year for a non-reporting issuer) before resale.\n\nAffiliates selling are limited each 90 days to the **greater of 1% of outstanding shares or the average weekly trading volume of the prior 4 weeks**. A **Form 144** is filed if the sale exceeds 5,000 shares or $50,000 in a 90-day period."],
          ],
          q: [
            ["mc", "Which statements about warrants are TRUE?\nI. They are often issued as a sweetener with bonds or preferred stock\nII. They usually expire within a few weeks\nIII. When issued, their exercise price is above the market price\nIV. They are offered only to existing shareholders to preserve their ownership", ["II and IV", "I and III", "I, II and III", "I, III and IV"], 1, "Warrants are long-term sweeteners priced above market at issue. Short life and preemptive offers to existing holders describe rights."],
            ["mc", "A U.S. investor holds an ADR of a Japanese company. The yen falls against the dollar while the stock's yen price is unchanged. The ADR most likely:", ["Rises in value", "Falls in value", "Doesn't change", "Converts to ordinary shares"], 1, "Each share is worth fewer dollars when the yen weakens, so the ADR price drops. That's currency risk."],
            ["tf", "Rights offerings usually let shareholders buy new shares below the current market price.", true, "The discount gives the right its value and encourages existing holders to subscribe."],
            ["mc", "A director of a company with 20,000,000 shares outstanding wants to sell. Average weekly volume over the last 4 weeks is 180,000 shares. Under Rule 144, the most she may sell in 90 days is:", ["180,000 shares", "200,000 shares", "20,000 shares", "Unlimited, she is an insider"], 1, "Greater of 1% of outstanding (200,000) or average weekly volume (180,000) = 200,000."],
            ["fill", "Under Rule 144, restricted stock of an SEC-reporting company must be held at least ___ before public resale.", ["6 months", "30 days", "2 years", "5 years"], 0, "Six months for reporting issuers; one year if the issuer doesn't file reports with the SEC."],
            ["match", "Match the Rule 144 term", [["Affiliate", "Officer, director or 10% holder"], ["Restricted stock", "Bought in an unregistered offering"], ["Form 144", "Notice of a sale over 5,000 shares or $50,000"], ["Preemptive right", "Keep your ownership percentage"]]],
          ],
        },
      ],
    },
    {
      t: "Bonds & debt",
      d: "Yields, Treasuries, agencies, munis, corporates and the money market",
      sec: "k2",
      co: false,
      lessons: [
        {
          t: "Bond prices & yields",
          teach: [
            ["Anatomy", "A bond is a **loan**. **Par** (face) is usually **$1,000**, repaid at maturity. The **coupon** is the fixed yearly interest on par, usually paid every 6 months.\n\nPrices are quoted as a **percent of par**: 97 = $970; 104½ = $1,045.\n\nA **basis point** is 0.01%. A yield rising from 4.20% to 4.50% rose **30 basis points**."],
            ["The seesaw", "**Prices and yields move in opposite directions.** If market rates rise, an older bond with a lower coupon is worth less.\n\n**Longer maturity** and **lower coupons** mean bigger price swings, so a long **zero-coupon** bond has the most interest rate risk."],
            ["Four yields", "• **Nominal yield** = coupon rate (fixed)\n• **Current yield** = annual interest ÷ market price\n• **Yield to maturity (YTM)**: total return if held to maturity, including the gain or loss back to par\n• **Yield to call (YTC)**: same idea, but to the call date\n\n**Discount bond** (price below par): nominal < CY < YTM < YTC.\n**Premium bond** (price above par): nominal > CY > YTM > YTC. The yield to call is the **lowest**, the one quoted to be conservative.\n\nExample: 6% bond at $1,200: CY = $60 ÷ $1,200 = **5%**."],
            ["Ratings & features", "Ratings measure **credit (default) risk**. **BBB (S&P) / Baa (Moody's) and above = investment grade.** Below that = high-yield ('junk').\n\n• **Callable** bonds can be redeemed early by the issuer, usually after rates fall, so investors face **call risk**\n• **Convertible** bonds can be exchanged for stock. A $1,000 bond convertible at $40 converts into **25 shares**."],
          ],
          q: [
            ["mc", "A 6% bond trades at 96. What is its current yield?", ["6.00%", "5.76%", "6.25%", "9.60%"], 2, "Annual interest $60 ÷ price $960 = 6.25%."],
            ["mc", "A 5% bond is priced at 110. Which yield is LOWEST?", ["Nominal yield", "Current yield", "Yield to maturity", "Yield to call"], 3, "For a premium bond, the premium is lost fastest if the bond is called early, so YTC is lowest."],
            ["mc", "A bond bought at a discount will show which order?", ["YTM > current yield > nominal yield", "Nominal > current yield > YTM", "Current yield > nominal > YTM", "All three equal"], 0, "Below par, the investor gains the discount back to $1,000, which lifts YTM above current yield, which is above the coupon."],
            ["fill", "A bond quoted at 101¼ costs $___.", ["1,012.50", "101.25", "1,001.25", "1,125.00"], 0, "101.25% × $1,000 = $1,012.50."],
            ["tf", "When market interest rates fall, prices of existing fixed-rate bonds generally rise.", true, "Older bonds with higher coupons become more valuable when new bonds pay less."],
            ["mc", "Which features make a bond's price MOST volatile when interest rates change?\nI. Long maturity\nII. Short maturity\nIII. Low coupon\nIV. High coupon", ["I and IV", "II and III", "II and IV", "I and III"], 3, "Long maturities and low coupons both increase price sensitivity, which is why a long zero-coupon bond swings the most."],
            ["mc", "A bond's yield rose from 3.85% to 4.10%. That's an increase of:", ["25 basis points", "2.5 basis points", "0.25 basis points", "250 basis points"], 0, "4.10 − 3.85 = 0.25%. Each basis point is 0.01%, so 0.25% = 25 bp."],
            ["mc", "A $1,000 bond is convertible at $50. The common stock trades at $56. The bond's conversion (parity) value is:", ["$1,000", "$1,120", "$893", "$560"], 1, "Conversion ratio = $1,000 ÷ $50 = 20 shares. 20 × $56 = $1,120."],
          ],
        },
        {
          t: "Types of debt",
          teach: [
            ["Treasuries and agencies", "Treasuries are backed by the full faith and credit of the U.S. government. Interest is **federally taxable but state and local tax-free**.\n\n• **T-bills**: one year or less, sold at a **discount**, no coupon\n• **T-notes**: 2–10 years; **T-bonds**: 20–30 years; both pay semiannual interest\n• **TIPS**: principal adjusts with the CPI\n• **STRIPS / Treasury receipts**: zero-coupon pieces of Treasuries\n\nAgency **mortgage-backed securities**: **Ginnie Mae (GNMA)** is backed by the U.S. government; Fannie Mae and Freddie Mac are not. MBS carry **prepayment risk**: homeowners refinance when rates fall."],
            ["Municipal bonds", "Issued by states, cities and authorities. Interest is usually **exempt from federal tax** (and often from state tax for in-state residents).\n\n• **General obligation (GO)**: backed by the issuer's **taxing power**; often needs voter approval\n• **Revenue bonds**: backed by a **project's income** (tolls, airport fees)\n• Short-term notes (like TANs, RANs and BANs) bridge gaps until taxes, revenue or bond money arrives\n\n**Tax-equivalent yield** = muni yield ÷ (1 − tax bracket). A 3% muni for someone in the 25% bracket ≈ **4%** taxable."],
            ["Corporates and the money market", "**Secured** bonds have collateral; **debentures** are backed only by the issuer's promise.\n\nThe **money market** is debt maturing in a year or less:\n• **Commercial paper**: unsecured corporate IOUs, maturities up to 270 days\n• **Negotiable (jumbo) CDs**: bank deposits, often $100,000+, tradable\n• **Banker's acceptances**: short-term bank-guaranteed drafts used in trade\n• T-bills\n\nNew muni issues are sold either **competitively** (underwriters bid, common for GO bonds) or by **negotiation** (issuer picks an underwriter, common for revenue bonds). Treasuries are sold at **auction**."],
          ],
          q: [
            ["mc", "Which mortgage-backed security carries the direct backing of the U.S. government?", ["Fannie Mae", "Freddie Mac", "Ginnie Mae", "A private-label CMO"], 2, "GNMA is a government agency, so its pass-throughs carry full faith and credit. Fannie and Freddie are government-sponsored but not guaranteed."],
            ["mc", "An investor in the 32% bracket compares a 3.4% muni to a taxable corporate bond. The muni's tax-equivalent yield is about:", ["3.4%", "4.5%", "5.0%", "2.3%"], 2, "3.4% ÷ (1 − 0.32) = 3.4 ÷ 0.68 = 5.0%."],
            ["mc", "A resident of a typical state buys each of these. Interest on which is generally exempt from that state's income tax?\nI. Treasury bonds\nII. Treasury bills\nIII. Corporate bonds\nIV. General obligation bonds of her own state", ["I and II", "III and IV", "I, II and IV", "I, II, III and IV"], 2, "Treasury interest is exempt from state tax by federal law, and states usually exempt their own munis. Corporate bond interest is fully taxable."],
            ["mc", "A bond financing a new airport terminal, repaid from landing fees and concessions, is a:", ["General obligation bond", "Revenue bond", "Debenture", "Tax anticipation note"], 1, "Revenue bonds are repaid from the income of the project they finance."],
            ["mc", "Interest rates drop sharply and homeowners refinance. Holders of mortgage-backed securities face:", ["Prepayment risk", "Currency risk", "Extension risk", "Liquidity risk only"], 0, "Falling rates speed up prepayments, returning principal early when it can only be reinvested at lower rates."],
            ["match", "Match the money market instrument", [["Commercial paper", "Unsecured corporate debt, up to 270 days"], ["T-bill", "Discount Treasury, one year or less"], ["Banker's acceptance", "Bank-guaranteed draft used in trade"], ["Negotiable CD", "Large tradable bank deposit"]]],
            ["mc", "Municipal bonds are LEAST suitable for:", ["A married couple in the top tax bracket", "A Roth IRA", "A high-income executive living in the issuing state", "A conservative investor wanting tax-free income"], 1, "Retirement accounts are already tax-advantaged, so the muni tax exemption is wasted and the lower yield hurts."],
          ],
        },
        {
          t: "Muni specialties, ratings & market rules",
          teach: [
            ["Special municipal bonds", "• **Double-barreled**: backed by a project's revenue **and** the issuer's taxing power\n• **Moral obligation**: a revenue bond that the state legislature may (but doesn't have to) fund if revenue falls short\n• **Special assessment / special tax**: repaid from a tax on the properties that benefit, or from a specific tax (like a hotel or gas tax)\n• **Industrial development revenue bonds (IDRs)**: issued by a city but repaid by a **corporation's lease payments**, so the credit risk is the company's\n• **Taxable municipals**: some munis pay federally taxable interest because the money serves a mostly private purpose\n\nShort-term notes: **TANs** (taxes), **RANs** (revenue), **BANs** (a future bond sale), **TRANs** (both taxes and revenue). **VRDOs** reset their rate often and let holders put them back."],
            ["Ratings and the muni market", "The big rating agencies are **S&P, Moody's and Fitch**. Top grade is **AAA (S&P, Fitch) / Aaa (Moody's)**; **BBB / Baa** is the lowest investment grade.\n\nMSRB rules that show up on the SIE:\n• **G-17 fair dealing**: deal fairly with everyone and don't misrepresent\n• **G-30**: prices and commissions must be **fair and reasonable**\n• **G-34**: new issues get **CUSIP** numbers\n• **G-45**: underwriters of 529 plans report plan information to the MSRB\n\nTrade data and official statements are free on the MSRB's **EMMA** website."],
          ],
          q: [
            ["mc", "A city issues bonds to build a plant that it leases to a manufacturer; the lease payments repay the bonds. The credit risk rests mainly with:", ["The city's taxpayers", "The manufacturer", "The state", "The MSRB"], 1, "Industrial development revenue bonds are repaid by the corporate lessee, so the company's credit is what matters."],
            ["mc", "A bond backed by a hospital's revenues and, if those fall short, the county's taxing power is a:", ["Moral obligation bond", "Double-barreled bond", "Special assessment bond", "BAN"], 1, "Double-barreled bonds have two pledged sources: project revenue and the issuer's full faith and credit."],
            ["tf", "A moral obligation bond legally requires the state legislature to cover any shortfall.", false, "The legislature may appropriate money but isn't legally bound to; that's why it's a moral, not legal, obligation."],
            ["fill", "A short-term municipal note repaid from the proceeds of a future bond issue is a ___.", ["BAN", "TAN", "RAN", "GAN"], 0, "Bond anticipation notes bridge the gap until long-term bonds are sold."],
            ["mc", "Which rating is the lowest investment grade at Moody's?", ["Aaa", "Baa", "Ba", "B"], 1, "Baa (BBB at S&P and Fitch) is the bottom of investment grade; Ba and below are high-yield."],
            ["mc", "Under MSRB Rule G-30, the price a dealer charges a customer for a municipal bond must be:", ["The lowest price in the market", "Fair and reasonable", "Approved by the issuer", "Within 5% of par"], 1, "G-30 requires fair and reasonable prices and commissions, based on all relevant factors."],
            ["match", "Match the muni term", [["Special assessment bond", "Paid by a tax on benefiting properties"], ["TAN", "Repaid from future taxes"], ["EMMA", "MSRB's free disclosure and trade data site"], ["MSRB G-17", "Fair dealing"]]],
          ],
        },
      ],
    },
    {
      t: "Options",
      d: "Calls, puts, breakevens and the rules around them",
      sec: "k2",
      co: false,
      lessons: [
        {
          t: "Calls, puts & the vocabulary",
          teach: [
            ["The contract", "An option gives the **buyer (holder)** a right; the **seller (writer)** takes an obligation and collects the **premium**. One standard equity contract covers **100 shares**.\n\n• **Call**: right to **buy** at the **strike price**\n• **Put**: right to **sell** at the strike price\n\nOptions have an **expiration date**. Buyers **exercise**; the OCC randomly **assigns** a writer, who must perform."],
            ["Bulls and bears", "**Bullish**: buy calls, write puts.\n**Bearish**: buy puts, write calls.\n\n**Speculation** = buying options for leverage. **Hedging** = using options to protect a stock position (for example, buying a put on stock you own)."],
            ["Moneyness and styles", "A **call** is **in the money** when the stock is **above** the strike; a **put** when the stock is **below** the strike. The in-the-money amount is **intrinsic value**; the rest of the premium is **time value**.\n\n• **American style** can be exercised any time before expiration (equity options)\n• **European style** only at expiration (many index options)\n• **Equity options** deliver shares; **index options** settle in **cash**\n\nWriting a call while owning the stock is **covered**; without it, **uncovered (naked)**."],
          ],
          q: [
            ["mc", "ABC trades at $47. Which option is in the money?", ["ABC 50 call", "ABC 45 put", "ABC 50 put", "ABC 47 call is in the money by $47"], 2, "A put is in the money when the stock is below the strike: $47 < $50, so the 50 put has $3 intrinsic value."],
            ["mc", "An XYZ 60 call trades at $7 when XYZ is $64. What is its time value?", ["$4", "$3", "$7", "$0"], 1, "Intrinsic = 64 − 60 = $4. Time value = premium − intrinsic = 7 − 4 = $3."],
            ["tf", "The writer of a put has the obligation to buy the stock at the strike price if assigned.", true, "The put buyer can sell to the writer, so the writer must buy."],
            ["mc", "An investor owns 500 shares and worries about a short-term drop. The most direct hedge is to:", ["Buy 5 puts", "Buy 5 calls", "Write 5 puts", "Sell the stock short"], 0, "Long puts lock in a selling price for 100 shares each, protecting the long position."],
            ["mc", "All of the following are bullish positions EXCEPT:", ["Long call", "Short put", "Long stock", "Short call"], 3, "A call writer profits if the stock stays flat or falls, so a short call is bearish or neutral."],
            ["fill", "Index options are usually settled in ___ rather than by delivering shares.", ["cash", "Treasury bills", "ADRs", "warrants"], 0, "An index can't be delivered, so the in-the-money amount is paid in cash."],
            ["match", "Match the position to the outlook", [["Long call", "Bullish"], ["Long put", "Bearish"], ["Short call", "Bearish or neutral"], ["Short put", "Bullish or neutral"]]],
          ],
        },
        {
          t: "Breakevens, max gain & loss",
          teach: [
            ["Single options", "• **Long call**: max loss = premium; max gain = **unlimited**; breakeven = **strike + premium**\n• **Long put**: max loss = premium; max gain = (strike − premium) × 100; breakeven = **strike − premium**\n• **Short call (naked)**: max gain = premium; max loss = **unlimited**\n• **Short put**: max gain = premium; max loss = (strike − premium) × 100\n\nBuyer and writer share the same breakeven."],
            ["Stock plus options", "**Covered call**: own the stock and write a call for income.\nExample: buy stock at $50, write a 55 call for $2.\n• Breakeven = 50 − 2 = **$48**\n• Max gain = (55 − 50 + 2) × 100 = **$700**\n\n**Protective put**: own the stock and buy a put as insurance.\nExample: buy stock at $50, buy a 45 put for $3.\n• Breakeven = 50 + 3 = **$53**\n• Max loss = (50 − 45 + 3) × 100 = **$800**"],
            ["The rules", "Before an options account is approved, the customer must receive the **Options Disclosure Document (ODD)**, written by the OCC. A **principal** must approve the account.\n\nListed options are issued and guaranteed by the **OCC**. Option trades settle **T+1**."],
          ],
          q: [
            ["mc", "Buy 1 JKL 35 put at $2.50. What is the breakeven?", ["$37.50", "$32.50", "$35.00", "$2.50"], 1, "Put breakeven = strike − premium = 35 − 2.50 = $32.50."],
            ["mc", "Buy 1 MNO 80 call at $5. MNO rises to $92 and the call is closed at intrinsic value. Profit?", ["$1,200", "$700", "$500", "$1,700"], 1, "Intrinsic = 92 − 80 = $12. Profit = (12 − 5) × 100 = $700."],
            ["mc", "Write 1 uncovered PQR 40 put at $3. What is the maximum loss?", ["$300", "$4,000", "$3,700", "Unlimited"], 2, "If PQR goes to zero the writer buys at $40 having collected $3: (40 − 3) × 100 = $3,700."],
            ["mc", "An investor buys 100 shares at $62 and writes a 65 call for $3. What is the maximum gain?", ["$300", "$600", "$500", "Unlimited"], 1, "Called away at $65: stock gain $3 + premium $3 = $6 × 100 = $600."],
            ["tf", "A customer must receive the Options Disclosure Document no later than when the options account is approved.", true, "The ODD explains options risks and must be delivered at or before account approval."],
            ["mc", "Which positions have UNLIMITED maximum loss?\nI. Long call\nII. Uncovered short call\nIII. Short stock\nIV. Long put", ["I and II", "II and III", "III and IV", "I, II and III"], 1, "If the stock rises without limit, a naked call writer and a short seller both lose without limit. Option buyers can lose only the premium."],
          ],
        },
        {
          t: "Options accounts & contract rules",
          teach: [
            ["Opening an options account", "FINRA Rule 2360 sets the steps:\n\n1. Deliver the **Options Disclosure Document (ODD)** at or before approval\n2. Gather the customer's investment objectives, experience, financial situation and so on\n3. A **registered options principal** approves the account (and the level of trading allowed)\n4. The customer signs and returns an **options agreement** within **15 days after approval**; until then, only closing trades\n\nRecommendations must be suitable, and uncovered writing needs extra standards because losses can be huge."],
            ["Contract rules", "• **Position limits** cap how many contracts a customer may hold on the **same side of the market**. Long calls and short puts are both bullish, so they're added together.\n• **Exercise limits** cap how many can be exercised in a short period\n• Standard monthly equity options generally expire on the **third Friday** of the month\n• Exercising an equity option means buying or selling the shares, which **settle T+1**\n• The **OCC** is the issuer and guarantor of every listed option and assigns exercises to clearing firms at random"],
          ],
          q: [
            ["mc", "A customer's options account was approved on March 1. The signed options agreement must be returned by about:", ["March 1", "March 16", "April 1", "There is no deadline"], 1, "Rule 2360 requires the signed agreement within 15 days after approval; after that, only closing transactions are allowed."],
            ["mc", "Who must approve a customer's account for options trading?", ["The customer's rep alone", "A registered options principal", "The OCC", "The Cboe"], 1, "A qualified options principal approves the account and the trading level."],
            ["mc", "For position limit purposes, which positions are on the same side of the market?", ["Long calls and long puts", "Long calls and short puts", "Short calls and short puts", "Long calls and short calls"], 1, "Long calls and short puts both profit if the stock rises, so they are added together."],
            ["tf", "The Options Clearing Corporation guarantees performance on listed options contracts.", true, "The OCC issues and guarantees listed options, so buyers don't depend on a particular writer."],
            ["fill", "Standard monthly equity options generally expire on the ___ Friday of the expiration month.", ["third", "first", "second", "last"], 0, "Monthly listed equity options generally expire on the third Friday."],
            ["mc", "A customer exercises a long call on Monday. The stock purchase settles:", ["Monday", "Tuesday", "Wednesday", "Friday"], 1, "Exercise creates a stock trade, which settles regular way T+1."],
          ],
        },
      ],
    },
    {
      t: "Funds & packaged products",
      d: "Mutual funds, UITs, variable annuities, 529s and ABLE accounts",
      sec: "k2",
      co: false,
      lessons: [
        {
          t: "Investment companies & sales charges",
          teach: [
            ["Three kinds", "Under the Investment Company Act of 1940:\n\n• **Open-end funds (mutual funds)**: continuously sell new shares and **redeem** them at **NAV**. Not exchange-traded.\n• **Closed-end funds**: one fixed share offering, then shares **trade on an exchange** at a price that can be above (premium) or below (discount) NAV\n• **Unit investment trusts (UITs)**: a fixed portfolio, no active manager, redeemable units\n\n**NAV** = (assets − liabilities) ÷ shares outstanding. Orders get the **next** NAV computed (**forward pricing**), usually at the 4 p.m. ET close."],
            ["Sales charge math", "**POP** (public offering price) = NAV + sales charge.\n\n**Sales charge %** = (POP − NAV) ÷ **POP**.\nExample: NAV $9.40, POP $10.00 → $0.60 ÷ $10.00 = **6%**.\n\nWorking backward: POP = NAV ÷ (1 − sales charge %). NAV $19.00 at 5% → $19.00 ÷ 0.95 = **$20.00**.\n\nFINRA caps mutual fund sales charges at **8.5%** of POP. A **12b-1 fee** is a yearly distribution/marketing charge taken from fund assets."],
            ["Share classes", "• **Class A**: front-end load, lower yearly costs, eligible for **breakpoints**. Best for large, long-term purchases.\n• **Class B**: back-end load (**CDSC**) that declines over years\n• **Class C**: level load, highest ongoing 12b-1 fees; suited to shorter holding periods\n\n**Breakpoints**: lower sales charges at bigger purchase amounts. **Letter of intent (LOI)**: get the breakpoint now by promising to invest the amount within **13 months** (can be backdated 90 days). **Rights of accumulation (ROA)**: existing holdings count toward the next breakpoint.\n\n**Breakpoint selling** (keeping a client just below a breakpoint) is a violation."],
          ],
          q: [
            ["mc", "A fund has $820 million in assets, $20 million in liabilities and 40 million shares. NAV is:", ["$20.50", "$20.00", "$21.00", "$19.50"], 1, "($820M − $20M) ÷ 40M = $800M ÷ 40M = $20.00."],
            ["mc", "A fund's NAV is $14.10 and its POP is $15.00. What is the sales charge percentage?", ["6.0%", "6.4%", "5.5%", "0.9%"], 0, "($15.00 − $14.10) ÷ $15.00 = $0.90 ÷ $15.00 = 6.0%. Always divide by POP."],
            ["mc", "NAV is $23.75 and the sales charge is 5%. What is the POP?", ["$24.94", "$25.00", "$22.56", "$28.75"], 1, "POP = NAV ÷ (1 − 0.05) = $23.75 ÷ 0.95 = $25.00."],
            ["tf", "A customer who submits a mutual fund order at 1 p.m. receives the NAV computed at the previous day's close.", false, "Forward pricing: the order gets the next NAV calculated, usually at that day's close."],
            ["mc", "A customer will invest $250,000 in one fund family and hold for 20 years. Usually the MOST suitable share class is:", ["Class C", "Class A", "Class B", "Whichever pays the rep the highest trail"], 1, "Large, long-term purchases get Class A breakpoints and lower ongoing expenses."],
            ["fill", "A letter of intent gives an investor ___ months to complete the purchases needed for the breakpoint.", ["13", "12", "18", "24"], 0, "LOIs cover 13 months and may be backdated up to 90 days."],
            ["mc", "All of the following describe open-end mutual funds EXCEPT:", ["Shares are redeemed by the fund at NAV", "New shares are offered continuously", "Shares trade on an exchange at prices set by supply and demand", "Purchases receive the next computed price"], 2, "Exchange trading at market prices describes closed-end funds and ETFs, not open-end funds."],
            ["match", "Match the mutual fund term", [["Rights of accumulation", "Existing holdings count toward a breakpoint"], ["CDSC", "Sales charge on redemption that declines"], ["12b-1 fee", "Yearly marketing fee from fund assets"], ["Forward pricing", "Next NAV calculated after the order"]]],
          ],
        },
        {
          t: "Variable annuities, 529s & ABLE",
          teach: [
            ["Variable annuities", "An annuity is an **insurance company** contract. Earnings grow **tax-deferred**.\n\n• **Fixed annuity**: the insurer guarantees the rate; it is **not a security**\n• **Variable annuity**: money goes into a **separate account** of subaccounts; the customer bears the market risk, so it **is a security** and needs a prospectus and securities registration\n\nCosts: mortality and expense charges, admin fees, subaccount fees and **surrender charges** for early withdrawals. Withdrawals of earnings are taxed as ordinary income, plus a 10% penalty before age 59½. FINRA Rule 2330 adds suitability and principal review for deferred variable annuities."],
            ["529 plans (municipal fund securities)", "A **529 plan** is a state-sponsored education plan, legally a **municipal fund security** (MSRB rules apply).\n\n• **Savings plans**: invest in portfolios; value can go up or down\n• **Prepaid tuition plans**: lock in future tuition credits\n\nThe **owner** (often a parent) controls the account; the **beneficiary** is the student. Contributions aren't federally deductible, but growth and withdrawals for **qualified education expenses** are federal-tax-free. These include college costs, up to **$20,000 a year of K-12 expenses** starting 2026 (was $10,000 of tuition only), and recognized postsecondary **credential** programs. Non-qualified withdrawals: earnings taxed plus a 10% penalty.\n\nPlans are sold **direct** by the state or **adviser-sold** through brokers (usually with higher costs)."],
            ["ABLE accounts and LGIPs", "**ABLE accounts** are 529A tax-advantaged accounts for people with disabilities. Starting January 1, 2026, the disability must have begun **before age 46** (it was 26). Money used for **qualified disability expenses** comes out tax-free. Total yearly contributions are capped at **$20,000 for 2026 and for 2027** (working beneficiaries may add more from their earnings).\n\n**Local government investment pools (LGIPs)** let state and local governments invest their cash. They're also municipal fund securities."],
          ],
          q: [
            ["mc", "Which product is a security?", ["A fixed annuity", "A variable annuity", "A bank savings account", "A whole life policy's guaranteed cash value"], 1, "In a variable annuity the investor bears investment risk in the separate account, which makes it a security."],
            ["tf", "Contributions to a 529 savings plan are deductible on the federal income tax return.", false, "No federal deduction. The benefit is tax-free growth and tax-free qualified withdrawals; some states offer a state deduction."],
            ["mc", "A grandmother opens a 529 for her grandson and names herself owner. Who controls the money?", ["The grandson", "The grandson's parents", "The grandmother", "The state treasurer"], 2, "The owner controls the account, can change the beneficiary and decides withdrawals."],
            ["mc", "Which are municipal fund securities?\nI. 529 savings plans\nII. ABLE accounts\nIII. Local government investment pools\nIV. General obligation bonds", ["I and II", "II, III and IV", "I, II and III", "I, II, III and IV"], 2, "529s, ABLE accounts and LGIPs are municipal fund securities. A GO bond is an ordinary municipal security, not a fund."],
            ["mc", "A 50-year-old wants to withdraw $30,000 of gains from a variable annuity bought 2 years ago. The biggest concerns are:", ["SIPC limits", "Ordinary income tax, the 10% penalty and surrender charges", "Capital gains tax only", "No concerns; annuities are liquid"], 1, "Annuity earnings are taxed as ordinary income, a 10% penalty applies before 59½, and early withdrawals usually trigger surrender charges."],
            ["tf", "As of 2026, a person whose disability began at age 40 can qualify for an ABLE account.", true, "The ABLE Age Adjustment Act raised the onset age limit from 26 to 46 effective January 1, 2026."],
          ],
        },
        {
          t: "Fund structures, costs & disclosures",
          teach: [
            ["How the 1940 Act sorts funds", "The Investment Company Act of 1940 sets three classes:\n\n• **Face-amount certificate companies** (rare)\n• **Unit investment trusts (UITs)**\n• **Management companies**, either **open-end** or **closed-end**, and either **diversified** or **non-diversified**\n\nA **diversified** fund meets the **75-5-10** test: at least 75% of assets invested so that no more than 5% of assets is in one issuer and the fund owns no more than 10% of any issuer's voting stock."],
            ["Costs and disclosures", "• The **expense ratio** is yearly operating costs divided by average net assets\n• A fund can call itself **no-load** only if it has no sales charges and its **12b-1 fee is 0.25% or less**\n• Investors get a **prospectus** (or summary prospectus); the **statement of additional information (SAI)** has more detail on request; shareholder reports go out regularly\n• **Exchanges** within the same fund family are often at NAV but are still **taxable sales**\n• **Breakpoint sales (Rule 2342)**: selling just below a breakpoint so the customer pays a higher charge is prohibited"],
            ["Variable annuity rules (Rule 2330)", "Before recommending a **deferred variable annuity**, the rep must believe the customer was told about surrender charges, tax penalties, fees and market risk, that the customer will benefit from features like tax deferral, and (for an **exchange**) whether the customer had another exchange within the last **36 months**.\n\nA **principal** must review and approve the application within **7 business days** after the office receives it in good order. An exchange of one annuity for another can be tax-free under **Section 1035**."],
          ],
          q: [
            ["mc", "A fund has $10 billion in assets. To be diversified under the 75-5-10 test, at least $7.5 billion must be invested so that no single issuer is more than:", ["5% of the fund's assets", "10% of the fund's assets", "25% of the fund's assets", "1% of the fund's assets"], 0, "75% of assets must be spread so no more than 5% of total assets is in one issuer and the fund owns no more than 10% of any issuer's voting stock."],
            ["mc", "A fund charges no front or back load but has a 0.50% 12b-1 fee. May it call itself no-load?", ["Yes, it has no sales charge", "No, the 12b-1 fee exceeds 0.25%", "Yes, if the prospectus says so", "Only with FINRA approval"], 1, "FINRA allows the no-load label only if 12b-1 and service fees total 0.25% or less."],
            ["tf", "Exchanging shares of one fund for another in the same family at NAV is not a taxable event.", false, "The IRS treats the exchange as a sale, so any gain or loss is recognized even without a new sales charge."],
            ["mc", "Under FINRA Rule 2330, a principal must review a deferred variable annuity application within:", ["3 business days", "7 business days", "30 days", "90 days"], 1, "Rule 2330 gives the principal 7 business days after the office receives a complete application."],
            ["mc", "A customer swaps one variable annuity for another without current tax. This is a:", ["Rollover", "Section 1035 exchange", "Breakpoint sale", "Rule 144 sale"], 1, "Section 1035 allows tax-free exchanges of annuity contracts."],
            ["fill", "The more detailed fund document that investors can request in addition to the prospectus is the ___.", ["statement of additional information", "official statement", "red herring", "Form CRS"], 0, "The SAI adds detail beyond the prospectus and is free on request."],
            ["match", "Match the fund term", [["Diversified fund", "Meets the 75-5-10 test"], ["Expense ratio", "Operating costs divided by net assets"], ["No-load label", "12b-1 fee of 0.25% or less"], ["Section 1035", "Tax-free annuity exchange"]]],
          ],
        },
      ],
    },
    {
      t: "Alternatives & risk",
      d: "DPPs, REITs, hedge funds, ETFs, ETNs and the risks that hit them all",
      sec: "k2",
      co: false,
      lessons: [
        {
          t: "DPPs, REITs, hedge funds & ETPs",
          teach: [
            ["DPPs and REITs", "**Direct participation programs** (usually **limited partnerships**) pass income **and losses** straight through to investors' tax returns (**pass-through** taxation). They're unlisted and **generally illiquid**. **Tenants in common (TIC)** interests let several investors co-own a property.\n\n**REITs** own (equity REITs) or finance (mortgage REITs) real estate. A REIT that distributes at least **90%** of its taxable income avoids corporate tax, so there's no double taxation. Types: **listed** (exchange-traded, liquid), **registered non-listed** (SEC-registered but hard to sell) and **private**."],
            ["Hedge funds", "Hedge funds are **private** pools, usually structured as **limited partnerships**, sold mostly to accredited investors with high **minimum investments**. They may use leverage and short selling, often charge a performance fee, and are **generally illiquid** (lock-up periods). Private equity funds are similar private pools that buy stakes in companies."],
            ["ETFs and ETNs", "**Exchange-traded products** trade all day on exchanges at market prices and can be bought on margin or sold short.\n\n• **ETFs** hold a basket of securities. Most are **passive** (track an index) with low expenses; some are actively managed. Costs include the expense ratio plus commissions and the bid-ask spread.\n• **ETNs** are **unsecured debt** of the issuing bank that track an index. They hold no portfolio, so they carry the issuer's **credit risk**.\n\nLeveraged and inverse ETFs reset daily and are generally meant for short holding periods."],
          ],
          q: [
            ["mc", "Which investment passes operating losses through to investors' own tax returns?", ["A listed REIT", "A limited partnership DPP", "A closed-end fund", "An ETN"], 1, "DPPs are pass-through entities; income and losses flow to the partners."],
            ["mc", "An investor worries about the issuer going bankrupt more than tracking error. Which product carries issuer credit risk because it's unsecured debt?", ["ETF", "ETN", "Equity REIT", "UIT"], 1, "An ETN is a bank's promise to pay an index return. If the bank fails, holders are unsecured creditors."],
            ["fill", "To avoid tax at the corporate level, a REIT must distribute at least ___ of its taxable income.", ["90%", "50%", "75%", "100%"], 0, "Distributing at least 90% lets the REIT avoid corporate tax on what it pays out."],
            ["tf", "Registered non-listed REITs are generally easy to sell at any time.", false, "Non-listed REITs don't trade on an exchange and are generally illiquid, with limited redemption programs."],
            ["mc", "A retired customer with $80,000 in savings needs access to cash on short notice. Which is LEAST suitable?", ["A broad-market ETF", "A money market fund", "A hedge fund with a two-year lock-up", "A short-term Treasury fund"], 2, "Hedge funds have high minimums, lock-ups and are generally illiquid, and the customer likely isn't accredited."],
            ["match", "Match the product to its trait", [["ETF", "Basket of securities, trades intraday"], ["ETN", "Unsecured bank debt tracking an index"], ["Hedge fund", "Private, accredited investors, lock-ups"], ["DPP", "Pass-through taxation, illiquid"]]],
          ],
        },
        {
          t: "Investment risks",
          teach: [
            ["Systematic vs. non-systematic", "**Systematic (market) risk** affects the whole market (recessions, wars, rate shocks) and **can't be diversified away**.\n\n**Non-systematic risk** belongs to one company or industry (a product recall, a lawsuit). **Diversification** reduces it.\n\n**Capital risk** is the chance of losing the money you invested."],
            ["Risks by name", "• **Interest rate risk**: rates rise, bond prices fall\n• **Reinvestment risk**: rates fall and coupons must be reinvested at lower yields (zero-coupon bonds have none)\n• **Purchasing power (inflation) risk**: returns don't keep up with prices; worst for fixed-income investors\n• **Credit risk**: the issuer defaults\n• **Liquidity risk**: hard to sell quickly at a fair price\n• **Currency risk**: foreign exchange moves cut your return\n• **Political risk**: a foreign government's actions hurt an investment\n• **Prepayment risk**: principal returned early (mortgage-backed securities)"],
            ["Managing risk", "• **Diversification**: spread money across many securities and asset classes\n• **Rebalancing**: periodically sell what has grown and buy what has shrunk to return to the target mix\n• **Hedging**: take an offsetting position, like buying puts on stock you own"],
          ],
          q: [
            ["mc", "Which risks can be reduced by diversifying?\nI. One company's business risk\nII. Market (systematic) risk\nIII. A regulation change that hurts a single industry\nIV. A rise in interest rates across the whole bond market", ["II and IV", "I and III", "I, II and III", "II, III and IV"], 1, "Company and industry risks are non-systematic and shrink with diversification. Market-wide and economy-wide rate risk do not."],
            ["mc", "A retiree lives on interest from long-term fixed-rate bonds. The risk she faces MOST over 20 years is:", ["Purchasing power risk", "Currency risk", "Political risk", "Prepayment risk"], 0, "Fixed payments buy less every year as prices rise."],
            ["tf", "Zero-coupon bonds have no reinvestment risk.", true, "A zero pays no coupons before maturity, so there's nothing to reinvest at uncertain rates."],
            ["mc", "A portfolio drifted from 60% stocks / 40% bonds to 72% / 28% after a rally. Selling stocks and buying bonds to return to 60/40 is:", ["Hedging", "Rebalancing", "Market timing", "Dollar-cost averaging"], 1, "Rebalancing restores the target allocation and controls the risk level."],
            ["match", "Match the risk", [["Issuer can't pay", "Credit risk"], ["Can't sell quickly at a fair price", "Liquidity risk"], ["Foreign government seizes assets", "Political risk"], ["Rates rise, bond prices fall", "Interest rate risk"]]],
            ["mc", "A customer holds a single biotech stock that is 80% of her portfolio. The risk she is MOST concentrated in is:", ["Systematic risk", "Non-systematic risk", "Reinvestment risk", "Currency risk"], 1, "One company's fortunes dominate her portfolio, which is company-specific risk that diversification would cut."],
          ],
        },
      ],
    },
    // ───────────────────────── Section 3: Trading, accounts, prohibited activities (31%) ─────────────────────────
    {
      t: "Trading & returns",
      d: "Orders, settlement, dividends, returns and corporate actions",
      sec: "k3",
      co: false,
      lessons: [
        {
          t: "Orders, capacity & settlement",
          teach: [
            ["Order types", "• **Market**: execute now at the best price. Execution guaranteed, price isn't.\n• **Limit**: only at your price or better. Price guaranteed, execution isn't.\n• **Stop**: becomes a market order once the stop price is reached; used to limit losses or protect gains\n• **Day** vs. **good-'til-canceled (GTC)**: how long the order lives\n\n**Buy limits and sell stops go below the market** (BLiSS); sell limits and buy stops go above."],
            ["Long, short and capacity", "**Long** = you own it and profit if it rises (bullish). **Short** = you sold borrowed shares and profit if it falls (bearish); a short seller's loss is unlimited. **Naked** short selling (selling without arranging to borrow) is prohibited.\n\nThe **bid** is what a dealer will pay; the **ask (offer)** is what it will sell for. Customers buy at the ask and sell at the bid.\n\n**Agency** trade: the firm is a broker, charges a **commission**. **Principal** trade: the firm trades from its own account, charges a **markup** or **markdown**. **Solicited** orders were recommended by the rep; **unsolicited** came from the customer."],
            ["Settlement", "**Regular-way settlement is T+1** (one business day after trade date) for stocks, corporate and municipal bonds, Treasuries and options. **Cash settlement** is same day.\n\nMost securities today are held in **book-entry** form (electronic records at DTC) rather than **physical** certificates."],
          ],
          q: [
            ["mc", "A customer is short 200 shares at $40 and wants to limit losses if the stock rises. The best order is a:", ["Sell stop at $44", "Buy stop at $44", "Buy limit at $36", "Sell limit at $44"], 1, "A buy stop above the market triggers a purchase to cover the short if the price climbs."],
            ["mc", "All of the following settle T+1 when done regular way EXCEPT:", ["Common stock", "Corporate bonds", "Listed options", "A trade specified for cash settlement"], 3, "Regular-way trades settle T+1. A cash-settlement trade settles the same day."],
            ["tf", "A buy limit order is normally placed below the current market price.", true, "BLiSS: buy limits and sell stops sit below the market."],
            ["mc", "A firm sells a customer a bond from its own inventory and adds a markup. The firm acted as:", ["Agent", "Principal", "Broker", "Underwriter"], 1, "Trading from inventory makes the firm a principal (dealer), paid by markup."],
            ["fill", "Regular-way trades in stocks and corporate bonds settle ___.", ["T+1", "T+2", "T+3", "same day"], 0, "U.S. regular-way settlement moved to T+1 in May 2024."],
            ["mc", "A quote is 25.10 bid, 25.15 ask. A customer placing a market order to BUY will pay about:", ["$25.10", "$25.15", "$25.125", "$25.20"], 1, "Customers buy at the ask (offer) and sell at the bid."],
            ["match", "Match the order to its use", [["Sell stop", "Protect a long stock gain"], ["Buy stop", "Protect a short position"], ["Buy limit", "Buy only at a lower price"], ["Sell limit", "Sell only at a higher price"]]],
          ],
        },
        {
          t: "Returns, dividends & corporate actions",
          teach: [
            ["Measuring return", "Returns come from **income** (interest, dividends) and **gains** (realized when you sell, unrealized while you hold). A **return of capital** is your own money coming back, which lowers your cost basis.\n\n• **Dividend (current) yield** = annual dividend ÷ price. $1.80 on a $45 stock = **4%**\n• **Total return** = (income + price change) ÷ starting price. Buy at $50, collect $2, price ends at $53 → $5 ÷ $50 = **10%**\n\n**Cost basis** is what you paid (plus commissions); brokers report it to the IRS. Results are compared to **benchmarks** like the S&P 500."],
            ["Dividend dates", "**Declaration** → **ex-dividend** → **record** → **payable**.\n\nWith T+1 settlement, the **ex-date and record date are the same business day**. To get the dividend, a regular-way buyer must buy **before** the ex-date. Buying on the ex-date means the seller keeps it.\n\nOn the ex-date the stock price drops by about the dividend amount. A **stock dividend** gives more shares instead of cash."],
            ["Splits and other actions", "• **Forward split** 2-for-1: 100 shares at $60 → 200 at $30. Value and total cost basis don't change; per-share basis halves.\n• **Reverse split** 1-for-4: 400 shares at $2 → 100 at $8\n• **Buyback**: the company repurchases its stock\n• **Tender offer**: an offer to buy shares from holders, usually at a premium, by a deadline\n• **Exchange offer**: swap one security for another\n• **Mergers and acquisitions**\n\nFirms must forward **proxies** and corporate action notices to customers whose shares are held in street name. A **proxy** lets a shareholder vote without attending the meeting."],
          ],
          q: [
            ["mc", "A stock's record date is Thursday. Regular-way settlement is T+1. What is the last day a buyer can purchase and still receive the dividend?", ["Tuesday", "Wednesday", "Thursday", "Friday"], 1, "Ex-date = record date (Thursday). The buyer must purchase before the ex-date: Wednesday, settling Thursday."],
            ["mc", "An investor buys at $40, receives $1.20 in dividends, and the stock ends the year at $43. Total return?", ["3.0%", "7.5%", "10.5%", "10.0%"], 2, "($1.20 + $3.00) ÷ $40 = $4.20 ÷ $40 = 10.5%."],
            ["mc", "A customer owns 300 shares at $90 (cost basis $27,000). After a 3-for-1 split, she holds:", ["900 shares, $30 basis per share", "100 shares, $270 per share", "900 shares, $90 basis per share", "300 shares, $30 per share"], 0, "3-for-1 triples shares and divides per-share price and basis by 3. Total basis stays $27,000."],
            ["fill", "A $2.40 annual dividend on a $60 stock is a dividend yield of ___.", ["4%", "2.4%", "25%", "6%"], 0, "$2.40 ÷ $60 = 0.04 = 4%."],
            ["tf", "A customer who buys stock regular way on the ex-dividend date is entitled to the upcoming dividend.", false, "On or after the ex-date, the seller keeps the dividend because the trade settles after the record date."],
            ["mc", "A company announces a 1-for-5 reverse split. A holder of 1,000 shares at $3 will own:", ["5,000 shares at $0.60", "200 shares at $15", "1,000 shares at $15", "200 shares at $3"], 1, "Divide shares by 5 and multiply price by 5: 200 shares at $15. Total value stays $3,000."],
            ["match", "Match the corporate action", [["Tender offer", "Offer to buy holders' shares by a deadline"], ["Exchange offer", "Swap one security for another"], ["Proxy", "Vote without attending"], ["Return of capital", "Your money back, lowers basis"]]],
          ],
        },
      ],
    },
    {
      t: "Customer accounts",
      d: "Account types, registrations, retirement accounts and AML",
      sec: "k3",
      co: false,
      lessons: [
        {
          t: "Account types & registrations",
          teach: [
            ["Cash, margin, options", "• **Cash account**: pay in full. Selling a stock before paying for it is **freeriding**, and the account is frozen for **90 days**.\n• **Margin account**: the firm lends part of the purchase price. **Regulation T** (Federal Reserve) sets the initial requirement at **50%**; FINRA requires at least **$2,000** equity. The customer gets a **margin disclosure statement** and signs a margin agreement; securities are held in street name.\n• **Options account**: ODD delivered and principal approval\n\n**Discretionary** accounts need the customer's **written** authorization and principal approval; time-and-price-only discretion doesn't count as full discretion. **Fee-based** accounts charge a percentage of assets; commission accounts charge per trade (fee-based can be costly for an investor who rarely trades)."],
            ["Ownership registrations", "• **Individual**: one owner\n• **JTWROS**: on death, the share passes to the **surviving** owner(s)\n• **Tenants in common**: each owner's share (can be unequal) goes to **their own estate**\n• **Custodial (UTMA/UGMA)**: one custodian, one minor, minor's Social Security number; the assets belong to the minor\n• **Trust**: a **revocable** trust can be changed by the grantor; an **irrevocable** trust generally can't\n• **Corporate**: needs a corporate resolution naming who may trade; **partnerships** provide the partnership agreement"],
            ["Retirement accounts", "• **Traditional IRA**: contributions may be deductible; growth tax-deferred; withdrawals taxed as income. **Required minimum distributions (RMDs)** generally start at **age 73**.\n• **Roth IRA**: after-tax contributions; qualified withdrawals (age 59½ and account open 5 years) are tax-free; **no RMDs** for the original owner\n• Withdrawals before 59½ generally add a **10% penalty**\n• Contributions must come from **earned income**. The IRA limit is **$7,500 for 2026 and 2027** (plus a **$1,100** catch-up at 50+)\n• **Qualified plans** (401(k), pensions) are employer plans governed by ERISA\n\nEducation accounts: 529 plans and Coverdell ESAs."],
          ],
          q: [
            ["mc", "Which are required before a customer's first margin purchase?\nI. A signed margin agreement\nII. A margin disclosure statement given to the customer\nIII. Meeting the Reg T deposit and the $2,000 minimum equity\nIV. FINRA's written approval of the account", ["I, II and III", "I and II", "II and IV", "I, II, III and IV"], 0, "The firm handles approval internally; FINRA doesn't approve customer accounts. The agreement, disclosure and required deposit are all needed."],
            ["mc", "A customer buys $24,000 of stock in a new margin account. Under Reg T, the minimum deposit is:", ["$2,000", "$12,000", "$24,000", "$6,000"], 1, "Reg T initial requirement is 50%: 50% × $24,000 = $12,000 (which also exceeds FINRA's $2,000 minimum)."],
            ["tf", "In a cash account, a customer who buys and sells a stock before paying for it can have the account frozen for 90 days.", true, "That's freeriding. A frozen account must pay in full before any purchase for 90 days."],
            ["mc", "Who owns the assets in an UTMA account?", ["The custodian", "The minor", "The parents jointly", "The broker-dealer"], 1, "Custodial assets belong to the minor; the custodian manages them until the minor reaches the state's age of termination."],
            ["mc", "A customer tells her rep, 'Buy 300 shares of XYZ today when you think the price is right.' This order:", ["Needs written discretionary authority", "Is time-and-price discretion and needs no written discretionary authority", "Is prohibited", "Needs a power of attorney filed with FINRA"], 1, "The customer picked the security, action and quantity. Choosing only time and price isn't full discretion."],
            ["mc", "Which account generally has NO required minimum distributions for the original owner?", ["Traditional IRA", "Roth IRA", "SEP IRA", "401(k) at a former employer"], 1, "Roth IRAs don't require distributions during the original owner's lifetime."],
            ["match", "Match the registration", [["JTWROS", "Share passes to the surviving owner"], ["Tenants in common", "Share passes to the owner's estate"], ["Revocable trust", "Grantor can change it"], ["Corporate account", "Needs a corporate resolution"]]],
          ],
        },
        {
          t: "AML, CIP & OFAC",
          teach: [
            ["Money laundering", "**Money laundering** disguises the illegal source of money. Three stages:\n\n1. **Placement**: dirty money enters the financial system\n2. **Layering**: many transactions hide the trail\n3. **Integration**: clean-looking money re-enters the economy\n\n**Structuring** is splitting cash deposits to stay under the $10,000 reporting threshold. It's a crime even if the money is legal."],
            ["Reports", "• **Currency Transaction Report (CTR)**: cash over **$10,000** in one business day (aggregated), filed with **FinCEN** (a Treasury bureau)\n• **Suspicious Activity Report (SAR)**: broker-dealers file for suspicious transactions of **$5,000 or more**, generally within **30 days** of detection. **Never tell the customer** a SAR was filed.\n\nRecords supporting CTRs and SARs are kept **5 years**."],
            ["The firm's program", "Under the USA PATRIOT Act and FINRA Rule 3310, every firm needs a written **AML compliance program** approved by senior management, with:\n\n• Policies to detect and report suspicious activity\n• A designated **AML compliance officer**\n• Ongoing **training**\n• **Independent testing**\n\nThe **Customer Identification Program (CIP)** verifies name, date of birth (for individuals), address and ID number before or soon after opening an account.\n\nFirms must check customers against **OFAC's Specially Designated Nationals (SDN) list** and block or reject their transactions."],
          ],
          q: [
            ["mc", "A customer makes cash deposits of $9,800 on Monday and $9,700 on Tuesday after asking about reporting rules. This is:", ["Layering", "Structuring", "Integration", "Normal activity, no concern"], 1, "Breaking cash into amounts just under $10,000 to avoid a CTR is structuring."],
            ["mc", "Wiring money through accounts in several countries to hide its source is which stage?", ["Placement", "Layering", "Integration", "Structuring"], 1, "Layering uses many transactions to obscure the money trail."],
            ["tf", "A rep should tell a customer when the firm files a SAR so the customer can explain the activity.", false, "Disclosing a SAR filing to the subject is prohibited."],
            ["mc", "A new account applicant appears on OFAC's SDN list. The firm should:", ["Open the account but watch it", "Block or reject the transaction and report to OFAC", "File a CTR", "Ask the customer to explain"], 1, "Dealings with SDNs are prohibited; the firm must block or reject and report to OFAC."],
            ["mc", "Which is NOT a required element of a firm's AML program?", ["A designated AML compliance officer", "Independent testing", "Ongoing employee training", "Guaranteeing customers' identities to FinCEN"], 3, "The program requires procedures, an AML officer, training and independent testing. There's no 'guarantee' to FinCEN."],
            ["match", "Match the AML term", [["CTR", "Cash over $10,000 in a day"], ["SAR", "Suspicious activity, $5,000 or more"], ["FinCEN", "Treasury bureau that receives the reports"], ["CIP", "Verify identity at account opening"]]],
          ],
        },
      ],
    },
    {
      t: "Compliance & prohibited acts",
      d: "Records, privacy, best interest, communications and what gets reps barred",
      sec: "k3",
      co: false,
      lessons: [
        {
          t: "Records, privacy & customer protection",
          teach: [
            ["Books and records", "SEC Rules 17a-3 and 17a-4 say what to keep and for how long:\n\n• **6 years**: blotters, ledgers, and customer account records (after the account closes)\n• **3 years**: most other records, including order tickets, confirmations and communications; the first 2 years **easily accessible**\n• Customer **complaints**: 4 years (FINRA Rule 4513)\n\nFalsifying records or failing to keep them is a violation."],
            ["Confirmations and statements", "A **confirmation** goes to the customer at or before completion of each trade (SEC Rule 10b-10): security, price, capacity and any markup or commission.\n\n**Account statements** go out at least **quarterly**.\n\nA firm may **hold a customer's mail** only on the customer's **written** instructions (for example, while traveling) for the period specified, and must still be able to confirm the customer is informed."],
            ["Privacy (Regulation S-P)", "**Nonpublic personal information (NPI)** includes Social Security numbers, balances and account numbers.\n\n• Give a **privacy notice** when the relationship begins, and annually unless an exception applies\n• Customers may **opt out** of sharing NPI with unaffiliated third parties\n• Firms must have written **safeguards** and an **incident response program**, and notify affected customers of a breach of sensitive customer information **as soon as practicable, but not later than 30 days** after becoming aware of it\n• Firms must oversee **service providers**, which must tell the firm of a breach within **72 hours**\n• These 2024 amendments applied to larger firms from December 3, 2025 and to smaller firms from June 3, 2026"],
            ["Protecting customers", "• **Customer protection rule (15c3-3)**: customers' fully paid securities must be segregated, not used by the firm\n• **SIPC information**: firms tell customers how to reach SIPC at account opening and annually\n• **Business continuity plan (BCP)**: every firm keeps a written plan for disasters, reviews it yearly, gives customers a summary when they open accounts, and provides FINRA two emergency contacts"],
          ],
          q: [
            ["mc", "How long must a broker-dealer keep customer account records after an account closes?", ["3 years", "6 years", "4 years", "Lifetime of the firm"], 1, "Customer account records are kept 6 years after the account is closed."],
            ["fill", "Records of written customer complaints must be kept for ___ years.", ["4", "2", "3", "10"], 0, "FINRA Rule 4513 requires keeping complaint records for four years."],
            ["mc", "A customer will travel for four months and asks the firm to hold her mail. The firm:", ["Must refuse", "May do so on her written instructions", "May do so only with FINRA approval", "Must close the account"], 1, "Rule 3150 allows holding mail per the customer's written instructions for the specified time."],
            ["tf", "Under Regulation S-P, customers may opt out of having their nonpublic personal information shared with unaffiliated third parties.", true, "Reg S-P requires privacy notices and an opt-out right for most sharing with nonaffiliated third parties."],
            ["mc", "All of the following are nonpublic personal information under Reg S-P EXCEPT:", ["A customer's Social Security number", "A customer's account balance", "A customer's account number", "A stock's published closing price"], 3, "Public market data isn't personal information. SSNs, balances and account numbers are NPI."],
            ["match", "Match the requirement", [["Confirmation", "Sent at or before completion of each trade"], ["Account statement", "At least quarterly"], ["Customer protection rule", "Segregate customers' fully paid securities"], ["BCP", "Written disaster recovery plan"]]],
          ],
        },
        {
          t: "Best interest, suitability & communications",
          teach: [
            ["Regulation Best Interest", "**Reg BI** applies when a broker-dealer **recommends** a security or strategy to a **retail customer**. The firm must act in the customer's **best interest** and not put its own interest first. Four parts:\n\n• **Disclosure** obligation\n• **Care** obligation (reasonable basis, customer-specific, and not excessive trading)\n• **Conflict of interest** obligation\n• **Compliance** obligation\n\n**Form CRS** (customer relationship summary) is a short plain-English document describing services, fees, conflicts and disciplinary history. Deliver it at the **earliest of** a recommendation, opening an account, or placing an order."],
            ["Know your customer and suitability", "**KYC (Rule 2090)**: learn the essential facts about every customer.\n\nA **recommendation** is a communication that a reasonable person would see as a call to action. For non-retail customers, **FINRA Rule 2111 suitability** applies: reasonable-basis (good for someone), customer-specific (good for this customer) and quantitative (not too much trading).\n\nA customer's **investment profile** includes age, other investments, financial situation, tax status, objectives, experience, time horizon, liquidity needs and risk tolerance."],
            ["Communications with the public", "FINRA Rule 2210 has three types:\n\n• **Retail communication**: distributed to **more than 25 retail investors** within 30 days. Generally needs **principal approval before use**.\n• **Correspondence**: to **25 or fewer** retail investors within 30 days. Reviewed under supervision procedures, no pre-approval required.\n• **Institutional communication**: only to institutional investors\n\nAll must be fair and balanced: no promises, no exaggerated claims, and generally no projections of performance. (From February 1, 2027 a narrow exception lets firms show projections or targeted returns only to investors able to analyze them independently, never to a general retail audience.)\n\n**Telemarketing**: calls only between **8 a.m. and 9 p.m. in the called person's time zone**; firms keep a **do-not-call** list and honor the national registry."],
          ],
          q: [
            ["mc", "When must a broker-dealer give a new retail customer Form CRS?", ["Within 30 days after the first trade", "At the earliest of a recommendation, account opening or order", "Only if the customer asks", "With the first quarterly statement"], 1, "Form CRS goes out at or before the earliest of those three events."],
            ["mc", "A rep emails the same market commentary to 40 retail customers in one week. Under Rule 2210 this is:", ["Correspondence", "Institutional communication", "Retail communication", "Not a communication"], 2, "More than 25 retail investors within 30 days makes it a retail communication."],
            ["tf", "Under Reg BI, a broker-dealer may recommend a higher-commission product over an equally good cheaper one as long as it discloses the conflict.", false, "Disclosure alone doesn't satisfy Reg BI; the recommendation must be in the customer's best interest without putting the firm's interest first."],
            ["mc", "A telemarketer for a broker-dealer may call a prospect in Denver at:", ["7:30 a.m. Denver time", "8:30 p.m. Denver time", "9:30 p.m. Denver time", "Any time if the rep is in New York"], 1, "Calls are allowed 8 a.m. to 9 p.m. in the called party's local time."],
            ["mc", "Which part of Reg BI is violated by excessive trading in a retail account even if each trade alone looks fine?", ["Disclosure obligation", "Care obligation", "Compliance obligation", "Form CRS delivery"], 1, "Care includes not recommending a series of trades that is excessive when viewed together."],
            ["fill", "FINRA's know-your-customer rule requires firms to learn the ___ facts about every customer.", ["essential", "public", "tax", "medical"], 0, "Rule 2090: use reasonable diligence to know the essential facts about each customer."],
            ["match", "Match the communication", [["Retail communication", "More than 25 retail investors in 30 days"], ["Correspondence", "25 or fewer retail investors in 30 days"], ["Institutional communication", "Only institutional investors"], ["Form CRS", "Short relationship summary"]]],
          ],
        },
        {
          t: "Manipulation, insider trading & other violations",
          teach: [
            ["Market manipulation", "• **Pump and dump**: hype a stock (often with **false rumors**), then sell into the rise\n• **Front running**: trading ahead of a block order you know is coming\n• **Trading ahead of research reports**\n• **Marking the close / open**: trades near the bell to move the closing or opening price\n• **Wash trades / painting the tape**: fake trades with no change in ownership\n• **Backing away**: a market maker refusing to honor its firm quote\n• **Excessive trading (churning)**: trading mainly to earn commissions\n• **Freeriding**: buying without paying, then selling"],
            ["Insider trading", "Trading on, or tipping others with, **material nonpublic information (MNPI)** is illegal. Material = a reasonable investor would care. Both the **tipper** and **tippee** are liable.\n\nPenalties under ITSFEA: civil penalties up to **3 times** the profit gained or loss avoided, criminal fines and prison, and FINRA bars. Firms must keep **information barriers** between departments like investment banking and research."],
            ["Other prohibited acts", "• **IPO restrictions (Rule 5130)**: restricted persons (broker-dealer employees and their immediate family, among others) can't buy new equity IPOs\n• **Guaranteeing** a customer against loss\n• **Sharing in a customer account**: only with firm approval and in proportion to money invested (immediate family exception)\n• **Borrowing from or lending to customers**: only if the firm's written procedures allow and the customer fits a permitted type (for example, immediate family or a bank)\n• **Paying commissions to unregistered persons**; unregistered persons can't solicit or take orders\n• **Signatures of convenience**: signing a form for a customer, even with permission\n• Ignoring a regulator's request for information\n• **Financial exploitation of seniors**: firms may place a temporary hold on a disbursement if they suspect exploitation of a 'specified adult' (65+, or 18+ with an impairment) and contact the **trusted contact**"],
          ],
          q: [
            ["mc", "A rep learns her firm's analyst will downgrade a stock tomorrow and sells her own shares today. This is:", ["Front running", "Trading ahead of a research report", "Marking the close", "Backing away"], 1, "Trading on advance knowledge of a firm research report is prohibited trading ahead."],
            ["mc", "A trader places large buy orders in the last minutes of trading to push up a stock's closing price. This is:", ["Marking the close", "Freeriding", "Churning", "Layering"], 0, "Trades timed to move the closing price are marking the close."],
            ["tf", "Under ITSFEA, the SEC may seek a civil penalty of up to three times the profit gained or loss avoided.", true, "Treble the profit or loss avoided is the civil penalty ceiling."],
            ["mc", "Which are restricted persons who generally cannot buy a new equity IPO?\nI. A broker-dealer's registered rep\nII. That rep's spouse\nIII. A portfolio manager at a mutual fund company\nIV. A retired schoolteacher with no industry ties", ["I only", "I and II", "I, II and III", "I, II, III and IV"], 2, "Rule 5130 restricts broker-dealer personnel, their immediate family and portfolio managers, among others. An unrelated retail investor is not restricted."],
            ["mc", "A client is too busy to sign an account transfer form and tells the rep to sign for her. The rep should:", ["Sign it since the client agreed", "Not sign; that's a signature of convenience", "Sign and initial it", "Have a coworker sign it"], 1, "Signing for a customer is forgery and falsifies records, even with permission."],
            ["mc", "A rep wants to share in the profits and losses of a customer's (not family) account. This requires:", ["Nothing; it's always prohibited", "Written approval from the firm and sharing only in proportion to her investment", "Only a verbal OK from the customer", "Notice to FINRA within 30 days"], 1, "Rule 2150 permits sharing only with written firm authorization and proportionate to the rep's contribution."],
            ["match", "Match the violation", [["Pump and dump", "Hype a stock, then sell"], ["Backing away", "Not honoring a firm quote"], ["Front running", "Trade ahead of a known block order"], ["Churning", "Excessive trading for commissions"]]],
          ],
        },
      ],
    },
    // ───────────────────────── Section 4: Regulatory framework (9%) ─────────────────────────
    {
      t: "Registration & conduct",
      d: "U4, U5, CE, disqualification, complaints and reportable events",
      sec: "k4",
      co: false,
      lessons: [
        {
          t: "Registration & continuing education",
          teach: [
            ["Who registers", "**Registered persons** (reps and principals) must pass qualification exams and register through their firm on **Form U4**. Firms must **fingerprint** associated persons, investigate their background, and verify the U4 information.\n\nNon-registered staff may do clerical work but may not solicit, discuss recommendations, or take orders. A firm that lets someone act without registration violates FINRA rules.\n\nStates also require agents to register under their **blue-sky** laws."],
            ["Statutory disqualification", "A person can be **statutorily disqualified** (barred from association unless FINRA approves an application) for things like:\n\n• Any **felony** conviction within the last **10 years**\n• A **misdemeanor involving securities or money** (fraud, theft, bribery) within 10 years\n• Being **expelled or barred** by an SRO, or subject to certain regulatory orders\n• Willfully filing false information on a U4"],
            ["Continuing Education", "• **Regulatory Element**: content from FINRA, completed **every year by December 31**. Missing it makes the person **CE inactive**: no securities business until finished.\n• **Firm Element**: the firm's own yearly training plan for its registered people\n\nAfter leaving the industry, qualifications generally lapse after **2 years**; the **Maintaining Qualifications Program** can extend this to up to 5 years by doing yearly CE. An SIE pass is valid for **4 years**.\n\nFailed an exam? You wait **30 days** after the first and second tries and **180 days** after a third or later failure within two years. From **January 19, 2027** those waits become **15 days** and **60 days**."],
          ],
          q: [
            ["mc", "Which would make a person statutorily disqualified?", ["A speeding ticket last year", "A felony conviction 6 years ago", "A personal bankruptcy 3 years ago", "A misdemeanor for trespassing 4 years ago"], 1, "Any felony within 10 years is a statutory disqualification. Bankruptcy must be reported but isn't a disqualification."],
            ["mc", "A rep misses the Regulatory Element deadline. Until it's done, she:", ["May keep working but pays a fine", "Is CE inactive and cannot do securities business", "Must retake the Series 7", "Is permanently barred"], 1, "CE inactive persons cannot perform or be paid for registered activities until they complete the requirement."],
            ["fill", "The Regulatory Element of CE must be completed every ___.", ["year", "2 years", "3 years", "5 years"], 0, "Since 2023, the Regulatory Element is annual, due by December 31."],
            ["tf", "A non-registered assistant may call prospects and recommend specific mutual funds.", false, "Recommending securities is a registered activity. Unregistered staff can't solicit or make recommendations."],
            ["mc", "An SIE exam passed in March 2025 stays valid until about:", ["March 2026", "March 2027", "March 2029", "It never expires"], 2, "SIE results are valid for four years."],
            ["match", "Match the registration term", [["Form U4", "Registers an associated person"], ["Fingerprinting", "Background check for associated persons"], ["Regulatory Element", "Annual FINRA CE content"], ["Firm Element", "The firm's own annual training"]]],
          ],
        },
        {
          t: "U4/U5, complaints & reportable events",
          teach: [
            ["Keeping the U4 current", "Reps must update the U4 for events like **felony charges or convictions**, **financial-related misdemeanors**, **liens**, **bankruptcy**, customer complaints and regulatory actions. Amendments are due within **30 days** of learning of the event (10 days if it could cause a statutory disqualification).\n\nFiling **misleading or incomplete** U4 information is itself a violation and can lead to a bar.\n\nWhen a rep leaves, the firm files **Form U5** within **30 days** and gives the rep a copy. U4 and U5 disclosures appear on **BrokerCheck**."],
            ["Complaints and red flags", "A **written** complaint (including email) must be recorded and kept 4 years. Firms report statistical complaint data to FINRA quarterly, and certain events (like being named in a securities-related lawsuit) within 30 days.\n\n**Red flags** a supervisor watches for: a rep using a personal address on customer accounts, checks made payable to the rep, frequent complaints, unexplained wealth."],
            ["Outside activities, gifts and politics", "• **Outside business activities (Rule 3270)**: give the firm **prior written notice** before outside work for pay. New **Rule 3290** replaces Rules 3270 and 3280 on **October 25, 2027** (see What's new)\n• **Private securities transactions** (selling away): give **prior written notice**; if paid, the firm must **approve in writing** and supervise it\n• **Gifts (FINRA 3220)**: limit of **$300 per person per year** to employees of other firms, effective March 30, 2026 (was $100). **MSRB G-20** matched it: **$300** for FINRA-member dealers from June 1, 2026 (bank dealers and municipal advisors from December 1, 2026). The same $300 now applies to the FINRA non-cash compensation rules.\n• **Business entertainment** (rep attends) isn't counted as a gift but must not be so frequent or lavish as to look improper\n• **Political contributions (MSRB G-37)**: a municipal finance professional may give up to **$250 per election** to an official they can vote for. Above that, the firm faces a **2-year ban** on municipal business with that issuer."],
          ],
          q: [
            ["mc", "A rep learns he's been named in a lien. He must update his U4 within:", ["10 days", "30 days", "90 days", "Only at the next annual review"], 1, "Most U4 amendments are due within 30 days of learning of the reportable event."],
            ["mc", "A rep wants to sell real estate on weekends for commissions. She must:", ["Do nothing; it's not securities business", "Give her firm prior written notice", "Register with the SEC", "Get FINRA's written approval"], 1, "Rule 3270 requires prior written notice to the firm for outside business activities for compensation. Note: new Rule 3290 (effective October 25, 2027) will drop notice for non-investment-related activities, so answer by Rule 3270 until then."],
            ["mc", "As of late 2026, the most a FINRA member's rep may give an employee of another firm as gifts in a year, under Rule 3220, is:", ["$100", "$250", "$300", "$500"], 2, "FINRA raised the Rule 3220 limit from $100 to $300 effective March 30, 2026. MSRB Rule G-20 followed with the same $300 limit for FINRA-member dealers from June 1, 2026."],
            ["tf", "A municipal finance professional who gives $1,000 to the mayor's campaign can trigger a two-year ban on the firm's municipal business with that city.", true, "Exceeding the $250-per-election de minimis amount under MSRB G-37 triggers a two-year business ban."],
            ["mc", "A rep sells a private placement to a customer without telling his firm. This is:", ["An outside business activity only", "Selling away (an unapproved private securities transaction)", "Permitted if the customer is accredited", "Front running"], 1, "Private securities transactions require prior written notice, and approval if compensated. Doing it secretly is selling away."],
            ["fill", "When a rep leaves a firm, the firm must file Form ___ within 30 days.", ["U5", "U4", "CRS", "BD"], 0, "Form U5 reports the termination; the firm gives the rep a copy."],
            ["match", "Match the rule", [["Form U5", "Termination notice"], ["MSRB G-37", "Political contributions, $250 limit"], ["FINRA 3220", "Gifts, $300 per person per year"], ["Private securities transaction", "Prior written notice to the firm"]]],
          ],
        },
        {
          t: "Non-cash compensation, outside accounts & disclosures",
          teach: [
            ["Non-cash compensation", "**Non-cash compensation** is anything other than cash that a product sponsor (a fund company, insurer or issuer) gives a rep in connection with selling its products: gifts, trips, meals, training meetings.\n\nFINRA's non-cash compensation rules (Rules 2310, 2320, 2341 and 5110) generally allow only:\n• **Gifts up to $300** per person per year (raised from $100 with the gift rule in 2026), not tied to sales\n• An **occasional meal or ticket** that isn't so frequent or lavish as to look improper\n• **Training or education meetings** if the firm approves attendance, attendance isn't conditioned on sales, and the location fits the purpose\n\n**Sales contests** must be firm-run and based on **total production**, not on one sponsor's products."],
            ["Accounts at other firms (Rule 3210)", "A person associated with a broker-dealer may not open or hold an account at **another** broker-dealer or financial institution without the **employer's prior written consent**. The rep must also tell the other firm about the association, and the employer can ask for **duplicate confirmations and statements**.\n\nSome accounts are exempt, such as accounts limited to mutual funds or 529 plans, and since June 2026 **Trump accounts**."],
            ["Disclosures and reporting", "• **Rule 2263**: when a rep signs a Form U4, the firm must give a written explanation of the **arbitration** clause the rep is agreeing to\n• **Rule 2267**: once a year, firms tell customers in writing about **BrokerCheck** (its hotline and website)\n• **Rule 4530**: firms report certain events (like a rep being the subject of a written complaint involving theft, or being named in a securities lawsuit) within **30 days**, and send FINRA **quarterly** statistics on written customer complaints"],
          ],
          q: [
            ["mc", "A mutual fund company offers to fly a rep and her spouse to a resort for a weekend if she sells $1 million of its funds this quarter. Under FINRA's non-cash compensation rules this is:", ["Allowed if the firm approves", "Prohibited, because the trip is tied to sales of one sponsor's products", "Allowed if under $300 per person", "Allowed if the rep pays her own taxes"], 1, "Non-cash compensation can't be conditioned on selling a particular sponsor's products. Contests must be firm-run and based on total production."],
            ["fill", "In 2026, gifts allowed under FINRA's non-cash compensation rules are capped at $___ per person per year.", ["300", "100", "250", "500"], 0, "Regulatory Notice 26-05 raised the gift limit to $300 and applied it to Rules 2310, 2320, 2341 and 5110."],
            ["mc", "A registered rep wants to open a brokerage account at a different broker-dealer. Under Rule 3210 she needs:", ["Nothing; it's her personal money", "Her employer's prior written consent", "FINRA's written approval", "A notice to the SEC"], 1, "Rule 3210 requires the employing firm's prior written consent, and the employer may ask for duplicate statements."],
            ["tf", "FINRA Rule 2267 requires firms to tell customers about BrokerCheck in writing at least once a year.", true, "Rule 2267 requires annual written notice of the BrokerCheck hotline number and website, plus an investor brochure that includes it."],
            ["mc", "When a rep signs Form U4, the firm must give the rep a written explanation of:", ["Her commission schedule", "The arbitration clause she is agreeing to", "The firm's net capital", "Her CE schedule"], 1, "Rule 2263 requires disclosure of the predispute arbitration terms in the U4."],
            ["mc", "How often does a firm send FINRA statistical data on written customer complaints under Rule 4530?", ["Monthly", "Quarterly", "Annually", "Only when asked"], 1, "Statistical complaint data goes to FINRA quarterly; specified events are reported within 30 days."],
            ["match", "Match the FINRA rule to its requirement", [["Rule 3210", "Consent for accounts at other firms"], ["Rule 2263", "Arbitration disclosure at U4 signing"], ["Rule 2267", "Annual BrokerCheck notice"], ["Rule 4530", "Reporting events and complaint data"]]],
          ],
        },
      ],
    },
    // ───────────────────────── What's new in 2026 ─────────────────────────
    {
      t: "What's new in 2026",
      d: "Rule changes and new figures a 2026–2027 candidate should know",
      sec: "k3",
      co: false,
      lessons: [
        {
          t: "New FINRA rules for reps and the exam",
          teach: [
            ["Gifts: $100 becomes $300", "**FINRA Rule 3220** (Regulatory Notice 26-05): the gift limit rose from **$100 to $300** per person per year, effective **March 30, 2026**. Gifts are valued at cost (tickets at the higher of cost or face value), and items treated as \"de minimis\" must be substantially below $300. The same $300 applies to FINRA's non-cash compensation rules.\n\n**MSRB Rule G-20** followed: $300 for FINRA-member dealers from **June 1, 2026**, and for bank dealers and municipal advisors from **December 1, 2026**.\n\nPrep books printed before 2026 still say $100. If a question clearly describes current rules, answer $300."],
            ["Outside activities: Rule 3290", "The SEC approved **FINRA Rule 3290** (Outside Activities) on September 15, 2026. It **replaces Rules 3270 and 3280** on **October 25, 2027** (Regulatory Notice 26-20).\n\n• **Investment-related** outside activity: prior written notice to the firm, which assesses it and may impose conditions\n• **Outside securities transactions**: prior written notice; if the rep gets **selling compensation**, the firm must also **approve in writing**, record and supervise it\n• **Non-investment-related** activities (bartending, refereeing) no longer need to be reported\n\nUntil the effective date, and on exams built on the current outline, Rules 3270 and 3280 apply: notice for any outside work for pay."],
            ["Exam retakes and performance projections", "**Retake waits** (Regulatory Notice 26-18): starting **January 19, 2027**, a candidate who fails waits **15 days** after the first and second attempts (was 30) and **60 days** after a third or later failure within two years (was 180).\n\n**Projections in communications** (Regulatory Notice 26-24): from **February 1, 2027**, Rule 2210 lets firms show projected performance or targeted returns only under written procedures, with stated assumptions and risks, and only to investors who can analyze them independently. Mass-audience retail communications still may not project performance."],
          ],
          q: [
            ["mc", "A candidate fails the SIE for the first time on February 1, 2027. Under the amended FINRA rule, the earliest she can retake it is after waiting:", ["30 days", "15 days", "60 days", "180 days"], 1, "From January 19, 2027, the wait after a first or second failed attempt is 15 days (it was 30)."],
            ["mc", "Effective March 30, 2026, FINRA Rule 3220 limits gifts to an employee of another firm to:", ["$100 per person per year", "$300 per person per year", "$300 per gift with no annual cap", "$500 per person per year"], 1, "Regulatory Notice 26-05 raised the annual per-person gift limit from $100 to $300."],
            ["tf", "When FINRA Rule 3290 takes effect, a rep who bartends on weekends for pay will no longer need to report that job to her firm.", true, "Rule 3290 covers only investment-related outside activities and outside securities transactions; non-investment-related work is no longer reportable."],
            ["mc", "Under new Rule 3290, a rep who will be paid a commission for helping sell a private placement outside his firm must:", ["Only give oral notice", "Give prior written notice and get the firm's prior written approval", "Get FINRA's approval", "Do nothing if the buyers are accredited"], 1, "An outside securities transaction for selling compensation still needs prior written notice and written approval, and the firm must record and supervise it."],
            ["fill", "FINRA Rule 3290 replaces Rules 3270 and 3280 on October 25, ___.", ["2027", "2026", "2028", "2030"], 0, "Regulatory Notice 26-20 set the effective date of Rule 3290 as October 25, 2027."],
            ["tf", "Starting in 2027, a firm may put projected returns in a newspaper ad aimed at the general public as long as it states its assumptions.", false, "The Rule 2210 exception effective February 1, 2027 is limited to investors able to analyze the projection independently; general retail and mass-audience communications are still barred."],
            ["mc", "Under MSRB Rule G-20 as amended in 2026, a FINRA-member dealer's gift limit for municipal business is:", ["Still $100", "$300 starting June 1, 2026", "$250 per election", "Unlimited if recorded"], 1, "The MSRB conformed G-20 to FINRA's $300 limit, operative June 1, 2026 for FINRA-member dealers. The $250 figure is the G-37 political contribution limit."],
          ],
        },
        {
          t: "Trading, margin & privacy changes",
          teach: [
            ["Pattern day trading is gone", "FINRA replaced the **day trading margin rules** in Rule 4210 with **intraday margin standards** (Regulatory Notice 26-10, effective **June 4, 2026**; firms may phase in until **October 20, 2027**).\n\n• The **pattern day trader** label (4 or more day trades in 5 business days) and its **$25,000 minimum equity** are eliminated\n• Instead, a margin account must have enough equity to cover its **intraday** exposure. The firm calculates an **intraday margin deficit** on days with trades that use margin, and the customer must cover it promptly\n• A customer who habitually fails to cover deficits (one still open after the 5th business day) faces a **90-day restriction** on adding to short positions or debit balances\n\nThe regular rules are unchanged: Reg T 50% initial, the $2,000 minimum and maintenance margin. Older prep material still teaches the $25,000 rule, so watch for it."],
            ["Regulation S-P upgrade", "The SEC's 2024 amendments to **Regulation S-P** are now in force: larger firms from **December 3, 2025**, smaller firms from **June 3, 2026**.\n\n• A written **incident response program** to detect, respond to and recover from unauthorized access to customer information\n• Notify affected individuals **as soon as practicable, but not later than 30 days** after learning their sensitive information was or likely was accessed\n• **Service providers** must notify the firm within **72 hours** of a breach\n• The annual privacy notice can be skipped if the firm meets the FAST Act exception (it hasn't changed its sharing practices and shares only in ways that don't trigger an opt-out)"],
            ["Market structure dates", "• **T+1** regular-way settlement has applied since **May 28, 2024**\n• **Tick size and access fees** (Reg NMS amendments): a **half-penny ($0.005)** minimum quote increment for certain stocks priced $1.00 or more, and a lower access fee cap of **$0.001 per share**. The SEC delayed compliance to the **first business day of November 2027**.\n• **Treasury clearing**: eligible cash Treasury trades must be centrally cleared by **December 31, 2026**, and eligible repo trades by **June 30, 2027**"],
          ],
          q: [
            ["mc", "After FINRA's 2026 intraday margin amendments, what happened to the $25,000 minimum equity requirement for pattern day traders?", ["It rose to $50,000", "It was eliminated along with the pattern day trader designation", "It now applies to all margin accounts", "It applies only to options accounts"], 1, "Regulatory Notice 26-10 replaced the day trading margin rules in their entirety, including the pattern day trader test and the $25,000 minimum."],
            ["tf", "The intraday margin amendments also eliminated Regulation T's 50% initial margin requirement.", false, "Reg T is a Federal Reserve rule and is unchanged. FINRA's change replaced only the day trading margin provisions of Rule 4210."],
            ["mc", "Under amended Regulation S-P, a broker-dealer that learns customers' sensitive information was likely accessed without authorization must notify them:", ["Within 72 hours", "As soon as practicable, but not later than 30 days", "Within 90 days", "Only if the customer asks"], 1, "The customer notice deadline is as soon as practicable, no later than 30 days. The 72-hour deadline applies to service providers notifying the firm."],
            ["fill", "Under amended Regulation S-P, a firm's service provider must notify the firm of a breach within ___ hours.", ["72", "24", "48", "30"], 0, "Firms' service provider oversight must require notice to the firm as soon as possible, but no later than 72 hours."],
            ["mc", "The SEC's amended Regulation NMS sets a minimum quoting increment for certain stocks priced at $1.00 or more of:", ["$0.01", "$0.005", "$0.0001", "$0.05"], 1, "The 2024 amendments created a half-penny tick for qualifying NMS stocks; the SEC moved its compliance date to November 2027."],
            ["mc", "By what date must eligible cash-market Treasury trades be centrally cleared under the SEC's Treasury clearing rule?", ["December 31, 2025", "December 31, 2026", "June 30, 2027", "May 28, 2024"], 1, "The SEC set December 31, 2026 for eligible cash trades and June 30, 2027 for eligible repo trades."],
            ["match", "Match the change to its date", [["Intraday margin standards effective", "June 4, 2026"], ["Reg S-P compliance for smaller firms", "June 3, 2026"], ["Treasury repo clearing", "June 30, 2027"], ["T+1 settlement began", "May 28, 2024"]]],
          ],
        },
        {
          t: "2026 and 2027 account figures",
          teach: [
            ["Retirement plan limits", "IRS figures (IR-2026-136, announced November 12, 2026):\n\n• **IRA** contribution limit: **$7,500** for both **2026 and 2027**; catch-up at 50+: **$1,100** both years\n• **401(k), 403(b), 457** deferral limit: **$24,500 for 2026**, **$25,500 for 2027**\n• 401(k) catch-up at 50+: $8,000 for 2026, **$8,500** for 2027 (ages 60–63 get a higher catch-up of $11,750 in 2027)\n\nRMDs still generally start at age **73**."],
            ["ABLE, 529 and gift figures", "• **ABLE**: disability must begin **before age 46** (from January 1, 2026; was 26). The annual contribution limit is **$20,000 for 2026 and 2027**.\n• **529**: qualified K-12 expenses now include curriculum, books, tutoring and test fees, capped at **$20,000 a year** starting 2026 (was $10,000 of tuition). Recognized postsecondary **credential** programs also qualify.\n• **Annual gift tax exclusion**: **$19,000** per recipient for 2026, **$20,000** for 2027"],
            ["Trump accounts", "A **Trump account** is a new type of **IRA for children** created by the 2025 tax law.\n\n• Contributions began **July 4, 2026**; most contributors together may add up to **$5,000 a year**, and an employer up to $2,500 of that\n• The federal government deposits a one-time **$1,000** for eligible U.S.-citizen children born **2025 through 2028**\n• Money must be invested in mutual funds or ETFs tracking a U.S. stock index (such as the S&P 500)\n• Generally no withdrawals before the year the child turns **18**; after that it is treated like a traditional IRA"],
          ],
          q: [
            ["mc", "What is the IRA contribution limit for someone under age 50 in 2027?", ["$7,000", "$7,500", "$8,600", "$25,500"], 1, "The IRS kept the IRA limit at $7,500 for 2027, the same as 2026. $25,500 is the 2027 401(k) deferral limit."],
            ["mc", "A 55-year-old wants to make the maximum IRA contribution for 2026. She can put in:", ["$7,500", "$8,600", "$8,500", "$32,500"], 1, "$7,500 base limit plus the $1,100 catch-up for age 50 and older = $8,600."],
            ["fill", "For 2027, the 401(k) employee deferral limit is $___.", ["25,500", "24,500", "23,500", "34,000"], 0, "IR-2026-136 raised the limit from $24,500 in 2026 to $25,500 in 2027. $34,000 is the 2027 total for most workers 50 and older with catch-up."],
            ["mc", "Total contributions to one ABLE account in 2026 are generally limited to:", ["$19,000", "$20,000", "$15,000", "No limit"], 1, "The IRS set the 2026 ABLE annual limit at $20,000 (also $20,000 for 2027). Working beneficiaries may add extra from earnings."],
            ["tf", "Starting in 2026, a 529 plan can pay up to $20,000 a year of a beneficiary's qualified K-12 expenses tax-free.", true, "The 2025 tax law doubled the K-12 cap from $10,000 to $20,000 for years after 2025 and broadened it beyond tuition."],
            ["mc", "Which describes a Trump account?", ["A 529 plan for newborns", "An IRA for children, with up to $5,000 a year in contributions", "A taxable custodial account under UTMA", "A government bond for children"], 1, "Trump accounts are a new kind of IRA for children; contributions began July 4, 2026, with a $5,000 general annual limit."],
            ["match", "Match the 2027 figure", [["IRA limit", "$7,500"], ["401(k) deferral limit", "$25,500"], ["ABLE annual limit", "$20,000"], ["IRA catch-up (50+)", "$1,100"]]],
          ],
        },
      ],
    },
  ],
};
