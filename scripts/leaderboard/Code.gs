/** @OnlyCurrentDoc */  // limits the script to this one sheet
// Leaderboard backend for "Close the backdoor" (static/causal_thinking/tools/dag-game.html).
// Lives in a Google Sheet: Extensions > Apps Script, paste this file, then
// Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
// Copy the web app URL into LB_URL in dag-game.html.
// Each score is one row: time | name | score | mode. Delete rows in the sheet to remove entries.
// Only timed games (10 s per level) are ranked: scores sent without mode "timed" are not stored,
// and older rows without a mode are ignored.
// After changing this file: Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy (keeps the same URL).

const TZ = 'Europe/Amsterdam';   // "today" and "this month" use this time zone
const TOP = 10;

function sheet_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(['time', 'name', 'score', 'mode']);
  else if (sh.getRange(1, 4).getValue() === '') sh.getRange(1, 4).setValue('mode');
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

const mode_ = m => (m === 'timed' ? 'timed' : 'untimed');

function boards_(mode) {
  const sh = sheet_(), n = sh.getLastRow() - 1;
  const rows = n > 0 ? sh.getRange(2, 1, n, 4).getValues() : [];
  const now = new Date();
  const day = Utilities.formatDate(now, TZ, 'yyyy-MM-dd'), month = day.slice(0, 7);
  const pick = test => {
    const best = {};                     // one entry per name: their best score
    for (const [t, name, score, m] of rows) {
      if (mode_(m) !== mode || !(t instanceof Date) || !test(Utilities.formatDate(t, TZ, 'yyyy-MM-dd'))) continue;
      const k = String(name).toLowerCase();
      if (!best[k] || score > best[k].score) best[k] = { name: String(name), score: Number(score) };
    }
    return Object.values(best).sort((a, b) => b.score - a.score).slice(0, TOP);
  };
  return { day: pick(d => d === day), month: pick(d => d.slice(0, 7) === month), all: pick(() => true) };
}

function doGet() { return json_(boards_('timed')); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let mode = 'untimed';
  try {
    const d = JSON.parse(e.postData.contents);
    mode = mode_(d.mode);
    const name = String(d.name || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 24).replace(/^[=+\-@]/, "'$&");  // stop the sheet reading it as a formula
    const score = Math.floor(Number(d.score));
    if (mode === 'timed' && name && score > 0 && score < 1e6) sheet_().appendRow([new Date(), name, score, mode]);
  } finally { lock.releaseLock(); }
  return json_(boards_('timed'));
}
