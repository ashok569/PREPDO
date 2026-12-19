// PREPDO — presales-research-background.js
// CURRENT VERSION: BUILD 94.6 (19 Dec 2026). Newest entry first below.
// BUILD 94.6 | 2026-12-19: (1) OWNERSHIP AND HEADCOUNT CHECK: a new step searches specifically for an acquisition, merger, rebrand, delisting or change of parent
// (a missed takeover was found in a real report) and for every headcount figure with its source and date, shown as a range in the facts (sections 'Ownership change check'
// and 'Headcount'), plus a check of the named contact's current title and unit. (2) SOURCE QUALITY: filings, annual reports and the company's own site rank above
// press, and aggregator or profile sites are marked lower confidence and never relied on alone for headcount, ownership or leadership (evidence rule 17).
// (3) A 13th topic 'Stated Strategy & Latest Results' reads the CEO letter, strategy pages and latest results (with segment figures). (4) When the company website
// cannot be read, a 'Business profile' is built from public sources instead, and the line 'Add what you know about the company to this box' is no longer printed.
// (5) RELATIVE DATES: 'N days ago' and similar are turned into calendar dates in code, and the prompts carry today's date. (6) OPTIONAL DIVISION: when the
// salesperson names a division or business unit, division facts are kept apart from company-wide ones. (7) 'CHECK THESE' now comes from structured output that CODE
// filters: the same person under two names, rounded figures, different periods and different units are dropped, and every difference, sum and growth percentage is
// computed in code, never by the AI. (8) The research row now lists the finished topic names (structured_data.progress_labels) for the progress display.
// BUILD 94.5 | 2026-12-03: FIXES FROM THREE FRESH REPORTS (Metamorphick, Beratung, Physicswallah). (1) EMPTY LABELS: a label line ('Sponsored Initiatives:', 'Publicly Stated
// Initiatives:') with nothing under it is dropped. (2) ECHOED CHECKLISTS: when a topic found nothing, the AI sometimes lists what it looked for as bullets ('Shareholding structure
// or percentage ownership...', 'Any competitor overtaking the company'), which then showed as findings. A topic whose bullets all carry no figure, no date, no source, no bracket and no
// proper name is now treated as 'nothing found' and goes into the one 'Not found' line. (3) The consistency check no longer flags figures for different years, ranges for different
// years, or a time span stated as of different dates; it does flag a profit in one place and a loss in another for the same period.
// BUILD 94.4 | 2026-12-03: NARRATION FILTER NOW WORKS ON CITATION-SPLIT TEXT. Found by reproducing it: when the search's citations split a bullet, the
// bullet marker stood alone on its line ('-' then the text on the next line). The narration filter only counts lines of the form '- text' as
// bullets, so it found fewer than two and did nothing; the narration ('I have successfully verified...', 'I need to do one more search...',
// 'Let me search once more...') stayed in. Now bold marks are removed and lone bullet markers are joined to their text BEFORE the filter runs,
// and the filter runs a second time after the lines are joined.
// BUILD 94.2 | 2026-12-03: (1) The 'Check these' list keeps only its bullets: a stray 'NONE for other items...' paragraph the AI added after the
// bullets is removed, and the check no longer compares a figure about one person with a figure about another person or a group (it had flagged
// '23+ years' for one founder against '25+ years' for the other two). (2) Non-breaking and other odd space characters in the research text become
// ordinary spaces (they glued words together in the PDF).
// BUILD 94.1 | 2026-12-01: (1) CLAUSE-LEVEL INTERPRETATION STRIPPER: a trailing clause that only interprets a fact (', indicating a focus on ...',
// ', which suggests ...') is removed when it holds no figure; the stripper used to work on whole sentences only. (2) The consistency check now also
// flags (e) a filing date that does not fit the financial figures quoted (for example accounts last filed for March 2022 beside FY2025 revenue)
// and (f) a headcount that does not match the team counts listed.
// BUILD 94 | 2026-12-01: NARRATION AND FILLER. (1) A bullets-and-headings whitelist (dropNarration, run inside cleanTopicText): once a topic holds two
// or more bullets, a line of prose is kept only when it directly continues the bullet above it; prose before the first bullet, prose in its own
// paragraph, and any line that opens like narration ('Now let me...', 'Based on...', 'Unfortunately...') are dropped. This replaces guessing the next
// narration phrase. (2) Three new evidence rules: 14 (a named customer, client or partner only with a date and a source), 15 (report only your own
// topic, so a review is not repeated in the catch-all), 16 (headings and bullets only, no sentence about what you are doing).
// BUILD 93.2 | 2026-11-28: FIXES FROM THE SECOND BLOOM RUN (read in the PDF). (1) A bullet marker standing alone on a line is joined to the
// text on the next line, and bold marks are removed from research text: lines that began with bold text lost it in the PDF (the CEO's name,
// the 'Kedaara' heading, the CIN label). Headings inside a topic become a plain 'Label:' line. (2) Lines that were wrapped in italics
// (the 'Not found' list, 'Pages read', the 'Check these' note) vanished in the PDF; they are now plain text. (3) INTERPRETATION STRIPPER:
// sentences that only interpret ('Indicates supplier payment difficulties', 'Systemic cleanliness failures', 'signals exposure') are
// removed from research text; the sourced fact in front of them stays. (4) New evidence rules 10-13: no interpretation, one review is one
// review, nothing 'from the company's own website' unless the website profile says it, no filler such as 'range, exact figure proprietary'.
// (5) The 'Anything else' question must not repeat the other eleven. (6) The consistency check flags only two explicit conflicting values
// (and two different targets), says which is older, and writes plain text.
// BUILD 93.1 | 2026-11-28: FIXES FROM THE FIRST LIVE COMPARISON (Bloom). (1) The named-contact question is skipped when no contact
// name was given (it used to answer with a chat message that was counted as a finding); any reply that merely asks the user for
// information counts as 'nothing found'. (2) Tidier text: narration lines ('Based on my search...') and '---' marks are removed
// and citation line breaks are joined back into their bullet. (3) New evidence rules: a total or derived figure is reported
// only if a source states it (or shown as 'calculated' with its parts); the figure from the LATEST filing, not incorporation
// year, is the current one. (4) The specific-question step now has the same 'latest figure wins', 'no derived totals' and
// 'sources differ' rules. (5) Questions widened: subsidiaries and group companies, latest paid-up capital with its filing
// date, investor board nominees, target cities and customer segments, named corporate clients. (6) CONSISTENCY CHECK: one small
// extra AI call reads the finished facts and lists possible inconsistencies under 'Check these' (same item with two values,
// totals that do not match the rounds listed, a person with conflicting roles). It only quotes the facts, never adds or
// deletes any, and is stored in structured_data.consistency_check.
// BUILD 93 | 2026-11-28: THE 12 QUESTIONS REBUILT + COUNTRY SOURCES. (1) New 12 questions (recent developments, ownership
// and funding history, registry and financials, market position and where it is losing ground, leadership, management's own
// statements of gaps, operational pain points, people signals, existing solutions in the seller's area, named contact,
// customers and recognition, anything else). Facts only: every item dated and sourced. (2) Common evidence rules sent with
// every question: two searches with different purposes (the company's own statements, then an independent source), later
// figures supersede earlier ones and the date is stated, single-source claims are marked, every known name of the company
// is searched, nothing found is stated, identity is verified. (3) The country chosen for the prospect selects a source
// list (country-sources.json: newspapers, registry, regulator, trade press) that is given to the search as where to look
// first; a country with no list uses open search. (4) Question 9 uses the seller's own area from their organisation
// profile (nothing hard-wired to one seller). The country is stored with the research (structured_data.country).
// BUILD 92b | 2026-11-28: THE 'SOMETHING SPECIFIC YOU NEED RESEARCHED' BOX NOW WORKS. It was stored and passed here but
// never read (the promised 13th topic was never built), so it was silently dropped. It now runs as its own research step
// after the 12 topics: answers exactly what was asked, about whoever is named (not forced onto the prospect company),
// confirms identity from at least two sources, keeps to professional/public business facts, checks the named party's link
// to the prospect, treats anything the salesperson typed as a lead to verify, and ALWAYS appears in the facts as
// "Your specific question: ...", with findings or "nothing found". It never counts toward the not-enough-data rule.
// BUILD 92 | 2026-11-27: FILING CHECK. When the company number (CIN) is known, the company is unlisted (CIN starts
// with U) and the registry topic did NOT return real filing or financial facts, the function opens the company's
// public summary page on Zauba Corp and Tofler (by CIN), checks the page really shows that CIN, and has the page text
// read into: status, last AGM, last balance sheet filed, paid-up capital. Three outcomes only: CURRENT (filings seen
// and up to date), CAUTION (the page itself shows non-compliant / struck off / balance sheet older than 20 months),
// UNCHECKED (could not be read or not shown; says so and never claims a default). A CAUTION is put first in the facts
// and is shown as a banner on the plan. Never run on a retry; it costs one small AI call only when it runs.
// BUILD 91c | 2026-11-27: first live test showed topics that said "Nothing specific found" but wrapped it in a
// long explanation were still shown as sections (and could name other companies such as Groww). Any topic containing
// that sentence is now classed as nothing found and goes into the one "Not found" line. Also tidies stray bullet
// and bracket line breaks left by citations.
// BUILD 91b | 2026-11-27: NOT-ENOUGH-DATA RULE. Each topic is classified: confirmed / nothing found / could not
// verify. The research counts as sufficient only if the company website was actually read OR at least 4 topics are
// confirmed. Otherwise NO report is produced: the run is closed with error_message INSUFFICIENT_DATA, the research
// credits are returned (first 2 such outcomes per prospect per 24 h), and the screen asks the user to re-check the
// website, paste text from it, or write their own facts. Never lists look-alike companies. The website is tried with
// an automatic second attempt (with/without www, https/http). A pasted site text (site_text) counts as the website.
// BUILD 91 | 2026-11-26: WEBSITE FIRST. Before the 12 topics run, the function now opens the company's own
// website itself (home page plus up to 3 About / Contact / policy pages, which is where the registration
// number (CIN) usually sits), reads the text, and writes a short verified company profile from it. That
// profile is the identity anchor for every topic: a search result now counts as this company if it matches
// the legal name, CIN, brand, place or domain read from the site. Each topic gets 2 searches (was 1), and is
// given the CIN found on the site or typed in Notes, plus the typed Notes. If the site cannot be read, the
// facts say so plainly instead of silently returning "could not verify" for everything.
// BUILD 90 | 2026-11-22: writes progress_done / progress_total (migration_v29.sql) as each topic finishes.
// BUILD 2 | 2026-09-11
// Real gap fixed, per direct feedback: a genuinely failed topic
// previously required the USER to click "Retry Failed Topics" as the
// first response to any failure — that should be the last resort, not
// the default. Added an automatic final retry pass here, after both
// batches complete: any topic still marked ok:false gets one more
// full attempt automatically (broadened beyond just 429s — any error
// type gets this second chance), before the user ever sees the
// research result at all. The manual retry button in app.html now
// only appears in the genuinely rare case something is still failing
// after this automatic pass too.
//
// BUILD 1 | 2026-09-11
// New file. Converts the 12-topic research step from synchronous to
// the same async start/background/poll pattern already used
// everywhere else (Presales Prep generation, Meeting Analysis,
// Gleaner, Roleplay Debrief) — a real, needed change once topic count
// grew from 4 to 12, since a single synchronous call waiting on 12
// parallel web-search-backed calls carries real risk of exceeding
// Netlify's synchronous execution ceiling, the same category of risk
// already hit twice today at the token-budget layer, just at the
// transport layer instead.
//
// Two real additions on top of the existing 12-topic logic (unchanged
// from presales-research.js Build 9 — same topics, same identity-
// verification guardrail, same website-parsing):
//
// 1. Batched execution, 6 + 6, not all 12 at once — a deliberate
//    hedge against Anthropic's per-minute request-rate limits (real,
//    tiered, confirmed via direct lookup — not something to assume
//    away). Batch 1 covers the foundational topics; batch 2 the
//    harder-to-find, more specific ones, so the "digging deeper"
//    framing the frontend shows when batch 2 starts is honestly true,
//    not just decorative.
//
// 2. Automatic 429 detection and retry, per topic, with exponential
//    backoff (2s, then 4s) BEFORE a topic is ever marked failed —
//    detected defensively off the error message text rather than an
//    assumed error-object shape, since that's not something this file
//    can verify with certainty. This is the primary defense against
//    rate-limit bursts; batching is the secondary one.
//
// Genuinely failed topics (after retries exhausted) are stored
// individually, tagged ok:false — presales-research.js (repurposed
// into a synchronous 'retry-topics' action) can retry just those,
// merging results back in without touching anything that already
// succeeded. Tested directly: the merge-only-failed-topics logic
// leaves successful topics byte-identical, only replaces what's
// actually being retried.

const { getMemberFromSession, callClaude, extractText, logApiUsage, supaGet, supaPatch, respond, handleOptions } = require('./_lib.js');
const { refund, PRICES } = require('./_access.js');

// BUILD 93: the 12 research questions, rebuilt. Facts only (what, when, source); no interpretation here - that is
// the analysis stage. {SELLER_AREA} is filled from the salesperson's own organisation (set by their MD), so nothing
// is hard-wired to one seller.
const TOPICS_BATCH_1 = [
  {
    key: 'recent',
    label: 'Recent Developments & Stated Plans',
    focus: 'what has happened at this company in the last 12 months (announcements, launches, expansions, closures, acquisitions, contracts won or lost, restructuring, leadership changes) AND what the company or its leaders have publicly said they plan next (targets, new sites, new products, target cities, segments or customer types, stated priorities). For every item give the date and the source'
  },
  {
    key: 'ownership',
    label: 'Ownership, Investors & Funding History',
    focus: 'who owns this company, and whether that has changed: any acquisition, takeover, merger, rebrand or name change, delisting or sale of a controlling stake, with its date. Then promoters or founders, major shareholders and investors, each funding round or stake sale with its date, amount and percentage where published, and any later change (a later round usually supersedes an earlier percentage, so look for the latest figure and say which date it is as of). Also name any parent, holding or group company, and the board directors or observers each investor has nominated. Report only what a source states'
  },
  {
    key: 'registry_financials',
    label: 'Corporate Registry & Precise Financials',
    focus: 'corporate registry information and precise financial data for this company: legal name, registration number, incorporation date, registered address, directors, subsidiaries and group companies, the LATEST paid-up capital as per the most recent filing (with its date, not the figure at incorporation), and revenue, profit, net worth and borrowings by year as filed or reported. Search the official registry and regulator for the company\'s country first, then business-data sites and the business press. Report standalone and consolidated figures separately if both exist, and state the financial year for every figure'
  },
  {
    key: 'market',
    label: 'Market Position, Competition & Where It Is Losing Ground',
    focus: 'where this company stands against named competitors (size, share, rank, growth rate) and any evidence it is losing ground: falling share or sales, lost customers or contracts, margin pressure, a competitor overtaking it, negative analyst or press commentary. Name the competitors and give dates and sources'
  },
  {
    key: 'leadership',
    label: 'Leadership & Decision-Makers',
    focus: 'the people who lead this company: founders, CEO/MD, and the heads of the functions relevant to a purchase like this, with tenure, background and any recent changes. State which named person publicly owns or sponsors initiatives relevant to this meeting (for example a transformation, training, or technology programme). Do NOT guess who approves purchases; report only what is publicly stated'
  },
  {
    key: 'named_gaps',
    label: "Management's Own Statements About Internal Gaps",
    focus: 'where this company\'s own leaders have publicly acknowledged an internal gap or difficulty (execution, accountability, delegation, speed of decisions, capability, hiring, culture), in investor calls, annual reports, interviews, speeches or posts. Quote or closely paraphrase, naming the speaker, date and source. For a small or private company with no investor calls, use interviews, local press and trade-body statements instead'
  }
];

const TOPICS_BATCH_2 = [
  {
    key: 'operational_pain',
    label: 'Operational & Execution Pain Points',
    focus: 'specific, evidenced signs of operational or execution difficulty: project delays, cost or schedule overruns, quality or delivery problems, customer complaints, regulatory notices, labour or supply problems, or analyst commentary on execution risk. Search for this directly and specifically, not by inference from other topics. Each item needs a date and a source; a general characterisation without evidence does not count. Report each customer review as one review (platform, property, date or \'undated, single review\'), never as a pattern'
  },
  {
    key: 'people',
    label: 'People & Workforce Signals',
    focus: 'workforce facts: approximate headcount and its direction, current hiring (what roles, how many, which locations), layoffs, attrition or leadership exits, employer-review ratings and recurring themes, and any statements about skills or capability shortages. Give dates and sources'
  },
  {
    key: 'existing_solutions',
    label: 'Existing Solutions in the Seller\'s Area',
    focus: 'what this company already uses or runs in this area: {SELLER_AREA}. Look for named programmes, vendors, partners, platforms, academies or recent launches the company has publicly described, with dates and sources. Say plainly if nothing is public'
  },
  {
    key: 'named_contact',
    label: 'About the Named Contact',
    focus: 'the specific named contact for this meeting: professional background, current role and tenure, public profile, awards or recognition they personally received, and what their own public activity (talks, posts, articles) shows about their stated focus. If the person cannot be identified with confidence, say so and do not substitute anyone else'
  },
  {
    key: 'named_customers',
    label: 'Customers, Partners & Recognition',
    focus: 'customers, clients (including named corporate clients), partners and distributors this company publicly names, and awards, certifications, rankings or recognition the company has received in the last 2-3 years, each with date and source'
  },
  {
    key: 'strategy_results',
    label: 'Stated Strategy & Latest Results',
    focus: 'the company\'s OWN published statements of its goals and its latest results: read the CEO or chairman letter, the strategy section of the latest annual report, and the latest results presentation or press release. Report (a) the strategic objectives or priorities exactly as the company states them (quote closely, with the document and year), (b) named programmes or initiatives it says it is running (for example quality, key-account, digital or people programmes), (c) the latest quarterly or half-year results with segment figures and margins, and the segment the meeting contact works in if a division is named, and (d) any target the company states that its own latest results fall short of, showing both figures. If the company is private or small and publishes none of this, say so plainly. Every item needs the document or source, and its date'
  },
  {
    key: 'catch_all',
    label: 'Anything Else Worth Knowing',
    focus: 'anything else a salesperson would genuinely want to know before this meeting that the other twelve areas do not cover and that is not a repeat of them: for example customer-facing technical or service teams, critical scarce skills, an unusual business model, pending litigation, regulatory exposure, or a recent crisis. Do NOT repeat any ownership, funding, financial, leadership, customer, workforce, strategy or plan fact that the other twelve areas already cover; report only what is new. Say plainly if there is nothing further'
  }
];

const ALL_TOPICS = [...TOPICS_BATCH_1, ...TOPICS_BATCH_2];

// ---------- BUILD 93: country source lists and the seller's own area ----------
let COUNTRY_SOURCES = {};
try { COUNTRY_SOURCES = require('./country-sources.json'); } catch (e) { COUNTRY_SOURCES = {}; }

// Text telling the search where to look first for this country. '' when no country or no list (open search).
function countrySourceBlock(country) {
  const c = String(country || '').trim();
  if (!c) return '';
  const e = COUNTRY_SOURCES[c];
  if (!e) return `\n\nCountry of the prospect: ${c}. No source list is held for it: use open search, and prefer the official company registry and the leading local business press.`;
  const bits = [];
  if (e.registry) bits.push(`Official registry / regulator / exchange: ${e.registry}`);
  if (e.papers) bits.push(`Business press: ${e.papers}`);
  if (e.trade) bits.push(`Trade press: ${e.trade}`);
  return `\n\nCountry of the prospect: ${c}. WHERE TO LOOK FIRST (a starting list, not a limit; some entries may be out of date, so use what works and ignore what does not):\n${bits.join('\n')}${e.notes ? `\nAccess notes: ${String(e.notes).slice(0, 400)}` : ''}`;
}

const DEFAULT_SELLER_AREA = 'leadership, management and sales-effectiveness training, coaching and development programmes';
// What the seller sells, taken from their own organisation profile (supplied by their MD). Never hard-wired.
function sellerAreaFor(member) {
  try {
    const txt = member && member.org_context_research ? String(member.org_context_research).replace(/\s+/g, ' ').trim() : '';
    if (txt && member.selling_company_name) return `${member.selling_company_name} sells: ${txt.slice(0, 450)}`;
  } catch (e) { /* fall through */ }
  return DEFAULT_SELLER_AREA;
}

const EVIDENCE_RULES = `EVIDENCE RULES (apply to every fact you report):
1. FACTS ONLY. Say what, when and according to whom. Do not interpret, speculate, give opinions or sales advice.
2. Every item carries a date (month and year at least) and a source name. If a date is not shown, write "date not stated".
3. SEARCH TWICE WITH DIFFERENT PURPOSES: first the company's own statements and the official sources; then an independent source (business press, regulator, registry, trade press). Prefer the sources listed under the country when given.
4. If a later figure or event replaces an earlier one (a new funding round, a revised stake, a new CEO), report the LATEST and say it is as of its date. Do not report an older figure as current.
5. Mark a claim "(single source)" when only one source states it, and "(sources differ)" with both values when they disagree.
6. Search under EVERY name the company is known by (legal name, brand, former name, parent or group name) found on the website or in your searches.
7. TOTALS AND DERIVED FIGURES: report a total, percentage or conclusion (for example 'total raised', 'majority stake') only if a source states it. If you add figures yourself, show the parts and mark the result 'calculated'. Never present your own sum as a sourced fact.
8. CURRENT FIGURES: use the figure from the most recent filing or report and give its year or date. A figure from the year of incorporation is not the current one.
9. If nothing is found, say so plainly using the required sentence; never fill space with generic statements.
10. NO INTERPRETATION. After a fact and its source, stop. Do not add a sentence saying what it indicates, suggests, signals or means, and do not add a label such as 'systemic', 'critical' or 'a quality issue'. The salesperson draws the conclusions.
11. REVIEWS AND COMPLAINTS: report each as one review, with the platform, the property and the date (or 'undated, single review'). Never describe a few reviews as a pattern, a trend or 'systemic'.
12. Write '(from the company's own website)' only for something that appears in the VERIFIED FROM THE COMPANY'S OWN WEBSITE block. Anything else carries its real source.
13. If an exact figure is not available, leave the item out. Do not write ranges, 'exact figure proprietary', 'behind paywall' or similar filler.
14. NAMED CUSTOMERS, CLIENTS AND PARTNERS: report one only with a date and a source naming that relationship. A client or partner mentioned with no date and no source is left out.
15. Report only what belongs to YOUR topic. Do not repeat items that obviously belong to another area (a review belongs to the reviews topic only).
16. Reply with the headings and bullets only. No sentence about what you are doing or about to search for, no introduction and no closing remarks.
17. SOURCE QUALITY: prefer, in this order, (a) filings, annual reports and the company's results documents, (b) the company's own site and releases, (c) regulators, exchanges and the established business press, (d) trade press. Figures from aggregator and profile sites (Tracxn, Revelio, ZoomInfo, ContactOut, Crunchbase, Glassdoor, LinkedIn estimates, similar sites) are lower confidence: mark them '(aggregator estimate)' and never rely on them alone for headcount, ownership or leadership; if a higher-quality source disagrees, report the higher-quality figure first and the other as '(sources differ)'.
18. NO RELATIVE DATES: never write '156 days ago', 'last month', 'recently' or 'a few weeks ago'. Write the calendar date, or the month and year. Today's date is given in the request.
19. DIVISION: if the request names a division or business unit, report facts about that division separately and label them with its name. Never present company-wide or group figures as if they belonged to the division. If the division's own figures are not public, say so plainly.`;


function parseWebsites(company_website) {
  if (!company_website) return [];
  return company_website.split(',').map((w) => w.trim()).filter((w) => w.length > 0);
}

// Defensive detection — off the error message text, not an assumed
// error-object shape, since this file can't verify _lib.js's exact
// internals with certainty. Tested directly against 5 realistic
// message variants before shipping.
function is429Error(err) {
  const msg = (err && err.message) || '';
  return /429|rate.?limit|too many requests/i.test(msg);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}


// ---------- BUILD 91b: classify what a topic actually returned ----------
const UNVERIFIED_RE = /could not verify information about the specific company/i;
const NOTHING_RE = /nothing specific found on this topic/i;
// BUILD 93.1: a reply that only asks the user for information is not a finding.
const ASKING_RE = /(could you please provide|you haven'?t provided|please provide (the|their|a)|i need (to identify|more information|the (name|contact)))/i;
// BUILD 93.2: sentences that only interpret a fact (not a fact themselves) are removed; the sourced fact in front of them stays.
const INTERP_RE = /\b(indicat\w*|suggest\w*|signal\w*|impl(?:y|ies|ied)|systemic|critical (?:operational|failure)|potential (?:for|revenue)|may (?:indicate|flag|point|suggest)|could (?:indicate|signal|suggest)|likely|competitive differentiator|exposure|friction|complexity|dilution|trajectory|milestone|raises? (?:the )?question|execution problems?|quality[- ]control issue)\b/i;
// BUILD 94.1: trailing interpretation clauses, e.g. ', indicating a focus on Reliability-Centered Maintenance'. Removed only when the clause holds no digit.
const INTERP_CLAUSE_RE = /,\s*(?:indicating|suggesting|signall?ing|implying|reflecting|highlighting|demonstrating|pointing to|underscoring|showing (?:a|an|the) (?:focus|commitment|strong|growing|clear)|which (?:indicates|suggests|signals|implies|reflects|highlights|demonstrates|points to|shows (?:a|an|the) (?:focus|commitment|strong|growing|clear)))\b[^.;\n(]*?(?=\s*(?:\(|[.;]|$))/gi;
function stripInterpClauses(line) {
  return String(line).replace(INTERP_CLAUSE_RE, (m) => (/\d/.test(m) ? m : '')).replace(/\s+([.;])/g, '$1');
}
function stripInterpretation(line) {
  if (!/\S/.test(line)) return line;
  line = stripInterpClauses(line);
  const m = line.match(/^(\s*(?:[•\-*]\s+|\d+[.)]\s+)?)([\s\S]*)$/);
  const lead = m[1]; const body = m[2];
  const parts = body.split(/(?<=[.!?])\s+(?=[A-Z])/);
  if (parts.length < 2) return line;
  const kept = [parts[0]];
  for (let i = 1; i < parts.length; i++) {
    const sent = parts[i];
    const prev = parts[i - 1];
    const words = sent.trim().split(/\s+/).length;
    const afterCitation = /[)\]]\.?\s*$/.test(prev.trim()) || /\(\s*[^)]*\)\.?\s*$/.test(prev.trim());
    const hasDigit = /\d/.test(sent);
    const startsPronoun = /^(This|That|These|It|Note:)\b/.test(sent.trim());
    const interp = INTERP_RE.test(sent) && (!hasDigit || startsPronoun);
    const shortLabel = afterCitation && words <= 8 && !hasDigit && !/["“]/.test(sent) && !/\s[A-Z]/.test(sent.trim().replace(/^\S+\s/, ' '));
    if (interp || shortLabel) continue;
    kept.push(sent);
  }
  return lead + kept.join(' ');
}
// BUILD 94: bullets-and-headings whitelist. The model sometimes narrates ('Now let me search...', 'Based on multiple sources, here are...').
// Listing narration phrases always misses the next wording, so the structure is used instead: once a topic holds two or more bullets,
// a line of prose is kept only when it directly continues the bullet above it (a bullet split by citation markup). Prose before the first
// bullet, prose in its own paragraph, and any line that opens like narration are dropped.
const NARR_START_RE = /^\s*(now|next|first|then|let me|let's|i('ll| will| need| should| am| have| found| can| could| now)|based on|here (are|is)|looking at|searching|unfortunately|given (that|the)|after (searching|reviewing|conducting)|this (search|research)|the search (results|returned|did)|to (investigate|find|verify|answer)|i was)\b/i;
function dropNarration(t) {
  const lines = String(t || '').split('\n');
  const isBullet = (l) => /^\s*([•\-*]|\d+[.)])\s+\S/.test(l);
  if (lines.filter(isBullet).length < 2) return String(t || '');
  const out = []; let prevBlank = true; let prevKept = false;
  for (const ln of lines) {
    if (!ln.trim()) { out.push(''); prevBlank = true; prevKept = false; continue; }
    if (isBullet(ln) || /^\s*#{1,6}\s/.test(ln) || /^\s*\|/.test(ln) || /^\s*-{3,}\s*[•\-*]/.test(ln)) { out.push(ln); prevBlank = false; prevKept = true; continue; }
    const words = ln.trim().split(/\s+/).length;
    if (/^[^.!?]{1,80}:\s*$/.test(ln.trim()) && words <= 9 && !NARR_START_RE.test(ln)) { out.push(ln); prevBlank = false; prevKept = true; continue; } // a short 'Label:' line
    if (!prevBlank && prevKept && !NARR_START_RE.test(ln)) { out.push(ln); continue; } // continuation of the bullet above
    prevBlank = true; prevKept = false; // dropped narration
  }
  return out.join('\n');
}
// BUILD 94.2: non-breaking and other unusual spaces become ordinary spaces.

// BUILD 94.6: 'N days/weeks/months/years ago' is meaningless once a report is saved. Turn it into a calendar date, worked out in code.
const REL_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const REL_WORDS = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
function relativeToDates(text, now) {
  const base = now instanceof Date ? now : new Date();
  return String(text || '').replace(/(^|[\s(,;])(?:(?:about|around|roughly|nearly|almost|over|more than)\s+)?(\d{1,3}|an?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s+(day|week|month|year)s?\s+ago\b/gi, (m, lead, n, unit) => {
    const num = /^\d+$/.test(n) ? parseInt(n, 10) : REL_WORDS[String(n).toLowerCase()];
    if (!num) return m;
    const d = new Date(base.getTime());
    const u = String(unit).toLowerCase();
    if (u === 'day') d.setUTCDate(d.getUTCDate() - num);
    else if (u === 'week') d.setUTCDate(d.getUTCDate() - 7 * num);
    else if (u === 'month') d.setUTCMonth(d.getUTCMonth() - num);
    else d.setUTCFullYear(d.getUTCFullYear() - num);
    const label = (u === 'day' && num <= 60) ? `${d.getUTCDate()} ${REL_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}` : `${REL_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    return lead + 'about ' + label;
  });
}
function todayIso() { return new Date().toISOString().slice(0, 10); }
function fixSpaces(t) { return String(t || '').replace(/[\u00A0\u1680\u2000-\u200B\u202F\u205F\u3000]/g, ' '); }
// BUILD 94.2: keep only the bullet lines (and their wrapped continuation lines) of the consistency list.
function onlyBullets(t) {
  const out = []; let inBullet = false;
  String(t || '').split('\n').forEach((ln) => {
    if (!ln.trim()) { inBullet = false; return; }
    if (/^\s*[-•*]\s+\S/.test(ln)) { inBullet = true; out.push(ln); return; }
    if (/^\s*NONE\b/i.test(ln)) { inBullet = false; return; }
    if (inBullet) out.push(ln);
  });
  return out.join('\n').trim();
}
// BUILD 94.5: a 'Label:' line with nothing under it (the last line, or followed only by another label) is removed.
function dropEmptyLabels(t) {
  const isLabel = (ln) => /^[^•\-*\s#|][^\n]{0,90}:\s*$/.test(ln.trim()) && !/^\s*[•\-*]/.test(ln);
  let lines = String(t || '').split('\n');
  for (let pass = 0; pass < 3; pass++) {
    const kept = [];
    for (let i = 0; i < lines.length; i++) {
      if (isLabel(lines[i])) {
        let j = i + 1;
        while (j < lines.length && !lines[j].trim()) j++;
        if (j >= lines.length || isLabel(lines[j])) continue;
      }
      kept.push(lines[i]);
    }
    if (kept.length === lines.length) break;
    lines = kept;
  }
  return lines.join('\n');
}
// BUILD 94.5: bullets that are only a list of what was looked for ('Funding rounds with dates, amounts or investment percentages') are not findings:
// three or more bullets, none with a figure, a bracket, a link, or a proper name inside the sentence.
function isEchoedChecklist(text) {
  const lines = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean);
  const bullets = lines.filter((l) => /^[•\-*]\s+\S/.test(l));
  if (bullets.length < 3) return false;
  const others = lines.filter((l) => !/^[•\-*]\s+\S/.test(l) && !/^[^•\-*\s#|][^\n]{0,90}:$/.test(l));
  if (others.length) return false;
  return bullets.every((b) => {
    const x = b.replace(/^[•\-*]\s+/, '');
    if (x.length > 160) return false;
    if (/\d|\(|https?:|@|"|“|;\s*[A-Z]/.test(x)) return false;
    if (/(?:[a-z,]\s)[A-Z][a-zA-Z]+/.test(x)) return false; // a capitalised name in the middle of the sentence
    if (/\b(?:per|according to|reported|states?|stated|confirmed)\b/i.test(x)) return false;
    return true;
  });
}
function cleanTopicText(t) {
  t = fixSpaces(t);
  // Drop the model's narration lines ("I'll search for ...", "Based on my search, here are...") that sit before the facts.
  let out = String(t || '').split('\n').filter((ln) => !/^\s*(I'll|I will|Let me)\s+(search|look|find|check|research)/i.test(ln) && !/^\s*(Based on (my|the) (search|research|verified)|Here (are|is) (the|my) (key |confirmed )?(findings|facts|results|information))\b/i.test(ln) && !/^\s*-{3,}\s*$/.test(ln)).join('\n');
  out = out.replace(/^(\s*)-{3,}\s*(?=[•\-*])/gm, '$1');
  // BUILD 94.4: bold marks and lone bullet markers are fixed BEFORE the narration filter, so it can count the bullets (it saw '-' on its own line and found none).
  out = out.replace(/\*\*/g, '');
  out = out.replace(/^([ \t]*[•\-*])[ \t]*\n+(?=[ \t]*\S)/gm, '$1 ');
  // a narration sentence run straight into the first bullet ('...Vishal.- Director since...') is split so the filter can see both
  out = out.split('\n').map((ln) => { const g = ln.match(/^([^•\-*\s][^\n]*?[.:!])\s*([-•*]\s+\S[\s\S]*)$/); return g && NARR_START_RE.test(g[1]) ? g[1] + '\n' + g[2] : ln; }).join('\n');
  out = dropNarration(out);
  // BUILD 93.2: headings inside a topic become plain 'Label:' lines.
  out = out.replace(/^[ \t]*#{1,6}[ \t]+([^\n]*?)[ \t]*:?[ \t]*$/gm, '$1:');
  // BUILD 93.2: a bullet marker standing alone on its line belongs to the next non-empty line.
  out = out.replace(/^([ \t]*[•\-*])[ \t]*\n+(?=[ \t]*\S)/gm, '$1 ');
  // Citation markup splits a bullet over several lines: join a continuation line back onto its bullet.
  const lines = out.split('\n'); const joined = [];
  for (const ln of lines) {
    if (!ln.trim()) { joined.push(''); continue; }
    const prev = joined.length ? joined[joined.length - 1] : '';
    const startsNew = /^\s*([•\-*]\s|#{1,6}\s|\d+[.)]\s|\|)/.test(ln);
    if (prev && prev.trim() && /^\s*[;,.)]/.test(ln)) joined[joined.length - 1] = prev.replace(/\s+$/, '') + ln.trim();
    else if (!startsNew && prev && /^\s*([•\-*]\s)/.test(prev)) joined[joined.length - 1] = prev.replace(/\s+$/, '') + ' ' + ln.trim();
    else if (!startsNew && prev && !/^\s*#{1,6}\s/.test(prev) && prev.trim() && !/[.:!?)]\s*$/.test(prev)) joined[joined.length - 1] = prev.replace(/\s+$/, '') + ' ' + ln.trim();
    else joined.push(ln);
  }
  out = dropNarration(joined.join('\n')); // BUILD 94.4: second pass, now that split bullets are whole
  out = out.split('\n').map(stripInterpretation).join('\n').replace(/[ \t]+([,;.])/g, '$1');
  out = dropEmptyLabels(out); // BUILD 94.5
  out = relativeToDates(out); // BUILD 94.6
  return out.replace(/\n{3,}/g, '\n\n').trim();
}
// 'confirmed' | 'nothing' | 'unverified' | 'failed'
function classifyTopic(sec) {
  if (!sec || !sec.ok) return 'failed';
  const t = String(sec.text || '');
  if (UNVERIFIED_RE.test(t)) return 'unverified';
  // The research is told to answer ONLY with that sentence; if it appears at all, the topic has no findings,
  // however much narration surrounds it (the narration is not a finding and may mention other companies).
  if (NOTHING_RE.test(t)) return 'nothing';
  if (ASKING_RE.test(t)) return 'nothing';
  if (t.replace(/\s+/g, ' ').trim().length < 25) return 'nothing';
  if (isEchoedChecklist(t)) return 'nothing'; // BUILD 94.5
  return 'confirmed';
}

// ---------- BUILD 91: read the company's own website ----------
const CIN_RE = /\b[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}\b/g;
const GSTIN_RE = /\b\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]\b/g;

// Only plain public http(s) sites; never localhost, private or internal addresses.
function isSafeSiteUrl(u) {
  try {
    const url = new URL(u);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return false;
    const h = url.hostname.toLowerCase();
    if (!h.includes('.') || h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal')) return false;
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) return false;
    if (h.includes(':') || h.startsWith('[')) return false;
    return true;
  } catch (e) { return false; }
}

function normaliseSiteUrl(w) {
  let u = String(w || '').trim();
  if (!u) return null;
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  return isSafeSiteUrl(u) ? u : null;
}

async function fetchPageHtml(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PREPDO-research/1.0; +https://prepdo.netlify.app)',
        'Accept': 'text/html,application/xhtml+xml'
      }
    });
    if (!res.ok) return { ok: false, error: 'HTTP ' + res.status };
    const ct = String(res.headers.get('content-type') || '');
    if (ct && !/html|text/i.test(ct)) return { ok: false, error: 'not a web page (' + ct.slice(0, 40) + ')' };
    const raw = await res.text();
    // The final address after redirects, and a safety re-check on it.
    const finalUrl = res.url || url;
    if (!isSafeSiteUrl(finalUrl)) return { ok: false, error: 'redirected to a non-public address' };
    return { ok: true, html: raw.slice(0, 700000), url: finalUrl };
  } catch (err) {
    return { ok: false, error: err.name === 'AbortError' ? 'timed out' : String(err.message || err).slice(0, 80) };
  } finally {
    clearTimeout(timer);
  }
}

function decodeEntities(t) {
  return t
    .replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'").replace(/&copy;/gi, '©')
    .replace(/&#(\d+);/g, (m, n) => { try { return String.fromCodePoint(Number(n)); } catch (e) { return ' '; } });
}

function htmlToText(html) {
  let h = String(html || '');
  const title = (h.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '';
  const desc = (h.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || [])[1] || '';
  h = h.replace(/<!--[\s\S]*?-->/g, ' ')
       .replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, ' ')
       .replace(/<\/(p|div|li|tr|h[1-6]|section|footer|header|br)>/gi, '\n')
       .replace(/<br\s*\/?>/gi, '\n')
       .replace(/<[^>]+>/g, ' ');
  h = decodeEntities(h).replace(/[ \t\r\f\v]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
  const head = [title && 'Page title: ' + decodeEntities(title).trim(), desc && 'Description: ' + decodeEntities(desc).trim()].filter(Boolean).join('\n');
  return (head ? head + '\n' : '') + h;
}

function pickSubpages(html, baseUrl, max = 3) {
  let base;
  try { base = new URL(baseUrl); } catch (e) { return []; }
  const found = [];
  const seen = new Set([base.href.replace(/#.*$/, '')]);
  const re = /<a\b[^>]*href=["']([^"'#][^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) && found.length < 40) {
    const label = decodeEntities(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim().slice(0, 60);
    let u;
    try { u = new URL(m[1], base); } catch (e) { continue; }
    if (u.hostname.replace(/^www\./, '') !== base.hostname.replace(/^www\./, '')) continue;
    if (!/^https?:$/.test(u.protocol)) continue;
    if (/\.(jpg|jpeg|png|gif|webp|svg|pdf|zip|css|js)(\?|$)/i.test(u.pathname)) continue;
    const key = u.href.replace(/#.*$/, '');
    if (seen.has(key)) continue;
    const hay = (u.pathname + ' ' + label).toLowerCase();
    // About / contact / who we are / team, and the policy pages where registration numbers often sit.
    const score = /about|story|who-we|our-company|company|team|leadership|director|contact|reach/.test(hay) ? 2
                : /privacy|terms|policy|legal|disclaimer|shipping|refund/.test(hay) ? 1 : 0;
    if (!score) continue;
    seen.add(key);
    found.push({ href: key, score });
  }
  found.sort((a, b) => b.score - a.score);
  return found.slice(0, max).map((f) => f.href);
}

// The address as given, then (automatic second try) with/without www and the other scheme.
function urlVariants(url) {
  const out = [url];
  try {
    const u = new URL(url);
    const bare = u.hostname.replace(/^www\./i, '');
    const alt = u.hostname.toLowerCase().startsWith('www.') ? bare : 'www.' + bare;
    const mk = (scheme, host) => scheme + '//' + host + (u.pathname === '/' ? '/' : u.pathname) + u.search;
    [mk(u.protocol, alt), mk(u.protocol === 'https:' ? 'http:' : 'https:', u.hostname), mk('http:', alt)].forEach((v) => { if (!out.includes(v)) out.push(v); });
  } catch (e) { /* keep the original only */ }
  return out;
}

// Reads one website: home page plus a few likely pages. Never throws.
async function readOneWebsite(rawUrl) {
  const url = normaliseSiteUrl(rawUrl);
  if (!url) return { url: rawUrl, ok: false, error: 'not a usable public web address' };
  let home = null; const errors = [];
  for (const v of urlVariants(url)) {
    if (!isSafeSiteUrl(v)) continue;
    const r = await fetchPageHtml(v, v === url ? 12000 : 8000);
    if (r.ok) { home = r; break; }
    errors.push(r.error);
  }
  if (!home) return { url, ok: false, error: errors[0] || 'could not be opened' };
  const subs = pickSubpages(home.html, home.url, 3);
  const subPages = await Promise.all(subs.map(async (u) => {
    const r = await fetchPageHtml(u, 9000);
    return r.ok ? { url: u, text: htmlToText(r.html) } : null;
  }));
  const pages = [{ url: home.url, text: htmlToText(home.html) }, ...subPages.filter(Boolean)];
  const combined = pages.map((p) => '--- PAGE: ' + p.url + ' ---\n' + p.text.slice(0, 8000)).join('\n\n').slice(0, 24000);
  const plain = pages.map((p) => p.text).join('\n');
  const cins = [...new Set(plain.toUpperCase().match(CIN_RE) || [])];
  const gsts = [...new Set(plain.toUpperCase().match(GSTIN_RE) || [])];
  const readable = plain.replace(/\s+/g, ' ').length;
  return { url, ok: true, pages: pages.map((p) => p.url), text: combined, cins, gsts, readable };
}

// Everything BUILD 91 adds in one call. Returns { siteInfo, usage, model } where siteInfo may be null.
async function buildSiteProfile(websites, company_name, extraText, pastedText) {
  const pasted = String(pastedText || '').trim().slice(0, 20000);
  const typedCins = [...new Set((String(extraText || '') + ' ' + pasted).toUpperCase().match(CIN_RE) || [])];
  if (!websites.length && pasted.length < 200) return { siteInfo: null, note: 'No website was given.', typedCins };
  const reads = await Promise.all(websites.slice(0, 3).map((w) => readOneWebsite(w)));
  const good = reads.filter((r) => r.ok && r.readable > 200);
  if (pasted.length >= 200) {
    // Text the salesperson copied from the website themselves: counts as the website having been read.
    good.push({ url: '(text pasted by the salesperson)', ok: true, pages: ['(text pasted by the salesperson)'], text: '--- PASTED FROM THE WEBSITE ---\n' + pasted, cins: [...new Set(pasted.toUpperCase().match(CIN_RE) || [])], gsts: [...new Set(pasted.toUpperCase().match(GSTIN_RE) || [])], readable: pasted.length });
  }
  if (!good.length) {
    const why = reads.map((r) => `${r.url}: ${r.ok ? 'opened, but almost no readable text (the page may build itself with scripts)' : r.error}`).join('; ');
    return { siteInfo: null, note: 'The website could not be read (' + why + ').', typedCins };
  }
  const cins = [...new Set([...good.flatMap((r) => r.cins), ...typedCins])];
  const sourceText = good.map((r) => r.text).join('\n\n').slice(0, 30000);
  let profile = '';
  let usage = null; let model = null;
  try {
    const res = await callClaude({
      model: 'claude-haiku-4-5-20251001',
      system: `You read the text of a company's own website pages and write a SHORT factual profile of that company, for a salesperson preparing to meet them. Use ONLY what the pages actually say. Never add anything from memory or guess. If something is not on the pages, write "not stated".

Return markdown with exactly these lines:
- **Legal / registered name:** ...
- **Brand / trading name:** ...
- **Registration numbers shown (CIN, GSTIN, etc.):** ...
- **Location / address:** ...
- **What they do / sell:** ... (1-2 sentences)
- **People named, with roles:** ...
- **Certifications, awards, customers or partners named:** ...
- **Contact details shown:** ...
- **Anything else notable on the site:** ... (1 short line)`,
      messages: [{ role: 'user', content: `Company name given by the salesperson: ${company_name}\n\nWebsite text:\n${sourceText}` }],
      max_tokens: 700
    });
    profile = extractText(res) || '';
    usage = res.usage; model = res.model;
  } catch (err) {
    return { siteInfo: null, note: 'The website was opened but its profile could not be written (' + String(err.message || err).slice(0, 80) + ').', typedCins };
  }
  return {
    siteInfo: { profile: profile.trim(), cins, gsts: [...new Set(good.flatMap((r) => r.gsts))], pages: good.flatMap((r) => r.pages) },
    usage, model, typedCins
  };
}


// ---------- BUILD 92b: the salesperson's own specific question ----------
const SPECIFIC_NOTHING_RE = /nothing specific found on this question/i;
async function researchSpecificQuestion(query, company_name, websites, siteInfo, typedNotes, prospect_name, maxRetries = 2) {
  const q = String(query || '').trim().slice(0, 600);
  if (!q) return null;
  const websiteBlock = websites && websites.length ? websites.map((w, i) => `Website ${i + 1}: ${w}`).join('\n') : 'Website: (not provided)';
  const siteBlock = siteInfo && siteInfo.profile ? `\n\nWhat the prospect company's own website says about itself:\n${siteInfo.profile.slice(0, 1500)}` : '';
  const notesBlock = typedNotes ? `\n\nNotes typed by the salesperson (claims to CHECK, not proven facts):\n${String(typedNotes).slice(0, 700)}` : '';
  let lastErr = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await callClaude({
        model: 'claude-haiku-4-5-20251001',
        system: `You answer ONE specific question for a salesperson preparing for a meeting, using web search. The question may be about a person, firm or topic OTHER than the prospect company, and may ask how that party is linked to the prospect company.
Rules:
1. Answer exactly what was asked, nothing else.
2. For every named person or firm, confirm WHO they are using at least two independent sources (the firm's own site, a regulator or registry, established business press) before reporting. If several people or firms share the name and you cannot tell which is meant, say only: "Could not tell which <name> is meant - several share this name." Do not guess and do not describe the others.
3. Professional and public business facts only: role, firm, investments, board seats, public statements. Never private life, family, health or personal finances.
4. If the question concerns how the named party relates to the prospect company (shareholder, investor, lender, partner, board seat, funding rounds), check that link specifically. Give dates and amounts only if a source states them.
5. Anything the salesperson typed in their notes or in the question is a lead, not proof. If searches confirm it say "confirmed"; if not, say "The salesperson reports X; not confirmed in public sources."
6. If a later round, filing or report replaces an earlier figure (for example a second funding round raising a stake from 35% to 45%), report the LATEST figure first with its date, and mention the earlier one as earlier. If sources give different figures, show both with their dates and write (sources differ). Never report a total or conclusion that no source states; if you add figures yourself, show the parts and mark it 'calculated'.
7. Facts only: after a fact and its source, add no sentence about what it indicates, suggests or means, and add no 'Note:' of your own. Report a single review as one review, not a pattern.
8. Give 3-6 short bullets, each ending with the source name and month/year in brackets. If you find nothing reliable, reply with ONLY: "Nothing specific found on this question."`,
        messages: [{ role: 'user', content: `Prospect company: ${company_name}\n${websiteBlock}${prospect_name ? `\nMeeting contact: ${prospect_name}` : ''}${siteBlock}${notesBlock}\n\nQUESTION TO ANSWER: ${q}` }],
        tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 5 }],
        max_tokens: 900
      });
      const text = cleanTopicText(extractText(res));
      const found = !!text && !SPECIFIC_NOTHING_RE.test(text);
      return { query: q, ok: true, found, text: found ? text : '', model: res.model, usage: res.usage };
    } catch (err) {
      lastErr = err;
      if (is429Error(err) && attempt < maxRetries) { await sleep(2000 * Math.pow(2, attempt)); continue; }
      break;
    }
  }
  return { query: q, ok: false, found: false, text: '', error: (lastErr && lastErr.message) || 'Unknown error' };
}
function specificQuestionSection(sq) {
  if (!sq || !sq.query) return '';
  const body = sq.ok
    ? (sq.found ? sq.text : 'No reliable public information was found to answer this question. If you know something about it, add it to this box.')
    : 'This question could not be researched this time (a technical problem). You can add what you know to this box.';
  return `### Your specific question: ${sq.query}\n${body}`;
}

// ---------- BUILD 92: filing check from public registry summary pages (by CIN) ----------
const FILING_MARK = '⚠ CAUTION — COMPANY FILINGS';
function slugify(n) {
  return String(n || '').toUpperCase().replace(/\(P\)/g, 'PRIVATE').replace(/\bPVT\b\.?/g, 'PRIVATE').replace(/\bLTD\b\.?/g, 'LIMITED')
    .replace(/&/g, 'AND').replace(/[^A-Z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
function legalNameFromProfile(profile) {
  const m = String(profile || '').match(/Legal \/ registered name:\*\*\s*([^\n]+)/i);
  const v = m ? m[1].trim() : '';
  return /not stated/i.test(v) ? '' : v;
}
// Is there already a real filing / financial finding in the registry topic?
function registryHasFilingFacts(sections) {
  const r = (sections || []).find((x) => x.key === 'registry_financials');
  if (!r || classifyTopic(r) !== 'confirmed') return false;
  return /AGM|annual general|balance sheet|annual return|paid.?up|turnover|revenue|net worth|profit|AOC-4|MGT-7/i.test(r.text || '');
}
function parseLooseDate(v) {
  const t = String(v || '').trim();
  if (!t || /not stated|unknown|n\/a|^-+$/i.test(t)) return null;
  let m = t.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);
  if (m) return new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]));
  m = t.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  const d = new Date(t + ' UTC');
  return isNaN(d.getTime()) ? null : d;
}
function fmtDate(d) { return d ? d.toISOString().slice(0, 10) : 'not stated'; }

// Returns { outcome:'current'|'caution'|'unchecked', line, source, usage, model }. Never throws.
async function checkFilings(cin, legalName, brandName) {
  const checkedAt = new Date().toISOString().slice(0, 10);
  const unchecked = (why) => ({ outcome: 'unchecked', source: null, checked_at: checkedAt,
    line: `Filing status could not be checked from public sources (${why}). This does not mean the company is non-compliant; the filed documents sit on the Ministry of Corporate Affairs portal for a fee. Check there before relying on any financial claim.` });
  try {
    const slugs = [...new Set([slugify(legalName), slugify(brandName)].filter(Boolean))];
    if (!slugs.length) slugs.push('COMPANY');
    const urls = [];
    slugs.slice(0, 2).forEach((sl) => {
      urls.push(`https://www.zaubacorp.com/company/${sl}/${cin}`);
      urls.push(`https://www.tofler.in/${sl.toLowerCase()}/company/${cin}`);
    });
    let page = null; const errs = [];
    for (const u of urls) {
      const r = await fetchPageHtml(u, 12000);
      if (!r.ok) { errs.push(r.error); continue; }
      const text = htmlToText(r.html);
      // Identity check: the page must actually show this exact CIN.
      if (!text.toUpperCase().includes(cin)) { errs.push('page did not show this company number'); continue; }
      page = { url: r.url, text: text.slice(0, 14000) };
      break;
    }
    if (!page) return unchecked('the registry summary pages could not be opened: ' + (errs[0] || 'no response'));

    const res = await callClaude({
      model: 'claude-haiku-4-5-20251001',
      system: `You read the text of a public company-registry summary page and copy out facts. Use ONLY what the text says; never guess. Reply with ONE JSON object and nothing else, with exactly these keys, each a short string, or "not stated" if the page does not show it: "company_status", "active_compliance", "last_agm_date", "last_balance_sheet_date", "paid_up_capital", "authorized_capital", "date_of_incorporation". Dates as shown on the page.`,
      messages: [{ role: 'user', content: `Company number: ${cin}\n\nPage text:\n${page.text}` }],
      max_tokens: 400
    });
    const raw = extractText(res) || '';
    let j = null;
    try { j = JSON.parse((raw.match(/\{[\s\S]*\}/) || [''])[0]); } catch (e) { j = null; }
    if (!j) return { ...unchecked('the page could not be read into facts'), usage: res.usage, model: res.model };

    const status = String(j.company_status || '');
    const comp = String(j.active_compliance || '');
    const agm = parseLooseDate(j.last_agm_date);
    const bs = parseLooseDate(j.last_balance_sheet_date);
    const now = new Date();
    const monthsOld = (d) => (now.getUTCFullYear() - d.getUTCFullYear()) * 12 + (now.getUTCMonth() - d.getUTCMonth());
    const facts = `Status: ${status || 'not stated'}; compliance flag: ${comp || 'not stated'}; last AGM: ${fmtDate(agm)}; last balance sheet filed: ${fmtDate(bs)}; paid-up capital: ${j.paid_up_capital || 'not stated'} (source: ${page.url}, checked ${checkedAt}).`;
    const bad = /strike|struck|under process of striking|dissol|liquidat|amalgamat|non.?compliant|inactive|dormant/i;
    const good = /active/i;
    if (bad.test(status) || (bad.test(comp) && !/^\s*(active\s*)?compliant/i.test(comp))) {
      return { outcome: 'caution', source: page.url, checked_at: checkedAt, usage: res.usage, model: res.model,
        line: `The public registry page shows a compliance problem. ${facts} Verify on the Ministry of Corporate Affairs portal before relying on any financial claim.` };
    }
    if (bs && monthsOld(bs) > 20) {
      return { outcome: 'caution', source: page.url, checked_at: checkedAt, usage: res.usage, model: res.model,
        line: `The latest balance sheet on the public registry page is more than 20 months old, which suggests annual filings may be overdue. ${facts} This is what the page shows, not a finding of default; verify on the Ministry of Corporate Affairs portal.` };
    }
    if (bs && good.test(status + ' ' + comp)) {
      return { outcome: 'current', source: page.url, checked_at: checkedAt, usage: res.usage, model: res.model,
        line: `Filings appear up to date on the public registry page. ${facts} The figures themselves are on the Ministry of Corporate Affairs portal for a fee.` };
    }
    return { ...unchecked('the page did not show a last balance sheet date or status'), usage: res.usage, model: res.model };
  } catch (e) {
    return unchecked('the check failed: ' + String(e.message || e).slice(0, 60));
  }
}

async function researchTopicWithRetry(topic, company_name, websites, prospect_name, position, maxRetries = 2, siteInfo = null, extraContext = '', ctx = {}) {
  const focusText = String(topic.focus).replace('{SELLER_AREA}', (ctx && ctx.sellerArea) || DEFAULT_SELLER_AREA);
  const countryBlock = countrySourceBlock(ctx && ctx.country);
  const websiteBlock = websites.length > 0
    ? websites.map((w, i) => `Website ${i + 1}: ${w}`).join('\n')
    : 'Website: (not provided)';

  const contactBlock = prospect_name
    ? `\nMeeting contact: ${prospect_name}${position ? `, ${position}` : ''}`
    : '';
  const divisionBlock = ctx && ctx.division ? `\nDivision or business unit of the meeting: ${ctx.division}. Report company-wide facts as company-wide, and facts about this division separately, labelled with its name. If the division's own figures are not public, say so plainly; do not present group figures as the division's.` : '';

  // BUILD 91: 2 searches per topic (was 1 in total), so one unlucky search no longer ends a topic.
  const searchBudget = Math.min(Math.max(websites.length, 1) + 2, 4); // BUILD 93: 3 for one site (own statements, then independent source)

  // BUILD 91: what was read directly from the company's own website, and anything the salesperson typed.
  const siteBlock = siteInfo && siteInfo.profile
    ? `\n\nVERIFIED FROM THE COMPANY'S OWN WEBSITE (read directly, not searched):\n${siteInfo.profile.slice(0, 3500)}${siteInfo.cins && siteInfo.cins.length ? `\nRegistration number (CIN) found: ${siteInfo.cins.join(', ')}` : ''}`
    : '';
  const typedBlock = extraContext ? `\n\nExtra context typed by the salesperson (use it to identify the company):\n${String(extraContext).slice(0, 700)}` : '';
  const identityRule = siteInfo && siteInfo.profile
    ? `The block "VERIFIED FROM THE COMPANY'S OWN WEBSITE" below is the identity anchor. A search result counts as THIS company if it matches the legal name, brand name, registration number (CIN), address or website domain shown there. Use those exact identifiers in your searches (for example the legal name together with the CIN or the town, or the brand name together with the domain), not just the short company name. If the website profile itself answers this topic, you may report it, marked (from the company's own website).`
    : `Only report information you can confirm is actually about THIS SPECIFIC company (matching the name and/or website given below).`;

  let lastErr = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const claudeRes = await callClaude({
        model: 'claude-haiku-4-5-20251001',
        system: `You are doing one small, focused piece of research on a company, as part of a larger presales prep. Your job: use web search to find information specifically about ${focusText}.

${websites.length > 1 ? `IMPORTANT — multiple websites were given for this company (likely a group of related/sister companies). Search using EACH website listed below individually — do not rely on a single search to cover all of them. Combine what you find across all sites into one answer.\n\n` : ''}CRITICAL — verify identity before reporting anything: ${identityRule} Do not report a different company that merely has a similar or related-sounding name. If a search doesn't turn up a confident match for the specific company/website given, reply with ONLY this sentence: "Could not verify information about the specific company/website given." — never name, list or describe other companies, similar names, or what the searches returned instead, and never add suggestions of where to look. Do NOT substitute or present information about a different company as if it were about this one, even if it seems like a plausible or likely match. A wrong company match is worse than no information at all, and has caused a real, confirmed error before.

Return 3-6 short bulleted markdown facts, only about this specific topic. If search turns up nothing relevant to this specific topic (for a confirmed match on the right company), reply with ONLY "Nothing specific found on this topic." — do not pad with generic statements or drift into other topics. Keep it brief — this is one piece of a larger picture, not the whole report.

${EVIDENCE_RULES}`,
        messages: [{
          role: 'user',
          content: `Company: ${company_name}\n${websiteBlock}${contactBlock}${divisionBlock}\nToday's date: ${todayIso()}${siteBlock}${typedBlock}\n\nFind information specifically about: ${focusText}${countryBlock}`
        }],
        tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: searchBudget }],
        max_tokens: 1000
      });
      const text = cleanTopicText(extractText(claudeRes));
      return { key: topic.key, label: topic.label, ok: true, text: text || 'Nothing specific found on this topic.', model: claudeRes.model, usage: claudeRes.usage };
    } catch (err) {
      lastErr = err;
      if (is429Error(err) && attempt < maxRetries) {
        // Exponential backoff: 2s, then 4s, before giving this topic
        // another try. Not a header-driven wait (can't verify that
        // header reaches this layer) — a sensible fixed schedule
        // instead.
        await sleep(2000 * Math.pow(2, attempt));
        continue;
      }
      break; // not a 429, or retries exhausted — stop trying
    }
  }
  return { key: topic.key, label: topic.label, ok: false, error: lastErr?.message || 'Unknown error' };
}

// ---------- BUILD 94.6: ownership/headcount check, business profile fallback, code-checked consistency list ----------
async function with429Retry(fn, maxRetries = 2) {
  let lastErr = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try { return await fn(); } catch (err) {
      lastErr = err;
      if (is429Error(err) && attempt < maxRetries) { await sleep(2000 * Math.pow(2, attempt)); continue; }
      break;
    }
  }
  throw lastErr || new Error('Unknown error');
}

// Splits 'MARKER:' blocks. Returns { OWNERSHIP_CHANGE, HEADCOUNT, CONTACT_ROLE } (each possibly '').
function parseIdentityBlocks(text) {
  const out = { OWNERSHIP_CHANGE: '', HEADCOUNT: '', CONTACT_ROLE: '' };
  const re = /^\s*(OWNERSHIP_CHANGE|HEADCOUNT|CONTACT_ROLE)\s*:\s*$/gim;
  const marks = []; let m;
  const src = String(text || '');
  while ((m = re.exec(src)) !== null) marks.push({ key: m[1].toUpperCase(), at: m.index, after: m.index + m[0].length });
  marks.forEach((mk, i) => { out[mk.key] = src.slice(mk.after, i + 1 < marks.length ? marks[i + 1].at : src.length).trim(); });
  return out;
}

// One focused search for the two things a missed takeover and a wrong headcount showed we must always check, plus the contact's title.
async function researchIdentityCheck(company_name, websites, prospect_name, position, division, siteInfo, ctx) {
  const websiteBlock = websites && websites.length ? websites.map((w, i) => `Website ${i + 1}: ${w}`).join('\n') : 'Website: (not provided)';
  const siteBlock = siteInfo && siteInfo.profile ? `\n\nVERIFIED FROM THE COMPANY'S OWN WEBSITE (identity anchor):\n${siteInfo.profile.slice(0, 1800)}` : '';
  const hasContact = !!String(prospect_name || '').trim();
  const today = todayIso();
  return with429Retry(async () => {
    const res = await callClaude({
      model: 'claude-haiku-4-5-20251001',
      system: `You do ONE focused check on a company for a salesperson, using web search. Today's date is ${today}. Search under every name the company is known by. Only report what is about THIS company (match name, brand, website, registration number or address).

Reply in EXACTLY this format and nothing else:

OWNERSHIP_CHANGE:
- Bullets (each with its date and source) for any acquisition, takeover, merger, demerger, rebrand or name change, delisting, sale of a controlling stake, or change of parent or holding company involving this company in roughly the last five years, and who the current owner or parent is, as of which date. If after searching you find none, write ONLY this one bullet: - No acquisition, merger, rebrand, delisting or change of parent found in public sources (searched ${today}).

HEADCOUNT:
- One bullet for EVERY headcount figure you find (employees or staff), each with its source and the date it is as of, for example: 3,000 employees (company website, Aug 2026). List the better sources first (filings, annual report, results documents, the company's own site, then press); mark aggregator or profile-site figures (LinkedIn estimate, Tracxn, Revelio, ZoomInfo, Glassdoor and similar) '(aggregator estimate)'. If two figures differ, add '(sources differ)' to both. Finish with one bullet that starts 'Working range:' giving the low and the high figure you found and the best-supported figure with its source and date. If you find no headcount, write ONLY: - No headcount found in public sources.
${hasContact ? `
CONTACT_ROLE:
- The current job title and business unit that public sources show for ${prospect_name}, with source and date. The salesperson entered the title '${position || '(none)'}'${division ? ` and the division '${division}'` : ''}. If what public sources show differs from what was entered, write: Entered: ... / Public sources show: ... (source, date). If you cannot identify this person with confidence, write ONLY: - Could not confirm this person's current role in public sources.` : ''}

${EVIDENCE_RULES}`,
      messages: [{ role: 'user', content: `Company: ${company_name}\n${websiteBlock}${hasContact ? `\nMeeting contact: ${prospect_name}${position ? ', ' + position : ''}` : ''}${division ? `\nDivision or business unit of the meeting: ${division}` : ''}${siteBlock}${countrySourceBlock(ctx && ctx.country)}` }],
      tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 4 }],
      max_tokens: 1200
    });
    const blocks = parseIdentityBlocks(extractText(res));
    const tidy = (t) => onlyBullets(cleanTopicText(t));
    return { ok: true, ownership: tidy(blocks.OWNERSHIP_CHANGE), headcount: tidy(blocks.HEADCOUNT), role: hasContact ? tidy(blocks.CONTACT_ROLE) : '', model: res.model, usage: res.usage };
  });
}

// Used only when the company's own website could not be read: what the company sells and its scale, from public sources.
async function researchBusinessProfile(company_name, websites, division, ctx) {
  const websiteBlock = websites && websites.length ? websites.map((w, i) => `Website ${i + 1}: ${w}`).join('\n') : 'Website: (not provided)';
  return with429Retry(async () => {
    const res = await callClaude({
      model: 'claude-haiku-4-5-20251001',
      system: `You write a SHORT factual business profile of one company for a salesperson, using web search, because the company's own website could not be read directly. Use the company's other public pages that search can reach, its annual report or results documents, regulator or exchange filings and the established business press. Report: what it sells or does (products, services, main segments), where it operates (headquarters, main sites, countries), its scale (revenue and profit for the latest year given, number of plants or offices, headcount only if a source gives one), and its group or parent if any. ${division ? `Report the division '${division}' separately and label it; if its own figures are not public say so plainly. ` : ''}Return 3 to 7 short bullets. Today's date is ${todayIso()}. If you cannot confirm anything about THIS company, reply with ONLY: Nothing specific found on this topic.

${EVIDENCE_RULES}`,
      messages: [{ role: 'user', content: `Company: ${company_name}\n${websiteBlock}${countrySourceBlock(ctx && ctx.country)}` }],
      tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 3 }],
      max_tokens: 900
    });
    const text = cleanTopicText(extractText(res));
    const found = !!text && !NOTHING_RE.test(text) && !UNVERIFIED_RE.test(text) && !ASKING_RE.test(text) && text.length > 40;
    return { ok: true, found, text: found ? text : '', model: res.model, usage: res.usage };
  });
}

// ---------- the 'Check these' list: the AI only LISTS candidate differences as data; code decides, and code does every sum ----------
function parseJsonArray(text) {
  const t = String(text || '');
  const a = t.indexOf('['); const b = t.lastIndexOf(']');
  if (a < 0 || b <= a) return [];
  try { const v = JSON.parse(t.slice(a, b + 1)); return Array.isArray(v) ? v : []; } catch (e) { return []; }
}
function numOrNull(v) { const n = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return Number.isFinite(n) ? n : null; }
function fmtNum(n) { return Math.abs(n) >= 1000 ? Math.round(n).toLocaleString('en-US') : (Math.round(n * 100) / 100).toString(); }
function pctText(p) { return (Math.round(p * 10) / 10).toString() + '%'; }
function cleanOneLine(x, max) { return String(x == null ? '' : x).replace(/\s+/g, ' ').replace(/[*_`#]/g, '').trim().slice(0, max || 240); }

// items: parsed JSON array. Returns an array of plain-text bullet strings (max 6). Every figure shown here was worked out here.
function filterConsistencyItems(items) {
  const out = [];
  for (const it of (Array.isArray(items) ? items : [])) {
    if (!it || typeof it !== 'object') continue;
    const kind = String(it.kind || '').toLowerCase();
    const thing = cleanOneLine(it.thing, 80) || 'a figure';
    if (it.same_thing === false || it.same_period === false || it.same_unit === false) continue; // aliases, different years, different units: not conflicts
    if (kind === 'number') {
      const a = it.a || {}; const b = it.b || {};
      const an = numOrNull(a.num); const bn = numOrNull(b.num);
      if (an == null || bn == null) continue;
      const hi = Math.max(Math.abs(an), Math.abs(bn));
      if (!hi) continue;
      const diff = Math.abs(an - bn) / hi * 100;
      if (diff < 3) continue; // rounding or an approximation of the same figure
      out.push(`${thing}: ${cleanOneLine(a.value || fmtNum(an), 40)} (${cleanOneLine(a.where, 80)}) against ${cleanOneLine(b.value || fmtNum(bn), 40)} (${cleanOneLine(b.where, 80)}). They differ by ${pctText(diff)} of the larger figure (calculated).`);
    } else if (kind === 'sum') {
      const st = numOrNull(it.stated && it.stated.num);
      const parts = (Array.isArray(it.parts) ? it.parts : []).map((x) => numOrNull(x && x.num)).filter((x) => x != null);
      if (st == null || parts.length < 2) continue;
      const sum = parts.reduce((x, y) => x + y, 0);
      if (!st || Math.abs(sum - st) / Math.abs(st) <= 0.02) continue;
      out.push(`${thing}: stated as ${cleanOneLine((it.stated && it.stated.value) || fmtNum(st), 40)} (${cleanOneLine(it.stated && it.stated.where, 80)}), but the parts listed add up to ${fmtNum(sum)} (calculated: ${parts.map(fmtNum).join(' + ')}).`);
    } else if (kind === 'growth') {
      const f = numOrNull(it.from && it.from.num); const t = numOrNull(it.to && it.to.num); const sp = numOrNull(it.stated_pct);
      if (f == null || t == null || sp == null || !f) continue;
      const actual = (t - f) / Math.abs(f) * 100;
      if (Math.abs(actual - sp) <= 1.0) continue;
      out.push(`${thing}: the text states growth of ${pctText(sp)}, but ${fmtNum(f)} to ${fmtNum(t)} is ${pctText(actual)} (calculated).`);
    } else if (kind === 'text') {
      const note = cleanOneLine(it.note, 320);
      if (note.length < 20) continue;
      out.push(note);
    }
    if (out.length >= 6) break;
  }
  return out;
}

// Returns { text, usage, model }; text is '' when nothing doubtful survives. Never throws. Never changes the facts.
async function checkConsistency(factsText) {
  try {
    const body = String(factsText || '').slice(0, 16000);
    if (body.length < 400) return { text: '' };
    const res = await callClaude({
      model: 'claude-haiku-4-5-20251001',
      system: `You proof-read a set of research facts about ONE company and list possible conflicts AS DATA. Use ONLY what the text says. Add no outside knowledge and no new facts. Do not do arithmetic: copy the numbers exactly as written, and a program will do every calculation.

Reply with ONLY a JSON array (no other text). Each element is one of:
{"kind":"number","thing":"headcount","a":{"value":"18,904","num":18904,"where":"source and date as written"},"b":{"value":"20,000","num":20000,"where":"..."},"same_thing":true,"same_period":true,"same_unit":true}
{"kind":"sum","thing":"...","stated":{"value":"...","num":0,"where":"..."},"parts":[{"value":"...","num":0}]}
{"kind":"growth","thing":"...","from":{"num":0,"date":"..."},"to":{"num":0,"date":"..."},"stated_pct":0}
{"kind":"text","note":"one plain sentence naming both values and where each appears"}

Use "number" only when two explicit, different values for the same thing both appear (revenue, a stake percentage, capital, headcount, number of sites, a target). Set same_thing false when the two lines are about different people, entities, products or a person under two names (for example the same person written with two surnames). Set same_period false when they are for different years, quarters or 'as of' dates. Set same_unit false when the units differ (crore against lakh, a range against a point). Use "sum" when a stated total does not match amounts the text lists. Use "growth" when the text states a percentage growth and gives both underlying figures. Use "text" only for: a person or firm in conflicting roles or founder lists; two different targets for the same thing; or a statement that the latest filed accounts are for one year beside figures quoted for a LATER year whose source is not stated. Do NOT list: rounded versions of one figure (3,899.54 and 3,900), a figure and its approximation, an earlier value that a later dated value normally replaces (unless the text calls both current), figures for different years, tenure or age stated as of different dates, or anything the text already explains. At most 6 elements. If nothing is doubtful reply with exactly: []`,
      messages: [{ role: 'user', content: body }],
      max_tokens: 1400
    });
    const lines = filterConsistencyItems(parseJsonArray(extractText(res)));
    if (!lines.length) return { text: '', usage: res.usage, model: res.model };
    return { text: lines.map((l) => '- ' + l).join('\n'), usage: res.usage, model: res.model };
  } catch (e) {
    return { text: '' };
  }
}

function compileFacts(sections, linkedin_paste, siteInfo = null, siteNote = '', filing = null, specific = null, consistency = '', extras = null) {
  const succeeded = sections.filter((s) => s.ok);
  const failed = sections.filter((s) => !s.ok);

  // BUILD 91b: only topics with real findings become sections; the rest are one short line.
  const confirmedSecs = succeeded.filter((s) => classifyTopic(s) === 'confirmed');
  const notFound = succeeded.filter((s) => classifyTopic(s) !== 'confirmed');
  let confirmed_facts = confirmedSecs
    .map((s) => `### ${s.label}\n${s.text}`)
    .join('\n\n');
  if (notFound.length > 0) {
    confirmed_facts += (confirmed_facts ? '\n\n' : '') + `### Not found on public sources\nNo confirmed public information was found on: ${notFound.map((s) => s.label).join('; ')}.`;
  }

  // BUILD 91: the company's own website, read directly, comes first.
  if (siteInfo && siteInfo.profile) {
    confirmed_facts = `### From the company's own website (read directly)\n${siteInfo.profile}\n\nPages read: ${siteInfo.pages.slice(0, 4).join(', ')}\n\n` + confirmed_facts;
  } else if (siteNote) {
    // BUILD 94.6: no instruction line inside the report; say plainly what happened and where the profile comes from.
    const prof = extras && extras.profile ? `### Business profile (from public sources; the company website could not be read)\n${extras.profile}\n\n` : `### Company website\nThe company website could not be read automatically, and no business profile could be built from other public sources.\n\n`;
    confirmed_facts = prof + confirmed_facts;
  }
  // BUILD 94.6: the ownership-change and headcount checks and the contact's role check always show, right after the website section.
  if (extras && (extras.ownership || extras.headcount || extras.role)) {
    const blk = [];
    if (extras.ownership) blk.push(`### Ownership change check\n${extras.ownership}`);
    if (extras.headcount) blk.push(`### Headcount (range, with sources and dates)\n${extras.headcount}`);
    if (extras.role) blk.push(`### Contact's role check\n${extras.role}`);
    const marker2 = /^(?:### From the company's own website[\s\S]*?|### Business profile[\s\S]*?|### Company website[\s\S]*?)\n\n(?=### )/;
    const text2 = blk.join('\n\n') + '\n\n';
    if (marker2.test(confirmed_facts)) confirmed_facts = confirmed_facts.replace(marker2, (mm) => mm + text2);
    else confirmed_facts = text2 + confirmed_facts;
  } else if (extras && extras.checkFailed) {
    confirmed_facts = `### Ownership change and headcount\nThese two checks could not be completed this time. Check by hand whether the company has been acquired, merged or renamed, and what its current headcount is.\n\n` + confirmed_facts;
  }

  // BUILD 92b: the salesperson's own question goes straight after the website section (before the 12 topics).
  const spSec = specificQuestionSection(specific);
  if (spSec) {
    const marker = /^### From the company's own website[\s\S]*?\n\n(?=### )/;
    if (marker.test(confirmed_facts)) confirmed_facts = confirmed_facts.replace(marker, (mm) => mm + spSec + '\n\n');
    else confirmed_facts = spSec + '\n\n' + confirmed_facts;
  }

  // BUILD 92: filing check result. A caution goes FIRST so it reaches the plan; the other outcomes sit after the website section.
  if (filing && filing.line) {
    if (filing.outcome === 'caution') {
      confirmed_facts = `### ${FILING_MARK}\n${filing.line}\n\n` + confirmed_facts;
    } else {
      confirmed_facts += `\n\n### Company filings (public registry summary)\n${filing.line}`;
    }
  }

  if (linkedin_paste && linkedin_paste.trim()) {
    confirmed_facts += `\n\n### Contact's LinkedIn Profile (pasted by the salesperson)\n${linkedin_paste.trim()}`;
  }

  if (consistency && String(consistency).trim()) {
    confirmed_facts += `\n\n### Check these (possible inconsistencies in the research)\n${String(consistency).trim()}\n\nThese are points where the research disagrees with itself. Confirm them before relying on either version.`;
  }

  if (failed.length > 0) {
    confirmed_facts += `\n\n(Note: research on ${failed.map((f) => f.label).join(', ')} didn't complete — you can retry just these, or edit this box manually.)`;
  }

  return confirmed_facts;
}

exports.handler = async function (event) {
  let payload;
  try {
    payload = JSON.parse(event.body);
  } catch (e) {
    return { statusCode: 400, body: 'Invalid request.' };
  }

  const { report_id, company_name, company_website, linkedin_paste, prospect_name, position, session_token, notes_text, site_text, wildcard_query, country } = payload;
  const division = typeof payload.division === 'string' ? payload.division.replace(/\s+/g, ' ').trim().slice(0, 120) : ''; // BUILD 94.6

  if (!report_id || !company_name) {
    return { statusCode: 400, body: 'report_id and company_name are required.' };
  }

  try {
    const member = await getMemberFromSession(session_token);
    if (!member) {
      await supaPatch(`reports?id=eq.${report_id}`, { status: 'failed', error_message: 'Session check failed inside the background worker.' });
      return { statusCode: 401, body: 'Not authorized.' };
    }

    const websites = parseWebsites(company_website);

    // BUILD 91: website first. Never allowed to stop the research: any problem is noted and the topics run anyway.
    let siteInfo = null; let siteNote = ''; let siteUsage = null; let siteModel = null;
    const extraContext = [notes_text, company_name].filter(Boolean).join(' | ');
    try {
      const built = await buildSiteProfile(websites, company_name, [notes_text, company_name, company_website].filter(Boolean).join(' '), site_text);
      siteInfo = built.siteInfo; siteNote = built.note || ''; siteUsage = built.usage; siteModel = built.model;
      if (siteInfo && built.typedCins && built.typedCins.length) {
        siteInfo.cins = [...new Set([...(siteInfo.cins || []), ...built.typedCins])];
      } else if (!siteInfo && built.typedCins && built.typedCins.length) {
        siteInfo = { profile: 'Registration number (CIN) typed by the salesperson: ' + built.typedCins.join(', '), cins: built.typedCins, gsts: [], pages: [] };
      }
    } catch (e) {
      siteNote = 'The website step failed (' + String(e.message || e).slice(0, 80) + ').';
    }
    if (siteUsage) {
      try { await logApiUsage({ member_id: member.id, report_id, function_name: 'presales-research-background', action: 'site_profile', model: siteModel, claudeResponse: { usage: siteUsage } }); } catch (e) { /* cosmetic */ }
    }
    const typedNotes = notes_text ? String(notes_text) : '';
    const ctx = { country: country ? String(country).slice(0, 80) : '', sellerArea: sellerAreaFor(member), division };

    // Batch 1 first, fully, before batch 2 starts — this is what the
    // frontend's "digging deeper" transition is actually watching for
    // (batch 1's results landing in structured_data).
    // BUILD 90: real progress. Each finished topic bumps progress_done (out of 12) on the report
    // row so the screen can show "7 of 12 done" and a bar. Never allowed to break the research.
    let doneCount = 0;
    const totalTopics = TOPICS_BATCH_1.length + TOPICS_BATCH_2.length;
    const progressLabels = []; // BUILD 94.6: names of the finished topics, shown on the waiting screen
    let batch1Saved = null;    // once batch 1 is saved, every later progress write must carry it along (the write replaces the whole column)
    const runTopic = async (topic) => {
      const res = (topic.key === 'named_contact' && !String(prospect_name || '').trim())
        ? { key: topic.key, label: topic.label, ok: true, text: 'Nothing specific found on this topic.' } // BUILD 93.1: no contact named, so nothing to research
        : await researchTopicWithRetry(topic, company_name, websites, prospect_name, position, 2, siteInfo, typedNotes, ctx);
      doneCount += 1;
      const mine = doneCount;
      progressLabels.push(topic.label);
      try {
        const sd = batch1Saved ? Object.assign({}, batch1Saved, { progress_labels: progressLabels.slice() }) : { progress_labels: progressLabels.slice() };
        await supaPatch(`reports?id=eq.${report_id}`, { progress_done: mine, progress_total: totalTopics, structured_data: sd });
      } catch (e) { /* progress is cosmetic */ }
      return res;
    };
    try { await supaPatch(`reports?id=eq.${report_id}`, { progress_done: 0, progress_total: totalTopics }); } catch (e) { /* cosmetic */ }
    const batch1Results = await Promise.allSettled(
      TOPICS_BATCH_1.map((topic) => runTopic(topic))
    );
    const batch1Sections = batch1Results.map((r) => (r.status === 'fulfilled' ? r.value : { ok: false, error: r.reason?.message || 'Unknown error' }));

    // Persist batch 1 immediately — if batch 2 somehow never
    // completes (a genuine crash, not just a slow topic), batch 1's
    // real results aren't silently lost.
    batch1Saved = { research_topics: batch1Sections, batches_complete: 1, country: ctx.country || null };
    await supaPatch(`reports?id=eq.${report_id}`, {
      structured_data: Object.assign({}, batch1Saved, { progress_labels: progressLabels.slice() })
    });

    // BUILD 94.6: the ownership/headcount/role check, and (only when the website could not be read) a business profile, run alongside batch 2.
    const siteWasReadEarly = !!(siteInfo && siteInfo.pages && siteInfo.pages.length > 0);
    const extrasPromise = Promise.allSettled([
      researchIdentityCheck(company_name, websites, prospect_name, position, division, siteInfo, ctx),
      siteWasReadEarly ? Promise.resolve(null) : researchBusinessProfile(company_name, websites, division, ctx)
    ]);

    const batch2Results = await Promise.allSettled(
      TOPICS_BATCH_2.map((topic) => runTopic(topic))
    );
    const batch2Sections = batch2Results.map((r) => (r.status === 'fulfilled' ? r.value : { ok: false, error: r.reason?.message || 'Unknown error' }));

    const allSections = [...batch1Sections, ...batch2Sections];

    await Promise.all(allSections.map((s) =>
      s.usage
        ? logApiUsage({ member_id: member.id, report_id, function_name: 'presales-research-background', action: s.key, model: s.model, claudeResponse: { usage: s.usage } })
        : Promise.resolve()
    ));

    // Automatic final retry pass — per direct feedback, a failure
    // shouldn't require the user to click anything as the FIRST
    // response. researchTopicWithRetry already handles 429s
    // internally with backoff; this outer pass gives any STILL-failed
    // topic (429-exhausted, or any other error type — a network blip,
    // a malformed response) one more full attempt automatically,
    // before the user ever sees anything. The manual "Retry Failed
    // Topics" button becomes a true last-resort fallback for the rare
    // case something is still failing after this, not the routine
    // first response to any hiccup.
    const stillFailed = allSections.filter((s) => !s.ok);
    let finalSections = allSections;
    if (stillFailed.length > 0) {
      const topicsToRetry = ALL_TOPICS.filter((t) => stillFailed.some((f) => f.key === t.key));
      const retryResults = await Promise.allSettled(
        topicsToRetry.map((topic) => researchTopicWithRetry(topic, company_name, websites, prospect_name, position, 2, siteInfo, typedNotes, ctx))
      );
      const retriedSections = retryResults.map((r) => (r.status === 'fulfilled' ? r.value : { ok: false, error: r.reason?.message || 'Unknown error' }));

      await Promise.all(retriedSections.map((s) =>
        s.usage
          ? logApiUsage({ member_id: member.id, report_id, function_name: 'presales-research-background', action: 'auto_retry_' + s.key, model: s.model, claudeResponse: { usage: s.usage } })
          : Promise.resolve()
      ));

      const retriedByKey = Object.fromEntries(retriedSections.map((r) => [r.key, r]));
      finalSections = allSections.map((s) => retriedByKey[s.key] || s);
    }

    const succeededCount = finalSections.filter((s) => s.ok).length;
    if (succeededCount === 0) {
      await supaPatch(`reports?id=eq.${report_id}`, {
        status: 'failed',
        error_message: 'Research failed on every topic.',
        structured_data: { research_topics: finalSections, batches_complete: 2, country: ctx.country || null }
      });
      return { statusCode: 200, body: 'done (failed - all topics)' };
    }

    // BUILD 91b: is there enough to build a report on? The website was read (or pasted), or 4+ topics confirmed.
    const confirmedCount = finalSections.filter((s) => classifyTopic(s) === 'confirmed').length;
    const siteWasRead = !!(siteInfo && siteInfo.pages && siteInfo.pages.length > 0);
    if (!siteWasRead && confirmedCount < 4) {
      let refunded = false;
      try {
        const own = await supaGet(`reports?id=eq.${report_id}&select=prospect_id`);
        const pid = own.length ? own[0].prospect_id : null;
        let earlier = 0;
        if (pid) {
          const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
          const prior = await supaGet(`reports?prospect_id=eq.${pid}&report_type=eq.presales_research&error_message=eq.INSUFFICIENT_DATA&created_at=gte.${encodeURIComponent(since)}&select=id`);
          earlier = prior.filter((r) => r.id !== report_id).length;
        }
        if (earlier < 2) { await refund(member, PRICES.research, { reportId: report_id, note: 'research: not enough public data' }); refunded = true; }
      } catch (e) { /* the refund is best effort; the outcome below stands either way */ }
      await supaPatch(`reports?id=eq.${report_id}`, {
        status: 'failed',
        error_message: 'INSUFFICIENT_DATA',
        structured_data: { research_topics: finalSections, batches_complete: 2, country: ctx.country || null, insufficient: true, confirmed_count: confirmedCount, site_note: siteNote || null, refunded }
      });
      return { statusCode: 200, body: 'done (not enough public data)' };
    }

    // BUILD 92: filing check, only when a CIN is known, the company is unlisted, and the registry topic gave no real filing facts.
    let filing = null;
    try {
      const cin = (siteInfo && siteInfo.cins && siteInfo.cins[0]) || '';
      if (cin && /^U/i.test(cin) && !registryHasFilingFacts(finalSections)) {
        const legal = legalNameFromProfile(siteInfo && siteInfo.profile);
        filing = await checkFilings(cin.toUpperCase(), legal, company_name);
        if (filing.usage) {
          try { await logApiUsage({ member_id: member.id, report_id, function_name: 'presales-research-background', action: 'filing_check', model: filing.model, claudeResponse: { usage: filing.usage } }); } catch (e) { /* cosmetic */ }
        }
      }
    } catch (e) { filing = null; }

    // BUILD 92b: the salesperson's own specific question, if one was entered at setup.
    let specific = null;
    try {
      if (wildcard_query && String(wildcard_query).trim()) {
        specific = await researchSpecificQuestion(wildcard_query, company_name, websites, siteInfo, typedNotes, prospect_name);
        if (specific && specific.usage) {
          try { await logApiUsage({ member_id: member.id, report_id, function_name: 'presales-research-background', action: 'specific_question', model: specific.model, claudeResponse: { usage: specific.usage } }); } catch (e) { /* cosmetic */ }
        }
      }
    } catch (e) { specific = null; }

    // BUILD 94.6: collect the parallel checks.
    let extras = null;
    try {
      const [idSettled, profSettled] = await extrasPromise;
      const idv = idSettled && idSettled.status === 'fulfilled' ? idSettled.value : null;
      const pfv = profSettled && profSettled.status === 'fulfilled' ? profSettled.value : null;
      extras = {
        ownership: idv ? idv.ownership : '', headcount: idv ? idv.headcount : '', role: idv ? idv.role : '',
        profile: pfv && pfv.found ? pfv.text : '',
        checkFailed: !idv || (!idv.ownership && !idv.headcount)
      };
      for (const [nm, v] of [['identity_check', idv], ['business_profile', pfv]]) {
        if (v && v.usage) { try { await logApiUsage({ member_id: member.id, report_id, function_name: 'presales-research-background', action: nm, model: v.model, claudeResponse: { usage: v.usage } }); } catch (e) { /* cosmetic */ } }
      }
    } catch (e) { extras = { ownership: '', headcount: '', role: '', profile: '', checkFailed: true }; }

    let confirmed_facts = compileFacts(finalSections, linkedin_paste, siteInfo, siteNote, filing, specific, '', extras);
    // BUILD 93.1: one small consistency check over the finished facts; it only adds a 'Check these' list.
    let consistencyText = '';
    try {
      const cc = await checkConsistency(confirmed_facts);
      consistencyText = cc.text || '';
      if (cc.usage) {
        try { await logApiUsage({ member_id: member.id, report_id, function_name: 'presales-research-background', action: 'consistency_check', model: cc.model, claudeResponse: { usage: cc.usage } }); } catch (e) { /* cosmetic */ }
      }
      if (consistencyText) confirmed_facts = compileFacts(finalSections, linkedin_paste, siteInfo, siteNote, filing, specific, consistencyText, extras);
    } catch (e) { consistencyText = ''; }

    await supaPatch(`reports?id=eq.${report_id}`, {
      status: 'complete',
      confirmed_facts,
      structured_data: { research_topics: finalSections, batches_complete: 2, country: ctx.country || null, division: division || null, extra_sections: extras ? { ownership: extras.ownership, headcount: extras.headcount, role: extras.role, profile: extras.profile, checkFailed: !!extras.checkFailed } : null, progress_labels: progressLabels.slice(), site_profile: siteInfo ? { profile: siteInfo.profile, cins: siteInfo.cins, pages: siteInfo.pages } : null, site_note: siteNote || null, consistency_check: consistencyText || null, specific_question: specific ? { query: specific.query, ok: specific.ok, found: specific.found, text: specific.text } : null, filing_check: filing ? { outcome: filing.outcome, line: filing.line, source: filing.source, checked_at: filing.checked_at } : null }
    });

    return { statusCode: 200, body: 'done' };
  } catch (err) {
    try {
      await supaPatch(`reports?id=eq.${report_id}`, { status: 'failed', error_message: 'Server error: ' + err.message });
    } catch (e2) {
      // nothing more to do if even the failure-update fails
    }
    return { statusCode: 200, body: 'done (failed - exception)' };
  }
};

// Exported so presales-research.js (the synchronous retry-only-
// failed-topics endpoint) can reuse the exact same topic definitions
// and retry logic, rather than maintaining a second, driftable copy.
exports.ALL_TOPICS = ALL_TOPICS;
exports.researchTopicWithRetry = researchTopicWithRetry;
exports.compileFacts = compileFacts;
exports.buildSiteProfile = buildSiteProfile;
exports.classifyTopic = classifyTopic;
exports.checkFilings = checkFilings;
exports.researchSpecificQuestion = researchSpecificQuestion;
exports.specificQuestionSection = specificQuestionSection;
exports.FILING_MARK = FILING_MARK;
exports.sellerAreaFor = sellerAreaFor;
exports.checkConsistency = checkConsistency;
exports.cleanTopicText = cleanTopicText;
exports.dropNarration = dropNarration;
exports.onlyBullets = onlyBullets;
exports.relativeToDates = relativeToDates;
exports.filterConsistencyItems = filterConsistencyItems;
exports.parseJsonArray = parseJsonArray;
exports.parseIdentityBlocks = parseIdentityBlocks;
exports.researchIdentityCheck = researchIdentityCheck;
exports.researchBusinessProfile = researchBusinessProfile;
