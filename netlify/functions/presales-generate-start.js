===== FILE: presales-generate-start.js =====
// PREPDO — presales-generate-start.js
// BUILD 94 | 2026-12-01 (ships in the Build 94 package): passes the new replace_previous choice (true = replace the old plan, false = add below it)
// through to the background function. Nothing else changes.
// BUILD 90 | 2026-11-22
// No double charge: if a report for this prospect is already pending (started in the last
// 15 minutes), that report is returned and NOTHING is charged. This covers a double click,
// a retry after the screen lost contact, or a page reload while the report is still running.
//
// BUILD 23 | 2026-10-11 (ships in the Build 89 package)
// Uses canActOn() instead of isInScope() (_lib.js 26): the same rule as before for who may
// run this — the platform admin, the owner, or LMI staff for their HOME organization —
// so the wider "see another organization's prospects" scope never lets anyone spend credits
// or write there.
// The report now takes the prospect's organization.
//
// BUILD 22 | 2026-09-30
// Rerun wildcard: an optional rerun_wildcard_query, passed through unchanged
// to presales-generate-background.js, which does the actual dedup-check,
// research, and folding-in. This file stays a pure pass-through, same as it
// already was for new_contact — no new logic here.
//
// BUILD 21 | 2026-09-28
// Credits instead of runs: generating a Presales Prep report (or re-running it,
// including a perspective-shift rerun) costs PRICES.report credits (see
// _access.js). The charge is linked to the report in credit_ledger, and refunded
// if the report never starts. Everything else as Build 20.
//
// BUILD 20 | 2026-09-24 (run-based; never released)
// Access control and run counting. Generating a Presales Prep report (or
// re-running one, including a perspective-shift rerun) costs one run.
//  - Roleplay-only accounts are refused; expired/deactivated/out-of-runs
//    accounts are refused with a specific message (platform_admin exempt).
//  - The prospect must be one the caller may access (canActOn) — previously
//    any valid session could name any prospect id.
//  - The run is spent just before the report row is created and REFUNDED if
//    the report never starts (row creation fails, or the background trigger
//    fails), so a run is never lost to a system fault.
//  - New reports now carry organization_id, as the org-scoped access rules
//    (getScopeFilter/canActOn) assume.
//
// BUILD 19 | 2026-08-13
// Now accepts an optional new_contact ({name, role}) — the perspective-
// shift feature: when a rerun reveals the real decision-maker is
// someone different from the prospect's original contact (e.g. EDM
// turns out to be the MD, not the HR contact first met), this gets
// passed through to the background function, which fetches the
// previous report server-side and appends a new-perspective section
// to each field rather than overwriting anything. See
// presales-generate-background.js for the actual combine logic.
//
// BUILD 15 | 2026-08-10
// Real bug fix: the trigger call to presales-generate-background only
// checked for a thrown network-level exception, never the actual HTTP
// response status. fetch() does NOT throw on a 404/500 — it just
// returns that response normally. So if the background function ever
// fails to trigger (confirmed cause once already: a missing .js
// extension on its filename after a re-upload), this function would
// silently treat that as success, leaving the report stuck at
// 'pending' forever — no error, no explanation, just endless polling.
// Confirmed via real logs: 3+ minutes of check-report-status calls,
// zero presales-generate-background entries anywhere. Now checks
// triggerRes.ok explicitly and marks the report 'failed' with the
// actual status code if the trigger didn't succeed.

const { getMemberFromSession, supaGet, supaPost, supaPatch, respond, handleOptions, canActOn } = require('./_lib.js');
const { checkAccess, charge, refund, linkLedger, PRICES } = require('./_access.js');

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

  const { session_token, prospect_id, prospect, confirmed_facts, new_contact, rerun_wildcard_query, replace_previous } = payload;

  let member = null;
  let runConsumed = false;
  let reportCreated = false;

  try {
    member = await getMemberFromSession(session_token);
    if (!member) {
      return respond(401, { ok: false, message: 'Not logged in. Please log in again.' });
    }
    if (!prospect_id || !confirmed_facts || !prospect) {
      return respond(400, { ok: false, message: 'prospect_id, prospect, and confirmed_facts are all required.' });
    }

    const denied = checkAccess(member, { requireFull: true, needCredits: PRICES.report });
    if (denied) return respond(denied.status, denied.body);

    const prospectRows = await supaGet(`prospects?id=eq.${prospect_id}&select=*`);
    if (!prospectRows.length) {
      return respond(404, { ok: false, message: 'Prospect not found.' });
    }
    if (!canActOn(member, prospectRows[0])) {
      return respond(403, { ok: false, message: 'Not authorized.' });
    }

    // BUILD 90: already running? return it, do not charge again.
    const since = new Date(Date.now() - 15 * 60 * 1000).toISOString();
    const running = await supaGet(`reports?prospect_id=eq.${prospect_id}&report_type=eq.presales_prep&status=eq.pending&created_at=gte.${encodeURIComponent(since)}&select=id&order=created_at.desc&limit=1`);
    if (running.length) return respond(200, { ok: true, report_id: running[0].id, already_running: true });

    const paid = await charge(member, 'report');
    if (!paid.ok) return respond(403, { ok: false, code: paid.code, message: paid.message });
    runConsumed = true;

    // Create the placeholder row first — fast, no AI call involved yet.
    const [report] = await supaPost('reports', {
      prospect_id,
      owner_id: member.id,
      organization_id: prospectRows[0].organization_id || member.organization_id || null,
      report_type: 'presales_prep',
      confirmed_facts,
      status: 'pending'
    });
    reportCreated = true;
    await linkLedger(paid.ledgerId, report.id);

    // Kick off the background worker. Netlify recognizes the
    // "-background" filename suffix and returns a fast 202 here
    // regardless of how long the actual work takes, so this await
    // itself stays fast — but we DO need to await it: a serverless
    // environment can freeze/terminate immediately after this function
    // returns, which could cut off a true fire-and-forget request
    // before it's actually sent. Awaiting the fast 202 avoids that.
    const bgUrl = `${process.env.URL || ''}/.netlify/functions/presales-generate-background`;
    try {
      const triggerRes = await fetch(bgUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          report_id: report.id,
          prospect,
          confirmed_facts,
          new_contact: new_contact || null,
          rerun_wildcard_query: rerun_wildcard_query || null,
          replace_previous: replace_previous === false ? false : true,
          session_token
        })
      });

      // BUILD 15 FIX: fetch() only throws on network-level failures
      // (DNS, connection refused) — it does NOT throw on an HTTP error
      // status like 404 or 500. Without this check, a background
      // function that fails to trigger (e.g. a missing .js extension on
      // its filename — this exact thing has happened before) would look
      // like a success here, leaving the report stuck at 'pending'
      // forever with no error, no explanation, and endless silent
      // polling. Confirmed via real logs: dozens of check-report-status
      // calls, no presales-generate-background entry anywhere — the
      // trigger genuinely never started real work.
      if (!triggerRes.ok) {
        const detail = await triggerRes.text().catch(() => '');
        await supaPatch(`reports?id=eq.${report.id}`, {
          status: 'failed',
          error_message: `Could not start report generation: background function returned ${triggerRes.status}. ${detail}`.trim()
        });
        await refund(member, PRICES.report, { reportId: report.id, note: 'report did not start' }); // give the credits back
        return respond(200, { ok: true, report_id: report.id });
      }
    } catch (triggerErr) {
      // If kicking off the background function fails outright (rare —
      // a network-level issue calling our own site), mark the row
      // failed now rather than leaving it 'pending' forever with no
      // explanation for the frontend's polling to find.
      await supaPatch(`reports?id=eq.${report.id}`, {
        status: 'failed',
        error_message: 'Could not start report generation: ' + triggerErr.message
      });
      await refund(member, PRICES.report, { reportId: report.id, note: 'report did not start' }); // give the credits back
      return respond(200, { ok: true, report_id: report.id }); // still return the id so polling can see the failed status cleanly
    }

    return respond(200, { ok: true, report_id: report.id });
  } catch (err) {
    if (runConsumed && !reportCreated && member) await refund(member, PRICES.report, { note: 'report not created' });
    return respond(500, { ok: false, message: 'Server error: ' + err.message });
  }
};
