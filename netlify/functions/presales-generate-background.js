// PREPDO — presales-generate-background.js
// BUILD 53 | 2026-12-19 (ships in the Build 94.6 package): (1) DATE ARITHMETIC IN CODE: a small step lists the dated figures and start dates in the facts, and a
// program works out every time span, age of a data point, growth amount and growth rate; the AI may quote only those, never calculate its own (a report had said
// 'roughly nine months' for 21 months, and '9 years' for 10 years 3 months). (2) ONE HEADCOUNT per plan: the best-supported figure from the facts' Headcount section,
// others only as 'other sources'. (3) 'Numbers to check' no longer flags figures that come from the sales context (the LMI case figures). (4) The Meeting Brief has
// a new 'Their goals, and where they are behind' part, every bullet graded STATED BY THE COMPANY / MEASURED, BUT NOT ABOUT THIS UNIT / OUR INFERENCE; an inference
// is never called a gap. (5) Evidence about another business unit is never the basis of a buying motive. (6) The call opener is built from a priority the company
// itself has stated, in its own words with the place it was read. (7) SPIN questions are written to the contact in the second person, with no repeats: duplicates are
// dropped in code and a question that names the contact is rewritten. (8) The optional division is passed to the writing steps.
// BUILD 52 | 2026-12-03 (ships in the Build 94.5 package): FIXES FROM THREE FRESH PLANS (Metamorphick v9, Beratung v4, Physicswallah v3). (1) BUYING MOTIVES: the strategy and the
// Brief give up to three, strongest first, each tied to a fact; never invented to reach three; a weak one ends with 'Caution: weak basis' and the reason; tips on how to talk to the
// person are not motives. (2) SPIN CATEGORIES: one plain guideline (Situation = context; Problem = challenges, pain points, gains not happening; Implication = what follows if the problem
// continues; Need-Payoff = what is gained once it is removed; Closing = next steps and other people) is given to the strategy and SPIN calls, and a code step re-files a question that is
// clearly in the wrong list ('if you overcame that, what would it mean' is Need-Payoff; 'who else needs to be aligned' and 'who might benefit' are Closing; 'what are the biggest challenges' is
// Problem). (3) The Need-Payoff heading now reads 'Likely Need-Payoff Questions' (a real payoff exists only once the prospect states it). (4) Strategy back-link tags now carry the whole sub-heading
// (they were cut after four words: 'Who Is in the'). (5) New rule 13: no 'doubled' / growth multiples unless the facts hold both figures with dates; dated evidence is not called current; places are
// counted as listed. A code step lists any such growth word the facts do not contain, under Points to Ponder. (6) The numbers check no longer flags a rounded figure (Rs 2,015 Cr against 2,015.09;
// 19,000 against 18,904). (7) Rule 12 widened: a client known only 'from employee data' is asked about, never assumed ('a client like Toyo'). (8) Rule 10 widened: never write that the prospect
// 'already holds' a positive impression because of the referral. (9) 'equal directorial tenure' is now caught (one word may sit between 'equal' and 'tenure').
// BUILD 51 | 2026-12-03 (ships in the Build 94.4 package): FIXES FROM THE THIRD METAMORPHICK PLAN (v7). (1) A founder's past employers: the plan listed
// 'Bentley Systems, GE Water and Siemens' for all three founders although Siemens appears in the facts only as a partner; new rule 11 (an employer only if the
// facts name it as that person's employer; a partner or client is not an employer; backgrounds of different people are not merged). (2) The referrer's
// MOTIVES are now removed too ('Vijay's decision to refer ... says something about the confidence he has placed in the programme', 'a mild resistance from
// whatever Vijay shared'): a clause-level code step, plus rule 10 widened. (3) 'long equal tenure' (the registry shows different start dates): 'equal' is
// removed before tenure/experience/partners. (4) SPIN: a strategy 'question' that is not a question (a lowercase fragment with no question mark) is
// dropped instead of being listed with a back-link. (5) Rule 12: a fact marked '(single source)', or one that names no source, is asked about openly in
// a question or script, never stated as fact ('Some of your engineers have moved on...').
// BUILD 50 | 2026-12-03 (ships in the Build 94.2 package): FIXES FROM THE SECOND METAMORPHICK PLAN. (1) COMPANY AGE: the plan said 'roughly seven to eight
// years old' for a company founded in 2017 (the AI's own arithmetic, wrong, and spoken to the prospect). A new rule forbids stating an age, and a code
// step turns any 'N years old' / 'N years in,' into 'founded in YYYY' when the facts give the founding year. (2) REFERRER'S OPINION: lines saying
// the referrer 'found it valuable' / 'thought' / 'recommended' are removed (prompt rule plus a code step); what the prospect record states (for
// example that the referrer did the programme) may still be used. (3) 'of equal standing' is removed (the facts do not say the founders are equal).
// (4) The label 'Inference, not confirmed fact.' is now a plain sentence that says what it means, not a bullet. (5) Non-breaking and other odd
// space characters are turned into ordinary spaces in every written section (they glued words together in the PDF).
// BUILD 49 | 2026-12-01 (ships in the Build 94.1 package): FIXES FROM THE FIRST REAL PLAN (Metamorphick). (1) Items in the 'Check these' list are no
// longer used as facts anywhere in the plan (the plan had built its story on a doubtful 'doubled from 28 to 50'). (2) No price figures: a code
// step removes any sentence that states a price, fee or a total worked out from one, in every section including the script. (3) The numbers
// check now ignores figures that come from the seller's own material (the call guide, or the seller's company profile) and figures introduced
// as examples. (4) New grounding rules against invented relationships (equal founders, comparisons with other clients, what a referrer said).
// (5) Less overlap: Strategy has no outcomes section (the Brief has it) and is kept to about two pages; Dynamics and Assumptions at most 4-5
// bullets and not repeating the strategy or the Check list; 'nothing further needs flagging' is removed when Points to Ponder has bullets.
// (6) SPIN: a bridging 'if we could... what would that result in?' question is Need-Payoff, never Implication; back-link tags are shorter.
// (7) The research facts are no longer copied into the Detailed tab: they stay on the report and the app shows them as the Annexure at the end.
// BUILD 48 | 2026-12-01 (ships in the Build 94 package): THE PLAN IS RESTRUCTURED. (1) Strategy is generated FIRST; the other sections are then
// written from it, so they can no longer contradict or repeat it. (2) Every question the strategy suggests is listed in a structured set and
// handed to the SPIN call; each such question appears in the SPIN section tagged '(from Strategy: <heading>)'. A code check adds any the AI
// left out, so none is lost. (3) The Summary tab is now a one-page MEETING BRIEF of bullets, including outcomes to aim for (minimum, target,
// stretch, and what to do if it goes cold). Key Things are one-liners. (4) The research facts move to an appendix at the end of the Detailed tab,
// so the action comes first. (5) NEW last section of the SPIN tab: 'In case you are yet to reach out, a good opening line would be...', a
// calling script for getting the meeting (call-guide-lmi.md for LMI sellers; the seller's own company profile for others). (6) A numbers check:
// business figures in the plan that are not in the facts are listed under Points to Ponder, to confirm before quoting. (7) Mentions of the
// internal rules ('per the grounding rules') are removed from the output. (8) On a re-run the user can choose to replace the old plan (default)
// or add the new one below it; naming a new contact still always adds below.
// BUILD 47 | 2026-11-28 (ships in the Build 93.2 package): GROUNDING RULES. The second Bloom plan turned research labels into facts ('systemic
// cleanliness failures' from four undated reviews), put a single anonymous review to the prospect as established fact in the questions, and added
// claims the research never made ('a first profit', '200+ properties', 'a 3-5 year performance covenant', a legal exposure under an Act). One
// block of rules is now added to every prompt (all four sections): only the facts box may supply names, numbers, dates, ownership or legal
// statements; a single review is one review; a stale forecast is not a missed target; where the facts give two different figures the later-dated
// one is used and the other is named; Likely Dynamics starts with a line saying it is inference.
// BUILD 46 | 2026-11-28 (ships in the Build 93.1 package): FIXES THE CUT-OFF PLAN SECTIONS. The plan step used to have the AI re-type the whole facts
// box inside a 2,000-token limit, which used up the budget (Likely Dynamics was cut off mid-sentence, Assumptions came out as '(not generated)') and
// also dropped sources, dates and conflicting figures. The confirmed facts now go into the report word for word (only layout tidying), and the AI
// writes just Likely Dynamics and Assumptions, with a larger limit (3,500).
// BUILD 45 | 2026-11-28 (ships in the Build 92 package; this file's own numbering continues from Build 44 below): (1) the 'specific question' box on a RE-RUN now works: it was passed here but never read. The
// question is researched first (same step as at setup, from presales-research-background.js) and added to the facts as
// "Your specific question: ...". (2) The plan's Confirmed Facts section now keeps a "Your specific question" section and a
// "CAUTION - COMPANY FILINGS" section as their own headed paragraphs. Nothing else changes.
// BUILD 44 | 2026-09-30
// Real limitation found and fixed: the append-vs-overwrite behavior below was
// gated entirely on new_contact being set — naming a new contact preserved the
// old report with a clearly marked new section; adding only new information
// (no new contact) silently discarded the old content and regenerated from
// scratch. Now: previousReport is fetched whenever a previous complete
// presales_prep report exists for this prospect AT ALL, not only when
// new_contact is given. new_contact still controls generationProspect (whose
// perspective the new content is written from) and which of two marker texts
// appendPerspective uses — a perspective-shift marker when a new contact was
// named, a plainer "new information" marker otherwise. A first-ever generation
// is unaffected (no previous report exists yet, so appendPerspective still
// just returns the fresh content, exactly as before).
//
// BUILD 43 | 2026-09-11
// Real correction to Build 42's own reasoning, found via a fresh test
// report: generateStrategy() was left unchanged on the assumption that
// a single section (not sharing a token budget with siblings) was
// lower-risk. That assumption was incomplete — the Strategy section's
// OWN narrative length scales with how much richer Guided Research's
// input is, independent of budget-sharing, and it hit the exact same
// truncation pattern (cut off mid-sentence in "Probing Questions").
// Bumped 2200->3000. Confirmed via the same fresh test that Build 42's
// three fixes (generateFacts, generateDigest, generateSpin) all hold —
// Assumptions, Points to Ponder, and Closing Questions all completed
// cleanly this time.
//
// BUILD 42 | 2026-09-11
// Real bug found and fixed: a report generated from Guided Research
// showed a section ("Assumptions") cut off mid-sentence. Traced
// directly to generateFacts() — CONFIRMED_FACTS, LIKELY_DYNAMICS, and
// ASSUMPTIONS all share one 1200-token budget, with ASSUMPTIONS
// written last and therefore most exposed. Guided Research can
// legitimately produce far richer confirmed_facts input than Quick
// Research ever did (up to 8 distinct Q&A blocks vs. 4 fixed topics),
// so a ceiling that was fine for the smaller input is now genuinely at
// risk with the larger one. Bumped generateFacts 1200->2000. Applied
// the same fix to generateDigest (1500->2200 — same pattern: 3
// sections sharing one budget, POINTS_TO_PONDER written last) and
// generateSpin (1400->1800 — 5 sections, shorter bullet-style content
// so lower risk per section, but more sections sharing the total).
// generateStrategy left unchanged — it's a single section, not
// competing with others for the same budget, so it doesn't share this
// specific failure pattern.
//
// BUILD 41 | 2026-09-06
// Added prompt caching (the STRATEGY/DIGEST/SPIN calls all embed the
// same, large METHODOLOGY_CONTEXT — a genuine, if PARALLEL-call,
// caching candidate; see _lib.js Build 23 for the honest note on why
// parallel calls are less certain to actually hit a warm cache with
// each other than roleplay's sequential turns are) and real usage
// tracking on all four calls, built together per explicit request.
//
// BUILD 40 | 2026-08-14
// Reconstructed from conversation record after a sandbox reset —
// combines the exact Build 18 base text (pasted in full earlier) with
// the Build 19 perspective-shift edits (made via targeted str_replace
// operations, reconstructed here from those exact old/new pairs) and
// the new industry-context library wiring on top. Reconstruction
// verified via syntax check + a standalone logic test of the
// perspective-shift combine function before being called complete.
//
// BUILD 19 | 2026-08-13
// Perspective-shift feature: when a rerun reveals the real decision-
// maker is someone different from the prospect's original contact
// (e.g. EDM turns out to be the MD, not the HR contact first met),
// new_contact ({name, role}) triggers this. Fetches the previous
// complete Presales Prep report SERVER-SIDE (never trusts client-
// supplied "previous content"), generates fresh content using the new
// contact as primary perspective, then combines old+new per field —
// old content first, new content appended below with a clear marker,
// NEVER overwritten. Verified with a standalone test covering all
// three real scenarios (normal generation, shift with a prior report
// found, shift with no prior report found as a graceful fallback)
// before shipping. Points to Ponder deliberately excluded from the
// append pattern — concatenating old+new ponder notes would read as
// unattributed noise, not useful signal; always just the fresh one.
//
// BUILD 18 | 2026-08-12
// LMI/Non-LMI segmentation. Now loads BOTH lmi-context.md and the new
// spin-context.md independently at module level, and picks which one
// to actually use per-request based on the requesting member's
// user_segment (from migration_v7.sql) — 'lmi' gets the existing full
// LMI-flavored reasoning, 'non_lmi' gets pure SPIN + generic
// consultative-selling reasoning with zero LMI-specific terminology.
// Every prompt that previously said "the LMI sales context" now says
// "the sales context" (segment-neutral phrasing), and the Strategy
// prompt's illustrative example header was changed from the LMI-
// specific "EDM and Success-Bar Calibration" to a generic
// "Key Considerations for This Meeting".
//
// BUILD 17 | 2026-08-11
// parseMarkers()'s regex made case-insensitive, captured keys
// normalized to uppercase — same fix as meeting-analysis-background.js
// Build 25, applied proactively here since it's the identical pattern.
//
// BUILD 16 | 2026-08-10
// Real bug fix: if the session-auth check inside this function ever
// failed, it returned immediately WITHOUT ever updating the report row
// — leaving it stuck at 'pending' forever with zero explanation. Now
// marks the report 'failed' with a clear reason before returning.
//
// 4th parallel call: SPIN Questions (Situational/Problem/Implication/
// Need-Payoff/Closing), a literal question bank. Includes a
// conditional instruction for HR-type contacts (detected from
// position/role keywords): Need-Payoff questions steer away from
// forcing a revenue framing that often doesn't fit what HR actually
// owns, toward succession planning / capacity building / leadership
// effectiveness / productivity instead.
//
// Triggered by presales-generate-start.js, which already created the
// 'pending' report row this function updates when done. Nothing is
// returned to an HTTP caller in any meaningful way — the frontend
// finds out this function finished by polling check-report-status.js.

const fs = require('fs');
const path = require('path');
const { callClaude, extractText, supaPatch, supaGet, getMemberFromSession, buildCacheableSystem, logApiUsage } = require('./_lib.js');

const CANDIDATE_PATHS = [
  path.join(__dirname, 'lmi-context.md'),
  path.join(__dirname, 'netlify', 'functions', 'lmi-context.md'),
  path.join(process.cwd(), 'netlify', 'functions', 'lmi-context.md'),
  '/var/task/lmi-context.md',
  '/var/task/netlify/functions/lmi-context.md'
];

let LMI_CONTEXT;
let LMI_CONTEXT_LOAD_ERROR = null;
try {
  const foundPath = CANDIDATE_PATHS.find((p) => fs.existsSync(p));
  if (!foundPath) throw new Error(`Not found in any of: ${CANDIDATE_PATHS.join(', ')}`);
  LMI_CONTEXT = fs.readFileSync(foundPath, 'utf8');
} catch (err) {
  LMI_CONTEXT_LOAD_ERROR = err.message;
}

const SPIN_CANDIDATE_PATHS = [
  path.join(__dirname, 'spin-context.md'),
  path.join(__dirname, 'netlify', 'functions', 'spin-context.md'),
  path.join(process.cwd(), 'netlify', 'functions', 'spin-context.md'),
  '/var/task/spin-context.md',
  '/var/task/netlify/functions/spin-context.md'
];

let SPIN_CONTEXT;
let SPIN_CONTEXT_LOAD_ERROR = null;
try {
  const foundPath = SPIN_CANDIDATE_PATHS.find((p) => fs.existsSync(p));
  if (!foundPath) throw new Error(`Not found in any of: ${SPIN_CANDIDATE_PATHS.join(', ')}`);
  SPIN_CONTEXT = fs.readFileSync(foundPath, 'utf8');
} catch (err) {
  SPIN_CONTEXT_LOAD_ERROR = err.message;
}

const GUIDE_CANDIDATE_PATHS = [
  path.join(__dirname, 'call-guide-lmi.md'),
  path.join(__dirname, 'netlify', 'functions', 'call-guide-lmi.md'),
  path.join(process.cwd(), 'netlify', 'functions', 'call-guide-lmi.md'),
  '/var/task/call-guide-lmi.md',
  '/var/task/netlify/functions/call-guide-lmi.md'
];
let CALL_GUIDE_LMI = '';
try {
  const foundPath = GUIDE_CANDIDATE_PATHS.find((p) => fs.existsSync(p));
  if (foundPath) CALL_GUIDE_LMI = fs.readFileSync(foundPath, 'utf8');
} catch (err) { /* the script then uses the general call structure only */ }

function parseMarkers(text, markers) {
  const result = {};
  const pattern = new RegExp(
    `### (${markers.join('|')})\\s*\\n([\\s\\S]*?)(?=\\n### (?:${markers.join('|')})\\s*\\n|$)`,
    'gi'
  );
  let m;
  while ((m = pattern.exec(text)) !== null) {
    result[m[1].toUpperCase()] = m[2].trim();
  }
  return result;
}

// BUILD 47: one set of rules, added to every section's prompt through buildProspectBlock.
const GROUNDING_RULES = `GROUNDING RULES (these override any wish to sound more insightful):
1. The CONFIRMED FACTS above are the ONLY source for names, numbers, dates, ownership, headcount, property counts, financial results and legal or regulatory statements. If something is not in them, do not state it. You may ask about it as a question, or list it as an assumption to check.
2. Do not add claims such as 'first profit', a larger number of properties, covenants, or a legal exposure under a named Act unless the facts say so.
3. A single customer review is ONE review. Never call a few reviews a pattern, 'systemic' or 'critical'. In questions, never put one review to the prospect as established fact; phrase it as 'I came across a guest review about X, is that something you see?'.
4. Where the facts give two different figures or targets for the same thing, use the one with the later date and name the other, or say the sources differ. A forecast made earlier is not a missed target.
5. Anything you infer must be worded as inference ('likely', 'may', 'worth checking'), never as fact.
6. Items listed under 'Check these' in the facts are doubtful. Do not state them as facts anywhere, not in the one-line summary, not in 'What we know', not in the hypotheses, not as a premise inside a question put to the prospect (for example, do not write 'as you have doubled in headcount' if the headcount is under 'Check these'). They may appear only as something to confirm in the meeting.
7. Never state a price, fee, rate or per-person cost, and never work out a total from one. If the meeting may reach price, say only that it is to be handled in the meeting.
8. Do not invent relationships or comparisons: no 'equal' founders or partners unless the facts say so; no comparison with other clients or companies ('companies like X at a similar stage') unless the sales context says so for that very kind of company; never say what a referrer or any other person said or thought unless the facts or the prospect record say so.
9. Do not do arithmetic on figures from the facts to produce new ones (growth rates, totals, multiples, ages, time spans). When you need a time span, the age of a figure, a growth amount or a growth rate, use ONLY the figures in the block 'CALCULATED BY THE SYSTEM' in the facts, quoted exactly; if the block does not give it, do not state it. Never state how old a company is or how many years it has been in business: say 'founded in 2017' (or whatever year the facts give) instead.
10. Never say what the referrer, or anyone else, thought, felt, found or recommended ('Vijay found the programme valuable', 'Vijay thought it worth a conversation'). You may say who made the introduction, and anything the Notes or the Referred by line states as a fact (for example that the referrer completed a programme). Never describe founders, directors or partners as equal, of equal standing, of equal tenure or equal partners unless the facts state their shareholdings and dates. Do not guess what the referrer told the prospect, never assume the prospect already holds an impression, expectation or resistance because of the referral (do not write that he 'already holds', 'comes in with' or 'has' a positive impression or baseline awareness; say only that it is worth asking what he already knows), and never explain why the referrer chose to refer ('Vijay's decision to refer us says something about his confidence in the programme').
11. Say that a person worked or has experience at an organisation ONLY if the facts name it as an employer of THAT person. A partner, vendor, client or other organisation that merely appears in the facts (for example a technology partner) is not an employer. Do not merge the backgrounds of different people into one list.
12. A fact marked '(single source)', or one that names no source, must never be stated to the prospect as fact inside a question or a calling script. Ask about it openly instead ('Have you seen any change in how long engineers stay?'), never 'Some of your engineers have moved on'. A client, customer or relationship that the facts give only as 'inferred from employee data' (or in similar words) is not confirmed: do not write 'a client like X' or 'your work with X' as if it were fact; ask openly whether they work with X.
13. Growth and recency: never say a figure 'doubled', 'tripled' or 'more than doubled', and never give a growth multiple or rate, unless the facts contain both figures with their dates. Name the date of any evidence ('hired in 2024', 'as of March 2024'); never describe dated evidence as if it were current ('actively recruiting', 'just listed'). Count countries, offices and places exactly as the facts list them (five countries is five, not 'four').
14. OTHER BUSINESS UNITS: evidence that belongs to a different business unit, segment, subsidiary or the group as a whole (not the unit the contact works in) may be mentioned as context, labelled 'different business unit', but must never be the basis of a buying motive and never be described as something this contact is accountable for. If the contact's own unit is not clear from the facts, say so before using unit-level evidence.
15. HEADCOUNT: state ONE headcount in the whole plan: the best-supported figure in the facts' 'Headcount' section (its 'Working range' line), with its source and date. Mention a different figure only as 'other sources give ...'. Never use one figure in one place and another elsewhere.
16. Put the date next to every statement or quote from a company leader, report or call ('In June 2024 the CEO said ...'), so dated evidence is never read as current.
17. If the facts' 'Ownership change check' lists an acquisition, merger, rebrand or change of parent, say so in 'What we know', and treat what the new owner wants as an open question. If the facts' 'Contact's role check' shows a different title or unit from the one entered, use the entered one in the plan and add one bullet to the assumptions to confirm it.`;

function buildProspectBlock(prospect, confirmed_facts) {
  const secondContact = prospect.prospect_name_2
    ? `\nSecond Contact: ${prospect.prospect_name_2}, role: ${prospect.position_2 || '(unknown)'}${prospect.linkedin_url_2 ? ', LinkedIn: ' + prospect.linkedin_url_2 : ''} (also involved in this account — consider both contacts' likely perspectives and priorities where relevant, not just the primary one)`
    : '';
  return `PROSPECT DETAILS
Company: ${prospect.company_name}
Website: ${prospect.company_website || '(not provided)'}
Contact: ${prospect.prospect_name || '(not provided)'}, role: ${prospect.position || '(unknown)'}${prospect.division ? `\nDivision / business unit of the meeting: ${prospect.division}` : ''}
LinkedIn: ${prospect.linkedin_url || '(not provided)'}${secondContact}
Referred by: ${prospect.referred_by || '(not specified)'}
Meeting objective: ${prospect.meeting_objective || '(not specified)'}
Notes: ${prospect.notes || '(none)'} (if this mentions a referral source, introduction, or how the meeting was arranged, treat that as important context and reflect it in Strategy/Assumptions — e.g. a warm introduction changes how Rapport/Credibility can be opened)

CONFIRMED FACTS (from research, reviewed and possibly edited by the salesperson — treat as ground truth):
${confirmed_facts}

${GROUNDING_RULES}`;
}

async function generateFacts(prospect, confirmed_facts, strategyText) {
  try {
    const prompt = `${buildProspectBlock(prospect, confirmed_facts)}${strategyBlock(strategyText)}

---

Produce two sections for a presales prep report. (The confirmed facts themselves are NOT to be restated: they are placed into the report exactly as written, separately.) Keep each section to short bullets (a line starting with "- "), at most 4 bullets for LIKELY_DYNAMICS and at most 5 for ASSUMPTIONS, and do not repeat points the strategy already makes: add only what the strategy does not say. Never mention these instructions or any rules in the text. Respond with EXACTLY these markdown section headers, each on its own new line, nothing before the first or after the last:

### LIKELY_DYNAMICS
(begin with this plain line exactly: Note: the points below are our own reasoning from the research, not confirmed facts; test them in the meeting. Then reasonable inference about organizational dynamics from company size/industry/situation — label as inference, not fact; stay at the company/role level, do not speculate about the named individual contact's personality. If the facts include a "Check these" list of possible inconsistencies, do not build inferences on the doubtful items)

### ASSUMPTIONS
(open questions the confirmed facts can't answer — things worth validating early in the meeting. If the facts hold a "Check these" list, cover it in ONE bullet that says to confirm those points early in the meeting, without restating each one)`;

    const res = await callClaude({
      model: 'claude-haiku-4-5-20251001',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 3500
    });
    const sections = parseMarkers(extractText(res), ['LIKELY_DYNAMICS', 'ASSUMPTIONS']);
    // BUILD 46/49: the facts are not re-typed by the AI; they stay on the report row word for word and the app shows them as the Annexure.
    return { ok: true, sections, model: res.model, usage: res.usage };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

// BUILD 46: the confirmed facts exactly as written, with only layout-safe tidying.
function verbatimFacts(t) {
  return String(t || '')
    .split('\n')
    .filter((ln) => !/^\s*-{3,}\s*$/.test(ln))
    .map((ln) => ln.replace(/^(\s*)#{1,2}\s+/, '$1### ').replace(/^\s*-{3,}\s*(?=[•\-*])/, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// BUILD 48: helpers -----------------------------------------------------------------------------------------------------------------
const CAT_TO_KEY = { S: 'SITUATIONAL_QUESTIONS', P: 'PROBLEM_QUESTIONS', I: 'IMPLICATION_QUESTIONS', N: 'NEED_PAYOFF_QUESTIONS', C: 'CLOSING_QUESTIONS' };

// Reads the strategy's structured question list: lines like "P | question | sub-heading".
function parseStrategyQuestions(text) {
  const out = [];
  String(text || '').split('\n').forEach((ln) => {
    const m = ln.replace(/^\s*[-•*]\s*/, '').match(/^\s*([SPINC])\s*\|\s*(.+?)\s*\|\s*(.+?)\s*$/i);
    if (m) {
      let cat = m[1].toUpperCase();
      const q = m[2].replace(/^["'“]|["'”]$/g, '').trim();
      if (!/\?/.test(q) || /^[a-z]/.test(q)) return; // BUILD 51: only real questions; a fragment such as 'how delivery is structured, how projects are staffed' is dropped
      // a bridging 'if we could..., what would that mean/result in/be worth' question is Need-Payoff, not Implication
      if (cat === 'I' && /\b(if we (could|were able)|if this (were|was) (solved|addressed)|if that (were|was) (solved|addressed))\b/i.test(q) && /\bwhat would (that|this|it)\b/i.test(q)) cat = 'N';
      const better = classifyQuestion(q, cat); // BUILD 52
      if (better) cat = better;
      out.push({ cat, q, heading: m[3].replace(/^#+\s*/, '').trim() });
    }
  });
  return out;
}

// BUILD 52: the back-link tag now carries the whole sub-heading (cut at 12 words, never ending on a joining word or dash).
function strategyTag(heading) {
  let words = String(heading || '').replace(/[()]/g, '').trim().split(/\s+/).filter(Boolean);
  if (words.length > 12) words = words.slice(0, 12);
  while (words.length > 1 && /^(?:—|–|-|and|or|of|in|the|a|an|to|for|with|on|at)$/i.test(words[words.length - 1])) words.pop();
  return '(Strategy: ' + words.join(' ') + ')';
}

// BUILD 52: one plain guideline for the five question lists, given to the strategy and SPIN calls.
const SPIN_GUIDE = "S (situation) = context and basic information about the company, its set-up, people and process: things you could learn without anything being wrong. P (problem) = challenges, pain points, and gains that are wanted but not happening (a question asking what the biggest challenges are, or what he would like to see that is not happening, is P, never S). I (implication) = what follows if the problem keeps continuing and is not fixed: the consequences for time, cost, risk, people, customers and growth. N (need-payoff) = what would be gained or made possible once the problem is removed, ideally something the prospect can put a figure to ('if you overcame that, what would it mean for the business?' is N, never I; never 'would you like our product'). C (closing) = next steps: who else is involved, what he would need to see or hear before deciding, timing, introductions to other people (a question about who else might benefit, or who else needs to be aligned, is C, never S).";

// BUILD 52: a question that is clearly in the wrong list is moved. Returns the right letter, or null to leave it where it is.
function classifyQuestion(q, cat) {
  const t = String(q || '').replace(/\((?:from )?strategy:[^)]*\)/gi, ' ');
  if (cat !== 'C') {
    if (/\bwho else\b[^?]{0,80}\b(involved|aligned|part of|need(?:s|ed)? to|in the (?:room|conversation)|decision|sign)/i.test(t)) return 'C';
    if (/\bwhat would you (?:personally )?(?:need|want) (?:to (?:see|know|be|hear|understand)|before|in order)/i.test(t)) return 'C';
    if (/\bpeople in your network\b|\bwho might benefit\b|\banyone else (?:in|who)\b/i.test(t)) return 'C';
  }
  if (cat === 'I' || cat === 'P') {
    const ifClause = (t.match(/\bif\b[^,?]{0,100}/i) || [''])[0];
    if (ifClause
      && /\b(overcame|overcome|were (?:able to )?(?:addressed|solved|resolved|fixed|removed|closed|improved)|could (?:address|solve|resolve|fix|remove|close)|were able to (?:address|solve|resolve|fix|remove))\b/i.test(ifClause)
      && !/\b(not|n't|never|continues?|remains?|stays?|keeps?|persists?|without)\b/i.test(ifClause)
      && /\bwhat (?:would|could|will)\b[^?]*\b(mean|result|make possible|free|enable|be worth|change|look like)\b/i.test(t)) return 'N';
  }
  if (cat === 'S' && /\b(biggest|main|key|major)\b[^?]{0,40}\b(challenges?|pain points?|problems?|difficulties|frustrations?)\b/i.test(t)) return 'P';
  return null;
}

// BUILD 52: moves such questions to the list they belong in (the line, with its tag, is kept whole).
function refileSpin(sections) {
  const out = Object.assign({}, sections);
  const moved = [];
  Object.keys(CAT_TO_KEY).forEach((cat) => {
    const key = CAT_TO_KEY[cat];
    const keep = [];
    String(out[key] || '').split('\n').forEach((ln) => {
      if (/^\s*[-•*]\s+\S/.test(ln)) {
        const target = classifyQuestion(ln.replace(/^\s*[-•*]\s+/, ''), cat);
        if (target && target !== cat && CAT_TO_KEY[target]) { moved.push({ target, ln }); return; }
      }
      keep.push(ln);
    });
    out[key] = keep.join('\n');
  });
  moved.forEach((m) => {
    const key = CAT_TO_KEY[m.target];
    const base = (out[key] && !/\(not generated\)/.test(out[key])) ? String(out[key]).replace(/\s+$/, '') + '\n' : '';
    out[key] = base + m.ln;
  });
  return out;
}

function normQ(t) { return String(t || '').toLowerCase().replace(/\((?:from )?strategy:[^)]*\)/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }

// Guarantees the back-link: every strategy question is in the SPIN lists, tagged '(from Strategy: heading)'.
function ensureStrategyQuestions(spinSections, qs) {
  const out = Object.assign({}, spinSections);
  (qs || []).forEach((item) => {
    const key = CAT_TO_KEY[item.cat];
    if (!key) return;
    const tag = ' ' + strategyTag(item.heading);
    const probe = normQ(item.q).slice(0, 45);
    if (!probe) return;
    let found = false;
    const lines = String(out[key] || '').split('\n').map((ln) => {
      if (normQ(ln).indexOf(probe) !== -1) {
        found = true;
        return /\((?:from )?strategy:/i.test(ln) ? ln : ln.replace(/\s+$/, '') + tag;
      }
      return ln;
    });
    out[key] = lines.join('\n');
    if (!found) {
      const base = (out[key] && !/\(not generated\)/.test(out[key])) ? out[key].replace(/\s+$/, '') + '\n' : '';
      out[key] = base + '- ' + item.q + tag;
    }
  });
  return out;
}


// ---------- BUILD 53: date arithmetic and SPIN question clean-up, done in code ----------
const DER_MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function parseYm(v) {
  const m = String(v == null ? '' : v).trim().match(/^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?$/);
  if (!m) return null;
  const y = parseInt(m[1], 10); const mo = m[2] ? parseInt(m[2], 10) : null;
  if (y < 1900 || y > 2100) return null;
  if (mo !== null && (mo < 1 || mo > 12)) return null;
  return { y, m: mo };
}
function ymMonthsBetween(a, b) { return (b.y - a.y) * 12 + ((b.m || 1) - (a.m || 1)); }
function ymLabel(d) { return d.m ? DER_MON[d.m - 1] + ' ' + d.y : String(d.y); }
function spanWords(months) {
  const y = Math.floor(months / 12); const m = months % 12;
  const bits = [];
  if (y) bits.push(y + (y === 1 ? ' year' : ' years'));
  if (m || !y) bits.push(m + (m === 1 ? ' month' : ' months'));
  return bits.join(' ');
}
function derNum(n) { return Math.abs(n) >= 1000 ? Math.round(n).toLocaleString('en-US') : String(Math.round(n * 100) / 100); }
function derClean(x, max) { return String(x == null ? '' : x).replace(/\s+/g, ' ').replace(/[*_`#]/g, '').trim().slice(0, max || 100); }
function parseJsonArrayLoose(text) {
  const t = String(text || ''); const a = t.indexOf('['); const b = t.lastIndexOf(']');
  if (a < 0 || b <= a) return [];
  try { const v = JSON.parse(t.slice(a, b + 1)); return Array.isArray(v) ? v : []; } catch (e) { return []; }
}

// items: [{kind:'series', series, value, unit, as_of, where} | {kind:'start', what, as_of, where}]. Returns lines of text; every figure is worked out here.
function buildDerivedLines(items, now) {
  const today = now instanceof Date ? now : new Date();
  const nowYm = { y: today.getUTCFullYear(), m: today.getUTCMonth() + 1 };
  const lines = [];
  const series = new Map();
  for (const it of (Array.isArray(items) ? items : [])) {
    if (!it || typeof it !== 'object') continue;
    const when = parseYm(it.as_of);
    if (!when) continue;
    if (String(it.kind).toLowerCase() === 'start') {
      const what = derClean(it.what, 110); if (!what) continue;
      if (ymMonthsBetween(when, nowYm) < 0) continue;
      if (when.m) lines.push(`${what}: since ${ymLabel(when)}, which is ${spanWords(ymMonthsBetween(when, nowYm))} up to ${ymLabel(nowYm)} (calculated)`);
      else lines.push(`${what}: since ${when.y} (only the year is given), about ${nowYm.y - when.y} years up to ${nowYm.y} (calculated, approximate)`);
    } else if (String(it.kind).toLowerCase() === 'series') {
      const v = typeof it.value === 'number' ? it.value : parseFloat(String(it.value == null ? '' : it.value).replace(/,/g, ''));
      if (!Number.isFinite(v)) continue;
      const key = derClean(it.series, 90).toLowerCase(); if (!key) continue;
      if (!series.has(key)) series.set(key, { name: derClean(it.series, 90), unit: derClean(it.unit, 30), pts: [] });
      series.get(key).pts.push({ v, when });
    }
  }
  series.forEach((sr) => {
    const byDate = new Map(); let clash = false;
    sr.pts.forEach((pt) => { const k = ymLabel(pt.when); if (byDate.has(k) && byDate.get(k).v !== pt.v) clash = true; byDate.set(k, pt); });
    if (clash) return; // two different values for one date: a conflict for 'Check these', not something to calculate on
    const pts = [...byDate.values()].sort((a, b) => (a.when.y * 12 + (a.when.m || 1)) - (b.when.y * 12 + (b.when.m || 1)));
    const u = sr.unit ? ' ' + sr.unit : '';
    const pair = (a, b) => {
      const yearOnly = !a.when.m || !b.when.m;
      const gap = yearOnly ? `${b.when.y - a.when.y} years apart (year-only dates, approximate)` : `${spanWords(ymMonthsBetween(a.when, b.when))}${ymMonthsBetween(a.when, b.when) >= 12 ? ' (' + ymMonthsBetween(a.when, b.when) + ' months in all)' : ''} apart`;
      const d = b.v - a.v;
      const pct = a.v ? ` (${d >= 0 ? '+' : ''}${Math.round(d / Math.abs(a.v) * 1000) / 10}%)` : '';
      return `${sr.name}: ${derNum(a.v)}${u} (${ymLabel(a.when)}) to ${derNum(b.v)}${u} (${ymLabel(b.when)}) = ${gap}; change ${d >= 0 ? '+' : ''}${derNum(d)}${u}${pct} (calculated)`;
    };
    if (pts.length >= 2) {
      lines.push(pair(pts[0], pts[pts.length - 1]));
      if (pts.length >= 3) lines.push(pair(pts[pts.length - 2], pts[pts.length - 1]));
    }
    const last = pts[pts.length - 1];
    if (last.when.m) {
      const age = ymMonthsBetween(last.when, nowYm);
      if (age >= 0) lines.push(`${sr.name}: the latest dated figure, ${derNum(last.v)}${u}, is as of ${ymLabel(last.when)}, which is ${spanWords(age)} before ${ymLabel(nowYm)} (calculated)`);
    }
  });
  return lines.slice(0, 14);
}

function derivedBlockText(lines, now) {
  const iso = (now instanceof Date ? now : new Date()).toISOString().slice(0, 10);
  const head = `CALCULATED BY THE SYSTEM (worked out by a program from the dated facts above; today is ${iso}). Use these exactly when you need a time span, the age of a figure, a growth amount or a growth rate. Do not work out any other.`;
  if (!lines.length) return `\n\n${head}\n(None. No dated figures or start dates were found, so state no time span, age or growth figure.)`;
  return `\n\n${head}\n${lines.map((l) => '- ' + l).join('\n')}`;
}

async function buildDerivedBlock(confirmed_facts, now) {
  const when = now instanceof Date ? now : new Date();
  try {
    const body = String(confirmed_facts || '').slice(0, 16000);
    const res = await callClaude({
      model: 'claude-haiku-4-5-20251001',
      system: `You list DATED FIGURES from research facts as data. Use ONLY what the text says. Do NOT calculate, convert or round anything: a program does the arithmetic.
Reply with ONLY a JSON array (no other text) whose elements are:
{"kind":"series","series":"headcount - whole company","value":76,"unit":"employees","as_of":"2024-10","where":"source as written"}
{"kind":"start","what":"Jane Doe, CEO, joined the company","as_of":"2016-09","where":"source as written"}
Rules: include only entries whose date is written in the text (at least a year); as_of is YYYY-MM or YYYY. value is a plain number, without commas, in the unit the text uses. Give the SAME series name to the same measure of the same entity (so the program can compare them), and a different name for a different entity, unit or measure (revenue in crore and revenue in lakh are different series; the whole company and one division are different series). Use 'start' for a founding, joining, appointment or tenure start date. At most 25 entries. If there are none reply: []`,
      messages: [{ role: 'user', content: body }],
      max_tokens: 1500
    });
    const lines = buildDerivedLines(parseJsonArrayLoose(extractText(res)), when);
    return { block: derivedBlockText(lines, when), usage: res.usage, model: res.model };
  } catch (e) {
    return { block: derivedBlockText([], when), usage: null };
  }
}

// Drops repeated SPIN questions (keeping one tagged '(Strategy: ...)' in preference) and returns the sections.
function dedupeSpin(sections) {
  const out = Object.assign({}, sections);
  const owner = new Map(); // key -> { cat, idx, tagged }
  const lineSets = {};
  const order = ['S', 'P', 'I', 'N', 'C'];
  order.forEach((cat) => { lineSets[cat] = String(out[CAT_TO_KEY[cat]] || '').split('\n'); });
  const drop = {}; order.forEach((cat) => { drop[cat] = new Set(); });
  order.forEach((cat) => {
    lineSets[cat].forEach((ln, idx) => {
      if (!/^\s*[-•*]\s+\S/.test(ln)) return;
      const k = normQ(ln).slice(0, 60);
      if (k.length < 14) return;
      const tagged = /\((?:from )?strategy:/i.test(ln);
      if (!owner.has(k)) { owner.set(k, { cat, idx, tagged }); return; }
      const prev = owner.get(k);
      if (tagged && !prev.tagged) { drop[prev.cat].add(prev.idx); owner.set(k, { cat, idx, tagged }); } else { drop[cat].add(idx); }
    });
  });
  order.forEach((cat) => {
    if (!drop[cat].size) return;
    out[CAT_TO_KEY[cat]] = lineSets[cat].filter((_, i) => !drop[cat].has(i)).join('\n');
  });
  return out;
}

function contactNameRegex(prospect) {
  const stop = new Set(['mr', 'mrs', 'ms', 'dr', 'shri', 'smt', 'the', 'and']);
  const toks = [];
  [prospect && prospect.prospect_name, prospect && prospect.prospect_name_2].forEach((n) => {
    String(n || '').split(/[\s.,]+/).forEach((t) => { const x = t.trim(); if (x.length >= 3 && !stop.has(x.toLowerCase())) toks.push(x.replace(/[^A-Za-z\u00C0-\u024F'-]/g, '')); });
  });
  const uniq = [...new Set(toks.filter(Boolean))];
  if (!uniq.length) return null;
  return new RegExp("\\b(" + uniq.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ")(?:'s|\u2019s)?\\b", 'i');
}

// A question that names the contact is rewritten to the second person (one small call, only when needed); original kept if the rewrite fails a check.
async function rewriteThirdPerson(sections, prospect) {
  const re = contactNameRegex(prospect);
  const result = { sections, usage: null, model: null, rewritten: 0 };
  if (!re) return result;
  const flagged = [];
  Object.keys(CAT_TO_KEY).forEach((cat) => {
    const key = CAT_TO_KEY[cat];
    String(sections[key] || '').split('\n').forEach((ln, idx) => {
      if (/^\s*[-•*]\s+\S/.test(ln) && re.test(ln.replace(/\((?:from )?strategy:[^)]*\)/gi, ''))) flagged.push({ key, idx, ln });
    });
  });
  if (!flagged.length || flagged.length > 14) return result;
  try {
    const stripTag = (ln) => ln.replace(/^\s*[-•*]\s+/, '').replace(/\s*\((?:from )?strategy:[^)]*\)\s*$/i, '').trim();
    const res = await callClaude({
      model: 'claude-haiku-4-5-20251001',
      system: `Rewrite each sales-discovery question so it is said directly TO the contact, in the second person ('you', 'your'). Keep the meaning and keep it one question. Remove the contact's name. Return ONLY a JSON array of strings, one per input question, in the same order.`,
      messages: [{ role: 'user', content: JSON.stringify(flagged.map((f) => stripTag(f.ln))) }],
      max_tokens: 1200
    });
    const arr = parseJsonArrayLoose(extractText(res));
    result.usage = res.usage; result.model = res.model;
    if (arr.length !== flagged.length) return result;
    const next = Object.assign({}, sections);
    const lineSets = {};
    flagged.forEach((f, i) => {
      const q = String(arr[i] || '').replace(/\s+/g, ' ').trim();
      if (!q || q.length > 400 || re.test(q) || !/\?$/.test(q)) return;
      if (!lineSets[f.key]) lineSets[f.key] = String(next[f.key] || '').split('\n');
      const tag = (f.ln.match(/\s*(\((?:from )?strategy:[^)]*\))\s*$/i) || [])[1];
      lineSets[f.key][f.idx] = '- ' + q + (tag ? ' ' + tag : '');
      result.rewritten += 1;
    });
    Object.keys(lineSets).forEach((k) => { next[k] = lineSets[k].join('\n'); });
    result.sections = next;
    return result;
  } catch (e) {
    return result;
  }
}

// The plan must never mention its own internal rules.
function stripRuleMentions(text) {
  let t = String(text || '');
  t = t.replace(/\s*\((?:[^()]*\b(?:grounding rules?|per the rules|the rules above|my instructions|the instructions)\b[^()]*)\)/gi, '');
  t = t.split('\n').map((ln) => {
    if (!/\b(grounding rules?|per the (?:grounding )?rules|according to the (?:grounding )?rules|as the rules (?:say|require)|my instructions)\b/i.test(ln)) return ln;
    const parts = ln.split(/(?<=[.!?])\s+/);
    const kept = parts.filter((x) => !/\b(grounding rules?|per the (?:grounding )?rules|according to the (?:grounding )?rules|as the rules (?:say|require)|my instructions)\b/i.test(x));
    return kept.join(' ');
  }).join('\n');
  return t.replace(/\n{3,}/g, '\n\n');
}

// Business-size figures (money, percentages, counts of properties/rooms/people...) that appear in the plan but not in the facts.
const BIZ_NUM_RE = /(?:(?:₹|Rs\.?|INR|USD|US\$|\$)\s?\d[\d,]*(?:\.\d+)?(?:\s?(?:Cr|crore|lakh|million|billion|bn|mn|k))?|\d[\d,]*(?:\.\d+)?\s?(?:%|\+|Cr\b|crore|lakh|million|billion|bn\b|mn\b)|\d[\d,]*\+?\s(?:properties|rooms|keys|hotels|locations|branches|employees|staff|people|outlets|stores|clients|customers|plants|factories|offices|cities|countries))/gi;
function numKey(x) { return String(x).toLowerCase().replace(/[,\s]/g, '').replace(/rs\.?|inr|us\$|usd/g, '₹').replace(/₹/g, '').replace(/\$/g, ''); }
const EXAMPLE_LEAD_RE = /\b(e\.g\.|for example|for instance|such as|say|suppose|perhaps|imagine|like|if)\s*$/i;
// extraKnown: text from the seller's own material (call guide / company profile): figures there are the seller's, not the prospect's.
function findUnsupportedNumbers(planText, factsText, prospectText, extraKnown) {
  const known = String(factsText || '') + ' ' + String(prospectText || '') + ' ' + String(extraKnown || '');
  const knownKeys = new Set();
  (known.match(BIZ_NUM_RE) || []).forEach((m) => knownKeys.add(numKey(m)));
  const digitsOnly = (x) => (String(x).match(/\d[\d,]*(?:\.\d+)?/) || [''])[0].replace(/,/g, '');
  const knownDigits = new Set();
  (known.match(/\d[\d,]*(?:\.\d+)?/g) || []).forEach((n) => {
    const plain = n.replace(/,/g, '');
    knownDigits.add(plain);
    // BUILD 52: a rounded figure is not a new figure (2,015 for 2,015.09; 19,000 for 18,904)
    const f = parseFloat(plain);
    if (isFinite(f) && f >= 10) {
      knownDigits.add(String(Math.round(f)));
      knownDigits.add(String(Math.floor(f)));
      [2, 3, 4].forEach((sf) => knownDigits.add(String(Number(f.toPrecision(sf)))));
    }
  });
  const plan = String(planText || '');
  const seen = new Set(); const out = [];
  const re = new RegExp(BIZ_NUM_RE.source, 'gi');
  let mt;
  while ((mt = re.exec(plan)) !== null) {
    const m = mt[0];
    const k = numKey(m);
    if (seen.has(k)) continue;
    seen.add(k);
    if (knownKeys.has(k)) continue;
    if (knownDigits.has(digitsOnly(m))) continue;
    // a figure introduced as an example ("say 15%", "for example 20%") is not a claim
    if (EXAMPLE_LEAD_RE.test(plan.slice(Math.max(0, mt.index - 14), mt.index))) continue;
    out.push(m.trim());
  }
  return out.slice(0, 10);
}

// BUILD 52: growth multiples ('doubled', 'more than doubling') need two dated figures in the facts. Lists any such word the facts do not contain.
function findUnsupportedGrowthWords(planText, factsText) {
  const facts = String(factsText || '').toLowerCase();
  const re = /\b(?:(?:more than|over|nearly|almost)\s+)?(doubled|doubling|doubles|tripled|tripling|triples|quadrupled|quadrupling)\b/gi;
  const out = []; const seen = new Set(); let m;
  const plan = String(planText || '');
  while ((m = re.exec(plan)) !== null) {
    const stem = m[1].toLowerCase().slice(0, 5);
    const k = m[0].toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    if (facts.indexOf(stem) !== -1) continue;
    out.push(m[0]);
  }
  return out.slice(0, 4);
}

// Price statements are never allowed in a plan: remove any sentence that states a money figure together with a price word, and
// return what was removed so the seller is told.
const MONEY_RE = /(?:₹|Rs\.?|INR|USD|US\$|\$)\s?\d[\d,]*(?:\.\d+)?(?:\s?(?:Cr|crore|lakh|lakhs|million|billion|bn|mn|k))?/i;
const PRICE_WORD_RE = /\b(?:price|priced|pricing|fee|fees|quote|quoted|per (?:person|head|participant|seat|delegate|manager)|cost (?:of|for) (?:the|our|this) (?:programme|program|training|course)|(?:investment|cost) (?:of|per) [^.]{0,40}(?:person|manager|participant|head)|for \d+ (?:managers|people|participants|leaders|delegates|heads))\b/i;
function stripPriceStatements(text, removedOut) {
  return String(text || '').split('\n').map((ln) => {
    if (!MONEY_RE.test(ln)) return ln;
    const parts = ln.split(/(?<=[.!?])\s+/);
    const kept = parts.filter((x) => {
      const bad = MONEY_RE.test(x) && PRICE_WORD_RE.test(x);
      if (bad && removedOut) removedOut.push(x.trim().slice(0, 90));
      return !bad;
    });
    const joined = kept.join(' ');
    if (!joined.trim() && /^\s*[-•*]/.test(ln)) return '';
    return joined;
  }).join('\n').replace(/\n{3,}/g, '\n\n');
}

// BUILD 50 helpers -------------------------------------------------------------------------------------------------------------------
// Non-breaking and other unusual space characters become ordinary spaces (they glued words together in the PDF).
function fixSpaces(t) { return String(t || '').replace(/[\u00A0\u1680\u2000-\u200B\u202F\u205F\u3000]/g, ' '); }

// The founding year, when the facts state it ('Established in 2017', 'founded in 2017', 'incorporated on 10 March 2017').
function findFoundedYear(facts) {
  const m = String(facts || '').match(/\b(?:founded|established|incorporated|incorporation)\b[^.\n]{0,40}?\b((?:19|20)\d\d)\b/i);
  return m ? m[1] : '';
}
const AGE_NUM = '(?:\\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|twenty|thirty)';
const AGE_RE = new RegExp('(?:\\b(?:roughly|about|around|nearly|almost|some|over|more than)\\s+)?\\b' + AGE_NUM + '(?:\\s?(?:to|or|-|–)\\s?' + AGE_NUM + ')?[- ]years?[- ](?:old|in)(?=\\s*[,.;)]|\\s+and\\b|\\s+(?:old\\b|built\\b))', 'gi');
// 'roughly seven to eight years old' / 'seven to eight years in,' become 'founded in 2017' when the facts give that year.
function fixCompanyAge(text, year) {
  if (!year) return String(text || '');
  return String(text || '').replace(AGE_RE, 'founded in ' + year);
}

// The referrer's opinion is not a fact: a clause after a dash, or a sentence head before a dash, that says the referrer found / felt / thought / recommended is removed.
function stripReferrerOpinion(text, first) {
  const nm = String(first || '').replace(/[^A-Za-z\u00C0-\u024F'-]/g, '');
  if (!nm) return String(text || '');
  const verb = '(?:found|felt|thought|believed|considered|rated|valued|recommended|said|told|wanted|liked|loved)';
  const R = new RegExp('\\b' + nm + '\\s+' + verb + '\\b', 'i');
  const tail = new RegExp('\\s*(?:[—–]|,)\\s*(?:and\\s+)?(?:[^—–.\\n]*?\\b)?' + nm + '\\s+' + verb + '\\b[^.\\n]*', 'i');
  return String(text || '').split('\n').map((ln) => {
    if (!R.test(ln)) return ln;
    const t = ln.replace(tail, '');
    if (!R.test(t)) return t.replace(/\s+([.?!])/g, '$1');
    const head = ln.match(new RegExp('^(\\s*(?:[-•*]\\s+)?)[^—–\\n]*\\b' + nm + '\\s+' + verb + '\\b[^—–\\n]*\\s[—–]\\s+(?!without\\b)([\\s\\S]+)$', 'i'));
    if (head) return head[1] + head[2].charAt(0).toUpperCase() + head[2].slice(1);
    // last resort: drop any sentence that itself starts with '<referrer> found/thought/...'
    const lead = ln.match(/^(\s*(?:[-•*]\s+)?)([\s\S]*)$/);
    const SENT = new RegExp('^(?:and\\s+|but\\s+)?' + nm + '\\s+' + verb + '\\b', 'i');
    const kept = lead[2].split(/(?<=[.!?])\s+/).filter((x) => !SENT.test(x.trim()));
    return kept.length ? lead[1] + kept.join(' ') : '';
  }).join('\n');
}

// 'of equal standing' is not in the facts.
function stripEqualStanding(text) {
  return String(text || '').replace(/\s+of equal (?:standing|footing|status)\b/gi, '').replace(/\bequal\s+(?:[a-z]+\s+)?(tenure|experience|stakes?|partners?|co-?founders?)\b/gi, (mm) => mm.replace(/^equal\s+/i, ''));
}

// BUILD 51: the referrer's MOTIVES and guessed influence are not facts either. A clause such as ', and Vijay's decision to refer ... says something about the
// confidence he has placed in the programme' or '... from whatever Vijay shared' is removed; if it is the whole sentence the sentence goes.
function stripReferrerInference(text, first) {
  const nm = String(first || '').replace(/[^A-Za-z\u00C0-\u024F'-]/g, '');
  if (!nm) return String(text || '');
  const POSS = new RegExp('\\b' + nm + "(?:'|\u2019)s\\s+(?:decision|choice|view|opinion|impression|confidence|judge?ment|endorsement|recommendation|reasons?|motives?|willingness|experience of|faith)\\b", 'i');
  const SAID = new RegExp('\\b(?:whatever|anything|what|how much)\\s+(?:\\w+\\s+){0,2}?' + nm + '\\s+(?:has\\s+)?(?:shared|said|told|mentioned|felt|thought|passed on|relayed)\\b', 'i');
  const hit = (x) => POSS.test(x) || SAID.test(x);
  return String(text || '').split('\n').map((ln) => {
    if (!hit(ln)) return ln;
    const lead = ln.match(/^(\s*(?:[-\u2022*]\s+|\d+[.)]\s+)?)([\s\S]*)$/);
    const sents = lead[2].split(/(?<=[.!?])\s+(?=[A-Z"\u201C])/);
    const out = [];
    sents.forEach((sn) => {
      if (!hit(sn)) { out.push(sn); return; }
      const m = POSS.exec(sn) || SAID.exec(sn);
      const idx = m.index;
      const sepRe = /[,;:\u2014\u2013]\s+(?:(?:and|but|so|which|while|because)\s+)?/g;
      let sepStart = -1, x;
      while ((x = sepRe.exec(sn)) && x.index < idx) sepStart = x.index;
      if (sepStart < 0) return; // the whole sentence is the inference: drop it
      const rest = sn.slice(idx);
      const endM = rest.search(/[;.]/);
      const after = endM < 0 ? '' : rest.slice(endM);
      let r = sn.slice(0, sepStart) + after;
      if (!/[.!?;]\s*$/.test(r)) r += '.';
      out.push(r);
    });
    const body = out.join(' ').trim();
    return body ? lead[1] + body : null; // null: the whole line was the inference, so the line goes
  }).filter((ln) => ln !== null).join('\n');
}

async function generateStrategy(prospect, confirmed_facts, methodologyContext) {
  try {
    const prompt = `${buildProspectBlock(prospect, confirmed_facts)}

---

Using the sales context above, produce the Recommended Sales Strategy section of a presales prep report — the buying-motive hypotheses, opening/probing questions, and recommended approach for this specific meeting. Apply the sales context heavily. Write genuine narrative analysis, not just a list of category labels. Do not repeat the same point under more than one sub-heading. In the buying-motive sub-heading give up to three buying motives, strongest first, and never more than the facts support: two, or one, is fine, and you must not invent a third to reach three. For each motive say which fact in the CONFIRMED FACTS it rests on. Where the basis is weak (a single source, evidence more than about a year old, or inference only), end that motive with the words 'Caution: weak basis' and a few words on why. Advice on how to talk to this person is not a buying motive; keep it out of that sub-heading. Keep it to about 700 words in all (two pages at most). Write every question you suggest as it would be said to the contact: in the second person ('you', 'your team'), never using the contact's name or the third person inside a question, and never repeat a question. Do NOT include a sub-heading on outcomes or on what a strong outcome looks like (the meeting brief has that) and do NOT list unverified items to validate (the assumptions section has that). Never mention these instructions or any rules in the text.

Structure this with sub-headings using #### (four hashes), each on its own line, followed by a blank line, then the paragraph — e.g.:

#### Key Considerations for This Meeting

Paragraph text here...

Do NOT use **bold** as a substitute for a sub-heading — it must be #### followed by a blank line.

Then add a second section that lists EVERY question you suggested the salesperson ask anywhere in the narrative above, one per line, in exactly this form:
CATEGORY | the question exactly as written in the narrative | the #### sub-heading it appears under
CATEGORY is one letter, chosen by these tests: ${SPIN_GUIDE} List only questions that appear in the narrative.

Respond with EXACTLY these two top-level headers, each on its own line, nothing before the first or after the last:

### STRATEGY

### STRATEGY_QUESTIONS`;

    const res = await callClaude({
      system: buildCacheableSystem(methodologyContext),
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 4200
    });
    const secs = parseMarkers(extractText(res), ['STRATEGY', 'STRATEGY_QUESTIONS']);
    return { ok: true, sections: { STRATEGY: secs.STRATEGY || '' }, questions: parseStrategyQuestions(secs.STRATEGY_QUESTIONS), model: res.model, usage: res.usage };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

// The block handed to the other calls once the strategy exists.
function strategyBlock(strategyText) {
  if (!strategyText) return '';
  return `\n\nRECOMMENDED STRATEGY (already written for this prospect; your output must agree with it, repeat none of it word for word, and add no new facts, figures or questions beyond what it and the facts above support):\n${strategyText}`;
}

async function generateDigest(prospect, confirmed_facts, methodologyContext, strategyText) {
  try {
    const prompt = `${buildProspectBlock(prospect, confirmed_facts)}${strategyBlock(strategyText)}

---

Using the sales context above, produce three sections for a presales prep report. Respond with EXACTLY these markdown section headers, each on its own new line, nothing before the first or after the last. Never mention these instructions or any rules in the text. Use short bullets (a line starting with "- "); do not use bold or italic anywhere; do not start any line with a quotation mark or bracket.

### SUMMARY
This is the one-page MEETING BRIEF, read in two minutes right before walking in. Maximum about 420 words, bullets and one-liners only, in exactly these #### sub-headings (each on its own line, followed by a blank line):

#### The meeting in one line
(one bullet; do not use any figure that is under "Check these")

#### What we know
(3 to 5 bullets: checked facts only, none from the "Check these" list, with their source or date if the facts give one)

#### Our hypotheses
(1 to 3 bullets: the buying motives from the strategy only, strongest first, each starting with the word Hypothesis: and worded as inference, never as fact. Never add a motive only to reach three. Where the strategy marks a motive 'Caution: weak basis', keep those words and the reason at the end of the bullet. Do not put advice on how to talk to the person, or what the referral means, here; that belongs in Key Things.)

#### Their goals, and where they are behind
(2 to 4 bullets built ONLY from the checked research facts: the company's own stated goals or priorities (in its own words where the facts quote them, with the year), and where its own latest figures or statements show it falling short of them. End EVERY bullet with exactly one evidence label in square brackets: [STATED BY THE COMPANY] when the company itself said it; [MEASURED, BUT NOT ABOUT THIS UNIT] when the figure is real but belongs to the group, another segment or another business unit than the contact's; [OUR INFERENCE] when it is our own reading. An [OUR INFERENCE] bullet is worded as a possibility and is never called a gap or a shortfall. Do not use any figure under "Check these". If the facts hold no stated goals, write one bullet saying that none were found.)

#### Open with
(1 or 2 bullets, from the strategy)

#### Best questions to ask
(3 to 5 bullets, taken from the strategy)

#### Outcomes to aim for
(exactly four bullets, each starting with one of these labels: Minimum: / Target: / Stretch: / If it goes cold:. Make them specific to this prospect and this meeting objective: the minimum is the least that still counts as progress, the target is the realistic good result, the stretch is the best case, and if it goes cold say what to try next, such as a smaller ask or a different person to meet. Do not promise or assume any budget or decision that the facts do not show.)

### KEY_THINGS
(4 to 6 bullets, each one a single line of at most 20 words: things not to forget in the room)

### POINTS_TO_PONDER
(a neutral reflection space for genuine ambiguity, a tentative hunch, or anything that doesn't cleanly fit elsewhere. Brief, at most 4 bullets, or, only if there is no bullet at all, one plain line saying nothing further needs flagging. Never both bullets and that line; never manufacture content just to fill this section.)`;

    const res = await callClaude({
      system: buildCacheableSystem(methodologyContext),
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2900
    });
    return { ok: true, sections: parseMarkers(extractText(res), ['SUMMARY', 'KEY_THINGS', 'POINTS_TO_PONDER']), model: res.model, usage: res.usage };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function isHrRole(position) {
  if (!position) return false;
  const hrKeywords = /\b(HR|human resources?|people( ops| team| function)?|talent|L\s?&\s?D|learning\s*&?\s*development|CHRO|CPO|chief people)\b/i;
  return hrKeywords.test(position);
}

async function generateSpin(prospect, confirmed_facts, methodologyContext, strategyText, strategyQs) {
  try {
    const hrContact = isHrRole(prospect.position);
    const hrCaution = hrContact
      ? `\n\nIMPORTANT — this contact's role ("${prospect.position}") is an HR/People-function role, not a business-operations role. For Need-Payoff Questions specifically: business-revenue framing (asking what a result would be "worth" in revenue or cost-savings terms) often does not fit what HR actually owns or can answer. Frame Need-Payoff questions instead around outcomes HR genuinely owns — succession planning, high-potential development, capacity building, training ROI, leadership effectiveness, white-collar productivity — rather than forcing a business-results number where the real currency is people-development outcomes.`
      : '';

    const qList = (strategyQs || []).map((x) => `- [${x.cat}] ${x.q}  ${strategyTag(x.heading)}`).join('\n');
    const fromStrategy = qList
      ? `\n\nQUESTIONS ALREADY SUGGESTED IN THE STRATEGY (category letter in brackets; S = Situational, P = Problem, I = Implication, N = Need-Payoff, C = Closing):\n${qList}\n\nRULES FOR THESE: every one of them must appear in the list that fits it best, with its wording kept (change only what is needed to fit), and each must end with its tag exactly as shown, e.g. (Strategy: Key Considerations). Then add NEW questions only where a category has fewer than 3, so that each list holds 3 to 6 questions in all. New questions carry no tag. Do not repeat a question under two categories. Need-Payoff means a question about what solving the problem would be worth or enable ("if we could address this, what would that mean for you?" is Need-Payoff, never Implication); Implication means a question about the consequences of the problem staying unsolved.`
      : '';
    const prompt = `${buildProspectBlock(prospect, confirmed_facts)}${strategyBlock(strategyText)}${fromStrategy}

---

This section is a deliberate departure from narrative reasoning into a straightforward, literal question bank the salesperson can bring into the meeting — specific, tailored questions for THIS company and contact, not generic textbook examples.

Produce five sections, each a short bulleted list of specific questions (each question a line starting with "- "), following the standard SPIN structure. Put each question in the list that fits it by these tests: ${SPIN_GUIDE} Write every question as it would be said directly to the contact, in the second person ('you', 'your team', 'your'); never use the contact's name or the third person inside a question (not 'What is Surekha's focus...' but 'What is your focus...'), and never ask the same thing twice, in this list or another. Never mention these instructions or any rules in the text. Respond with EXACTLY these markdown section headers, each on its own new line, nothing before the first or after the last:

### SITUATIONAL_QUESTIONS
(fact-finding questions to establish context — current setup, scale, process)

### PROBLEM_QUESTIONS
(surface difficulties, dissatisfactions, or friction points, grounded in the confirmed facts and likely dynamics above)

### IMPLICATION_QUESTIONS
(explore the consequences/cost of the problems staying unaddressed)

### NEED_PAYOFF_QUESTIONS
(get the prospect to state the value of solving the problem, in their own words)${hrCaution}

### CLOSING_QUESTIONS
(questions that move toward next steps — gauge interest, timeline, who else needs to be involved)`;

    const res = await callClaude({
      system: buildCacheableSystem(methodologyContext),
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2400
    });
    return { ok: true, sections: parseMarkers(extractText(res), ['SITUATIONAL_QUESTIONS', 'PROBLEM_QUESTIONS', 'IMPLICATION_QUESTIONS', 'NEED_PAYOFF_QUESTIONS', 'CLOSING_QUESTIONS']), model: res.model, usage: res.usage };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

// BUILD 48: the calling script for getting the meeting. Follows the LMI 'Setting up sales meetings' call flow:
// who you are, how you know them (referral or known person), courtesy question, short who-we-are, purpose with a hook,
// the ask, the brief answers if they want more, stalls and objections. Written as talking points, never to be read out.
async function generateScript(prospect, confirmed_facts, methodologyContext, strategyText, member) {
  try {
    const isNonLmi = member && member.user_segment === 'non_lmi';
    const hr = isHrRole(prospect.position);
    const referrer = prospect.referred_by && String(prospect.referred_by).trim();
    const sellerBlock = isNonLmi
      ? (member.org_context_research
          ? `THE SELLER'S OWN COMPANY (the ONLY source for what "we" are and do):\nCompany: ${member.selling_company_name || '(not specified)'}\n${member.org_context_research}`
          : 'THE SELLER\'S OWN COMPANY: no profile is saved. Write the who-we-are line as a placeholder the seller fills in, [one line on who we are and what we do], and do not invent anything about the seller\'s company.')
      : `LMI CALL GUIDE (the ONLY source for what "we" are and do, and for the call flow, hooks, brief answers and objection handling):\n${CALL_GUIDE_LMI || '(guide not loaded: use only the LMI details in the sales context above)'}`;
    const hookType = hr
      ? 'The contact is in an HR / people role: frame the hook around building the leadership pipeline, succession, development of high-potential people, effectiveness and a clear return on training spend (for an LMI seller use the HR hook in the guide).'
      : 'The contact is likely an owner, CEO or business head: frame the hook around measurable results that lift the top line and bottom line, and a clear return on the investment (for an LMI seller use the owner/CEO hook in the guide).';
    const opening = referrer
      ? `The prospect record says this contact was referred by: ${referrer}. Use the referral opening: "I got your number from ${referrer}". Do not write a known-person version, and do not say what ${referrer} said or thought about the meeting.`
      : 'The prospect record names no referrer. Give two short alternative openings, labelled "If you already know them" (a VERY short catch-up) and "If someone introduced you" (use [name of person]).';

    const prompt = `${buildProspectBlock(prospect, confirmed_facts)}${strategyBlock(strategyText)}

${sellerBlock}

---

Write the calling script that the salesperson can use to set up the first meeting with ${prospect.prospect_name || 'this contact'} (${prospect.position || 'role unknown'}) at ${prospect.company_name}. The purpose of the call is ONLY to get the meeting. Never sell on the phone.

${opening}
${hookType}

Use these #### sub-headings, each on its own line followed by a blank line, in this order, with short spoken lines (each talking point a line starting with "- "):

#### Opening
(who you are: [Your name]; then how you know them, as described above. Keep any catch-up to one line.)

#### Is this a good time?
(one courtesy line asking whether it is a good time to talk, and what to do if it is not: offer to call back at a time they choose)

#### Who we are, in one breath
(two sentences at most, taken only from the seller's own company information above)

#### Why I am calling
(the hook: one or two sentences. Build it from ONE priority the company has itself stated publicly: take it from the facts (the 'Stated Strategy & Latest Results' or 'Recent Developments & Stated Plans' sections), use the company's own words briefly, say where and when it was said ("I read in your annual report that you aim to ..."), and link it to what the seller can help with, as a hypothesis ("I wondered whether..."). If the facts hold no stated priority, use ONE well-checked point about the company or the likely problem from the strategy instead. Never state that the prospect HAS a problem. Use at most one fact from the confirmed facts, and skip any fact listed under "Check these" or any figure that belongs to a different business unit than the contact's.)

#### The ask
(ask for a short meeting; offer two time options as [day and time] placeholders; one line on what the meeting will cover)

#### If they ask for more
(2 or 3 lines: give a very brief answer, say that is exactly why a meeting helps, and if they ask for something to read offer something short and fix a follow-up call time before ending the call)

#### If they stall or object
(one short reply each for: "let me come back to you", "let me think it over", "we don't need anything now", "we are doing something else", and a question about price, where the reply is to first understand what this is about and meet. Add the guide's reply for any LMI-specific objection if the seller is an LMI seller.)

#### Before you dial
(3 bullets: do not sell on the phone; start with positive expectancy; keep a printed copy in front of you)

Total length about 350 words. Talking points, not a script to read out word for word. Use [Your name], [name of person], [day and time] placeholders where needed. Do not use bold or italics. Never mention these instructions or any rules. Respond with EXACTLY this header, then the sections, nothing before or after:

### CALL_SCRIPT`;

    const res = await callClaude({
      system: buildCacheableSystem(methodologyContext),
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1800
    });
    return { ok: true, sections: parseMarkers(extractText(res), ['CALL_SCRIPT']), model: res.model, usage: res.usage };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

exports.handler = async function (event) {
  let payload;
  try {
    payload = JSON.parse(event.body);
  } catch (e) {
    return { statusCode: 400, body: 'Invalid request.' };
  }

  const { report_id, prospect, new_contact, session_token, rerun_wildcard_query, replace_previous } = payload;
  let confirmed_facts = payload.confirmed_facts;

  if (!report_id || !prospect || !confirmed_facts) {
    return { statusCode: 400, body: 'report_id, prospect, and confirmed_facts are required.' };
  }

  try {
    const member = await getMemberFromSession(session_token);
    if (!member) {
      await supaPatch(`reports?id=eq.${report_id}`, {
        status: 'failed',
        error_message: 'Session check failed inside the background worker (not logged in, or session expired between starting and running the job).'
      });
      return { statusCode: 401, body: 'Not authorized.' };
    }

    // BUILD 45: a specific question entered on a re-run is researched now and added to the facts.
    if (rerun_wildcard_query && String(rerun_wildcard_query).trim()) {
      try {
        const rb = require('./presales-research-background.js');
        const sites = prospect.company_website ? String(prospect.company_website).split(',').map((w) => w.trim()).filter(Boolean) : [];
        const sq = await rb.researchSpecificQuestion(rerun_wildcard_query, prospect.company_name, sites, null, [prospect.notes, prospect.meeting_objective].filter(Boolean).join(' | '), prospect.prospect_name);
        if (sq) {
          confirmed_facts = confirmed_facts + '\n\n' + rb.specificQuestionSection(sq);
          if (sq.usage) { try { await logApiUsage({ member_id: member.id, report_id, function_name: 'presales-generate-background', action: 'specific_question', model: sq.model, claudeResponse: { usage: sq.usage } }); } catch (e) { /* cosmetic */ } }
        }
      } catch (e) { /* the plan is still generated without it */ }
    }

    const isNonLmi = member.user_segment === 'non_lmi';
    let METHODOLOGY_CONTEXT = isNonLmi ? SPIN_CONTEXT : LMI_CONTEXT;
    const METHODOLOGY_LOAD_ERROR = isNonLmi ? SPIN_CONTEXT_LOAD_ERROR : LMI_CONTEXT_LOAD_ERROR;
    const METHODOLOGY_LABEL = isNonLmi ? 'spin-context.md' : 'lmi-context.md';

    // BUILD 40: pre-built industry context library — see
    // meeting-analysis-background.js for the full rationale, identical
    // pattern here.
    if (isNonLmi && member.industry_context_id) {
      try {
        const industryRows = await supaGet(`industry_contexts?id=eq.${member.industry_context_id}&select=industry_name,context_content`);
        if (industryRows.length) {
          METHODOLOGY_CONTEXT += `\n\n---\n\n## Industry Context: ${industryRows[0].industry_name}\n${industryRows[0].context_content}`;
        }
      } catch (e) {
        // A failed lookup shouldn't block the whole report.
      }
    }
    if (isNonLmi && member.org_context_research) {
      METHODOLOGY_CONTEXT += `\n\n---\n\n## The Salesperson's Own Company (for your grounding — this is who THEY work for, not the prospect)\nCompany: ${member.selling_company_name || '(not specified)'}\n${member.org_context_research}`;
    }

    if (METHODOLOGY_LOAD_ERROR) {
      await supaPatch(`reports?id=eq.${report_id}`, {
        status: 'failed',
        error_message: `${METHODOLOGY_LABEL} failed to load: ` + METHODOLOGY_LOAD_ERROR
      });
      return { statusCode: 200, body: 'done (failed - context load)' };
    }

    // BUILD 19: perspective-shift — when a rerun reveals the real
    // decision-maker is someone different from the prospect's original
    // contact, new_contact is set. Fetch the previous report SERVER-
    // SIDE (never trusting client-supplied "previous content"), and
    // generate fresh content using the new contact as primary
    // perspective. Combined with the old content AFTER generation.
    //
    // BUILD 44: the fetch below now runs UNCONDITIONALLY — a previous
    // complete report is preserved-and-appended-to on ANY rerun, not only
    // when a new contact is named. new_contact still only affects whose
    // perspective the new content is generated from, and which marker text
    // appendPerspective uses below.
    let previousReport = null;
    let generationProspect = prospect;
    try {
      const priorRows = await supaGet(
        `reports?prospect_id=eq.${prospect.id}&report_type=eq.presales_prep&status=eq.complete&select=*&order=created_at.desc&limit=1`
      );
      if (priorRows.length) previousReport = priorRows[0];
    } catch (e) {
      // If the lookup fails, proceed as a first-time-shaped generation rather
      // than blocking the whole report over a missing "previous report to
      // append to."
    }
    if (new_contact && new_contact.name) {
      generationProspect = { ...prospect, prospect_name: new_contact.name, position: new_contact.role || prospect.position };
    }

    // BUILD 48: Strategy first, then everything else from it. If the strategy fails the others still run on the facts alone
    // (the old behaviour), so one failed call never loses the whole plan.
    // BUILD 53: dated figures and start dates are listed by a small step; a program works out every span and growth figure, and the AI may only quote them.
    const derived = await buildDerivedBlock(confirmed_facts, new Date());
    const factsForAi = confirmed_facts + derived.block; // never saved back to the report: confirmed_facts below stays exactly as written
    if (derived.usage) { try { await logApiUsage({ member_id: member.id, report_id, function_name: 'presales-generate-background', action: 'dated_figures', model: derived.model, claudeResponse: { usage: derived.usage } }); } catch (e) { /* cosmetic */ } }

    const strategyResult = await generateStrategy(generationProspect, factsForAi, METHODOLOGY_CONTEXT).catch((e) => ({ ok: false, error: e.message }));
    const strategyText = strategyResult.ok ? (strategyResult.sections.STRATEGY || '') : '';
    const strategyQs = strategyResult.ok ? (strategyResult.questions || []) : [];

    const [factsSettled, digestSettled, spinSettled, scriptSettled] = await Promise.allSettled([
      generateFacts(generationProspect, factsForAi, strategyText),
      generateDigest(generationProspect, factsForAi, METHODOLOGY_CONTEXT, strategyText),
      generateSpin(generationProspect, factsForAi, METHODOLOGY_CONTEXT, strategyText, strategyQs),
      generateScript(generationProspect, factsForAi, METHODOLOGY_CONTEXT, strategyText, member)
    ]);

    // order kept as before for the rest of this function: facts, strategy, digest, spin, then script
    const results = [factsSettled, strategyResult, digestSettled, spinSettled, scriptSettled].map((r) =>
      r && r.status ? (r.status === 'fulfilled' ? r.value : { ok: false, error: r.reason?.message || 'Unknown error' }) : r
    );

    const sectionNames = ['facts', 'strategy', 'digest', 'spin', 'script'];
    await Promise.all(results.map((r, i) =>
      r.usage
        ? logApiUsage({ member_id: member.id, report_id, function_name: 'presales-generate-background', action: sectionNames[i], model: r.model, claudeResponse: { usage: r.usage } })
        : Promise.resolve()
    ));

    if (results.slice(0, 4).every((r) => !r.ok)) {
      await supaPatch(`reports?id=eq.${report_id}`, {
        status: 'failed',
        error_message: 'Report generation failed on every section.'
      });
      return { statusCode: 200, body: 'done (failed - all sections)' };
    }

    const allSections = Object.assign({}, ...results.filter((r) => r.ok).map((r) => r.sections));
    const failedParts = [];
    if (!results[0].ok) failedParts.push('Dynamics / Assumptions');
    if (!results[1].ok) failedParts.push('Recommended Sales Strategy');
    if (!results[2].ok) failedParts.push('Meeting Brief / Key Things / Points to Ponder');
    if (!results[3].ok) failedParts.push('SPIN Questions');
    if (!results[4].ok) failedParts.push('Calling script');

    // Back-link: every strategy question appears in the SPIN lists, tagged (from Strategy: ...).
    let spinSections = {};
    if (results[3].ok) {
      spinSections = ensureStrategyQuestions(results[3].sections, strategyQs);
    } else if (strategyQs.length) {
      spinSections = ensureStrategyQuestions({}, strategyQs); // the strategy's own questions still reach the SPIN tab
    }
    spinSections = refileSpin(spinSections); // BUILD 52: a question clearly in the wrong list is moved
    // BUILD 53: repeated questions are dropped, and a question that names the contact is rewritten to the second person.
    try {
      spinSections = dedupeSpin(spinSections);
      const rw = await rewriteThirdPerson(spinSections, generationProspect);
      spinSections = rw.sections;
      if (rw.usage) { try { await logApiUsage({ member_id: member.id, report_id, function_name: 'presales-generate-background', action: 'spin_rewrite', model: rw.model, claudeResponse: { usage: rw.usage } }); } catch (e) { /* cosmetic */ } }
    } catch (e) { /* the lists stay as written */ }
    const haveSpin = results[3].ok || strategyQs.length > 0;

    // Clean-up applied to every written section: no mention of internal rules.
    const removedPrice = [];
    const foundedYear = findFoundedYear(confirmed_facts);
    const refFirst = String(generationProspect.referred_by || prospect.referred_by || '').trim().split(/[\s,(]+/)[0];
    const clean = (t) => fixSpaces(stripEqualStanding(stripReferrerInference(stripReferrerOpinion(fixCompanyAge(stripPriceStatements(stripRuleMentions(t), removedPrice), foundedYear), refFirst), refFirst)));

    // BUILD 49: the research facts are no longer copied into this tab; they stay on the report row and the app shows them as the Annexure.
    const detailed = [
      '## Recommended Sales Strategy', clean(allSections.STRATEGY) || '(not generated)',
      '', '## Likely Organizational Dynamics', clean(allSections.LIKELY_DYNAMICS) || '(not generated)',
      '', '## Assumptions to Validate', clean(allSections.ASSUMPTIONS) || '(not generated)'
    ].join('\n');

    const briefText = clean(allSections.SUMMARY || '');
    const keyThings = clean(allSections.KEY_THINGS || '');

    const spinIntro = 'These could be possible question types to draw on for this meeting — not a script, a menu to pick from. A question tagged "(Strategy: ...)" is one the Recommended Sales Strategy also suggests, under that sub-heading.\n\n';
    let spin = haveSpin ? [
      spinIntro,
      '### Situational Questions', clean(spinSections.SITUATIONAL_QUESTIONS) || '(not generated)',
      '', '### Problem Questions', clean(spinSections.PROBLEM_QUESTIONS) || '(not generated)',
      '', '### Implication Questions', clean(spinSections.IMPLICATION_QUESTIONS) || '(not generated)',
      '', '### Likely Need-Payoff Questions', clean(spinSections.NEED_PAYOFF_QUESTIONS) || '(not generated)',
      '', '### Closing Questions', clean(spinSections.CLOSING_QUESTIONS) || '(not generated)'
    ].join('\n') : '';
    // The calling script is the LAST thing in the report.
    if (results[4].ok && allSections.CALL_SCRIPT) {
      spin += (spin ? '\n\n' : '') + '## In case you are yet to reach out, a good opening line would be...\n\n' + clean(allSections.CALL_SCRIPT);
    }

    // Numbers check: business figures in the plan that the facts do not contain.
    const planAll = [detailed, briefText, keyThings, spin].join('\n');
    const prospectText = [generationProspect.company_name, generationProspect.notes, generationProspect.meeting_objective, generationProspect.referred_by].join(' ');
    const sellerKnown = (isNonLmi ? String(member.org_context_research || '') : CALL_GUIDE_LMI) + '\n' + String(METHODOLOGY_CONTEXT || ''); // BUILD 53: figures from the sales context (the LMI case figures) are not 'numbers to check'
    const odd = findUnsupportedNumbers(planAll, factsForAi, prospectText, sellerKnown);
    const oddGrowth = findUnsupportedGrowthWords(planAll, factsForAi); // BUILD 52

    let ponder = clean(allSections.POINTS_TO_PONDER || '');
    // 'nothing further needs flagging' alongside real bullets contradicts itself: drop that line
    if (/^\s*[-•*]\s+\S/m.test(ponder)) {
      ponder = ponder.split('\n').filter((ln) => !/nothing further (needs|to) (flag|be flag)/i.test(ln) && !/^\s*(?:no|nothing)\b[^\n]*\bflagging\b/i.test(ln)).join('\n').replace(/\n{3,}/g, '\n\n').trim();
    }
    if (ponder && !/nothing further/i.test(ponder)) {
      ponder += '\n\nThe above might matter, might not matter — you judge.';
    }
    if (odd.length) {
      ponder += (ponder ? '\n\n' : '') + 'Numbers to check before you quote them: the plan contains these figures, and they do not appear in the research facts: ' + odd.join('; ') + '. Some may be the AI\'s own calculations or examples. Confirm each before using it with the prospect.';
    }
    if (oddGrowth.length) {
      ponder += (ponder ? '\n\n' : '') + 'Growth claims to check: the plan says "' + oddGrowth.join('", "') + '", but the research facts do not give the two dated figures that would show it. Confirm before saying it to the prospect.';
    }
    if (removedPrice.length) {
      ponder += (ponder ? '\n\n' : '') + 'Price: the plan does not quote prices. ' + removedPrice.length + ' sentence(s) that stated a price or a total were removed. If price comes up, understand what it is about and meet to discuss it.';
    }
    if (failedParts.length > 0) {
      ponder += (ponder ? '\n\n' : '') + `(Note: generation of ${failedParts.join(', ')} didn't complete — you may want to rerun.)`;
    }

    // BUILD 44 / 48: a previous complete report is added to when the user chooses so (or names a new contact). The default on a re-run is
    // now REPLACE: the facts box already carries everything from the old research, so the new plan is complete by itself.
    const keepOld = !!previousReport && ((new_contact && new_contact.name) || replace_previous === false);
    function appendPerspective(oldContent, newContent) {
      if (!keepOld) return newContent;
      const marker = (new_contact && new_contact.name)
        ? `\n\n---\n\n## Updated Perspective — Meeting with ${new_contact.name}${new_contact.role ? ', ' + new_contact.role : ''} (Generated ${new Date().toLocaleDateString()})\n\n`
        : `\n\n---\n\n## Updated — New Information Added (Generated ${new Date().toLocaleDateString()})\n\n`;
      return (oldContent || '(no prior content)') + marker + newContent;
    }

    const finalDetailed = appendPerspective(previousReport?.ai_output_detailed, detailed);
    const finalSummary = appendPerspective(previousReport?.ai_output_summary, briefText);
    const finalExtra = appendPerspective(previousReport?.ai_output_extra, keyThings);
    const finalSpin = appendPerspective(previousReport?.ai_output_spin, spin);

    await supaPatch(`reports?id=eq.${report_id}`, {
      ai_output_detailed: finalDetailed,
      ai_output_summary: finalSummary,
      ai_output_extra: finalExtra,
      ai_output_ponder: ponder,
      ai_output_spin: finalSpin,
      confirmed_facts, // BUILD 49: includes the answer to a specific question asked on a re-run; shown as the Annexure
      status: 'complete'
    });

    return { statusCode: 200, body: 'done' };
  } catch (err) {
    try {
      await supaPatch(`reports?id=eq.${report_id}`, {
        status: 'failed',
        error_message: 'Server error: ' + err.message
      });
    } catch (e2) {
      // If even the failure-update fails, there's nothing more we can
      // do from here.
    }
    return { statusCode: 200, body: 'done (failed - exception)' };
  }
};

exports._test = { buildDerivedLines, derivedBlockText, dedupeSpin, contactNameRegex, rewriteThirdPerson, parseYm };
