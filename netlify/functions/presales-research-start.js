// PREPDO — presales-research-start.js
// BUILD 94 | 2026-12-19 (ships in the Build 94.6 package): also accepts the optional 'division' (division or business unit of the meeting, typed in the app) and passes it to the research. Nothing else changes.
// BUILD 93 | 2026-11-28: also accepts the prospect's country (chosen in the app) and passes it on, so the research looks in that
// country's registry and business press first. Nothing else changes.
// BUILD 91b | 2026-11-27: also accepts site_text (text the salesperson pasted from the company's website, for the
// second try after 'not enough public data') and passes it on. Nothing else changes.
// BUILD 91 | 2026-11-26: also passes the prospect's Notes and Meeting objective (notes_text) to the research, so a
// company number typed there reaches it. Nothing else changes.
// BUILD 90 | 2026-11-22: no double charge if research for the same prospect is already running
// (last 15 minutes); the running report is returned. Credit check uses the live (editable) rates.
// BUILD 6 | 2026-10-11 (ships in the Build 89 package)
// Uses canActOn() instead of isInScope() (_lib.js 26): the same rule as before for who may
// run this — the platform admin, the owner, or LMI staff for their HOME organization —
// so the wider "see another organization's prospects" scope never lets anyone spend credits
// or write there.
// The report now takes the prospect's organization.
//
// BUILD 5 | 2026-09-30
// Wildcard topic: if the prospect row has wildcard_query set (captured at
// New Prospect setup — see prospects.js), it's passed through to the
// background function as a 13th research topic. Nothing changes here if it's
// absent — the fetch already pulls the whole prospect row (select=*), so this
// is just reading one more field off something already in hand, not an extra
// query.
//
// BUILD 3 | 2026-09-24 (run-based; never released)
// Credits: the 12-topic research pass costs PRICES.research credits, charged
// here at the start (research is a real cost — 12 web-search calls). The balance
// must cover a WHOLE Presales Prep cycle (research + report) before research
// starts, so nobody can spend on research and then be unable to generate the
// report. The charge is linked to the research row in credit_ledger and refunded
// if the research never starts. Retrying failed topics (presales-research.js) and
// the automatic retry pass inside the background function are FREE.
// Roleplay-only, expired, deactivated accounts are refused; the prospect must be
// one the caller may access.
//
// BUILD 3 | 2026-09-24 (run-based; never released)
// BUILD 2 | 2026-09-24
// Real bug: the background trigger fetch() was fired without being awaited, so
// the run sat at 'pending' forever with no error. Now awaits the trigger,
// checks response.ok, and marks the report 'failed' with a real reason.
// (Mirrors meeting-analysis-start.js's Build 15 lesson.)
//
// BUILD 1 | 2026-09-11
// New file. Entry point for the async 12-topic research step — creates the
// 'pending' reports row (report_type: 'presales_research') that
// presales-research-background.js updates as it works.

const { getMemberFromSession, supaGet, supaPost, supaPatch, respond, handleOptions, canActOn } = require('./_lib.js');
const { checkAccess, charge, refund, linkLedger, PRICES, FULL_CYCLE } = require('./_access.js');

exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') return handleOptions();
  if (event.httpMethod !== 'POST') {
    return respond(405, { ok: false, message: 'Method Not Allowed' });
  }

  let payload;
  try {
    payload = JSON.parse(event.body);
  } catch (e) {
    return respond(400, { ok: false, message: 'Invalid request.' });
  }

  const { session_token, company_name, company_website, linkedin_paste, prospect_name, position, prospect_id } = payload;
  const country = typeof payload.country === 'string' ? payload.country.trim().slice(0, 80) : '';
  const division = typeof payload.division === 'string' ? payload.division.replace(/\s+/g, ' ').trim().slice(0, 120) : ''; // BUILD 94.6
  const site_text = typeof payload.site_text === 'string' ? payload.site_text.slice(0, 20000) : null;

  let member = null;
  let charged = false;
  let reportCreated = false;

  try {
    member = await getMemberFromSession(session_token);
    if (!member) {
      return respond(401, { ok: false, message: 'Not logged in. Please log in again.' });
    }
    if (!company_name) {
      return respond(400, { ok: false, message: 'Company name is required.' });
    }

    const denied = checkAccess(member, { requireFull: true, needCredits: PRICES.research + PRICES.report });
    if (denied) return respond(denied.status, denied.body);

    let wildcard_query = null;
    let notes_text = null;
    let orgFromProspect = null;
    if (prospect_id) {
      const prospectRows = await supaGet(`prospects?id=eq.${prospect_id}&select=*`);
      if (!prospectRows.length) {
        return respond(404, { ok: false, message: 'Prospect not found.' });
      }
      if (!canActOn(member, prospectRows[0])) {
        return respond(403, { ok: false, message: 'Not authorized.' });
      }
      wildcard_query = prospectRows[0].wildcard_query || null;
      notes_text = [prospectRows[0].notes, prospectRows[0].meeting_objective].filter(Boolean).join(' | ').slice(0, 800) || null;
      orgFromProspect = prospectRows[0].organization_id || null;
    }

    // BUILD 90: research for this prospect already running (last 15 min)? return it, charge nothing.
    if (prospect_id) {
      const since = new Date(Date.now() - 15 * 60 * 1000).toISOString();
      const running = await supaGet(`reports?prospect_id=eq.${prospect_id}&report_type=eq.presales_research&status=eq.pending&created_at=gte.${encodeURIComponent(since)}&select=id&order=created_at.desc&limit=1`);
      if (running.length) return respond(200, { ok: true, report_id: running[0].id, already_running: true });
    }

    const paid = await charge(member, 'research');
    if (!paid.ok) return respond(403, { ok: false, code: paid.code, message: paid.message });
    charged = true;

    const created = await supaPost('reports', {
      owner_id: member.id,
      organization_id: orgFromProspect || member.organization_id || null,
      prospect_id: prospect_id || null,
      report_type: 'presales_research',
      status: 'pending'
    });
    const report = created[0];
    reportCreated = true;
    await linkLedger(paid.ledgerId, report.id);

    // Fire the background function and WAIT for confirmation it actually
    // started (see Build 2 note above).
    const siteUrl = process.env.URL || '';
    try {
      const triggerRes = await fetch(`${siteUrl}/.netlify/functions/presales-research-background`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          report_id: report.id,
          company_name,
          company_website,
          linkedin_paste,
          prospect_name,
          position,
          wildcard_query,
          notes_text,
          site_text,
          country,
          division,
          session_token
        })
      });

      if (!triggerRes.ok) {
        const detail = await triggerRes.text().catch(() => '');
        await supaPatch(`reports?id=eq.${report.id}`, {
          status: 'failed',
          error_message: `Could not start research: background function returned ${triggerRes.status}. ${detail}`.trim()
        });
        await refund(member, PRICES.research, { reportId: report.id, note: 'research did not start' });
        return respond(200, { ok: true, report_id: report.id });
      }
    } catch (triggerErr) {
      await supaPatch(`reports?id=eq.${report.id}`, {
        status: 'failed',
        error_message: 'Could not start research: ' + triggerErr.message
      });
      await refund(member, PRICES.research, { reportId: report.id, note: 'research did not start' });
      return respond(200, { ok: true, report_id: report.id });
    }

    return respond(200, { ok: true, report_id: report.id });
  } catch (err) {
    if (charged && !reportCreated && member) await refund(member, PRICES.research, { note: 'research row not created' });
    return respond(500, { ok: false, message: 'Server error: ' + err.message });
  }
};
