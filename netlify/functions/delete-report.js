===== FILE: delete-report.js =====
// PREPDO — delete-report.js
// BUILD 94 | 2026-12-01: REWRITTEN so that a report that is still running (status 'pending') or failed can ALWAYS be deleted,
// even when it is the newest report of its kind. The old file refused with 'This is the most recent report of its type...', which left
// a stuck 'still generating' report impossible to remove (open item 9). A FINISHED report that is the newest of its kind for the
// prospect is still protected (the screen hides its Delete button), so nobody removes the only good report by accident.
// Who may delete: the owner of the report/prospect, the platform admin, or a client's own institutional admin for a prospect in
// THEIR organization (the same rule as the 'delete' and 'clear-data' actions in prospects.js).
// Rows that point at the report (report_backups, action_items, stalls_objections_log, learnings) are removed first, because the
// database would otherwise block the delete.
//
// Request: { session_token, report_id }   Reply: { ok: true } or { ok: false, message }

const { getMemberFromSession, supaGet, supaDelete, respond, handleOptions } = require('./_lib.js');

const isPlatformAdmin = (m) => m.key_type === 'platform_admin';
const canManage = (member, prospect, report) =>
  isPlatformAdmin(member)
  || report.owner_id === member.id
  || (!!prospect && prospect.owner_id === member.id)
  || (member.key_type === 'institutional_admin' && !!prospect && !!prospect.organization_id && prospect.organization_id === member.organization_id);

// Tables with a column that points at a report; their rows go first.
const CHILD_TABLES = ['report_backups', 'action_items', 'stalls_objections_log', 'learnings'];

exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') return handleOptions();
  if (event.httpMethod !== 'POST') return respond(405, { ok: false, message: 'Method Not Allowed' });

  let payload;
  try { payload = JSON.parse(event.body); } catch (e) { return respond(400, { ok: false, message: 'Invalid request.' }); }
  const { session_token, report_id } = payload;

  try {
    const member = await getMemberFromSession(session_token);
    if (!member) return respond(401, { ok: false, message: 'Not logged in. Please log in again.' });
    if (!report_id || !/^[0-9a-fA-F-]{8,64}$/.test(String(report_id))) return respond(400, { ok: false, message: 'report_id required.' });

    const rows = await supaGet(`reports?id=eq.${report_id}&select=id,prospect_id,owner_id,organization_id,report_type,status,created_at`);
    if (!rows.length) return respond(404, { ok: false, message: 'Report not found.' });
    const report = rows[0];

    let prospect = null;
    if (report.prospect_id) {
      const prows = await supaGet(`prospects?id=eq.${report.prospect_id}&select=id,owner_id,organization_id`);
      prospect = prows.length ? prows[0] : null;
    }
    if (!canManage(member, prospect, report)) return respond(403, { ok: false, message: 'Not authorized.' });

    // A finished report that is the newest of its kind for this prospect stays protected.
    if (report.status === 'complete') {
      const filter = report.prospect_id ? `prospect_id=eq.${report.prospect_id}` : `owner_id=eq.${report.owner_id}&prospect_id=is.null`;
      const newest = await supaGet(`reports?${filter}&report_type=eq.${encodeURIComponent(report.report_type)}&status=eq.complete&select=id&order=created_at.desc&limit=1`);
      if (newest.length && newest[0].id === report.id) {
        return respond(400, { ok: false, message: 'This is the most recent finished report of its kind for this prospect, so it cannot be deleted. Generate a newer one first, or delete the whole prospect.' });
      }
    }

    for (const table of CHILD_TABLES) {
      await supaDelete(`${table}?report_id=eq.${report.id}`);
    }
    await supaDelete(`reports?id=eq.${report.id}`);
    return respond(200, { ok: true });
  } catch (err) {
    return respond(500, { ok: false, message: 'Server error: ' + err.message });
  }
};
