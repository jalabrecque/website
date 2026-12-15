/** @OnlyCurrentDoc */  // limits the script to this one sheet
// Leaderboard backend for "Close the backdoor" (static/causal_thinking/tools/dag-game.html).
// Lives in a Google Sheet: Extensions > Apps Script, paste this file, then
// Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
// Copy the web app URL into LB_URL in dag-game.html.
// Each score is one row: time | name | score. Delete rows in the sheet to remove entries.

const TZ = 'Europe/Amsterdam';   // "today" and "this month" use this time zone
const TOP = 10;

function sheet_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(['time', 'name', 'score']);
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function boards_() {
  const sh = sheet_(), n = sh.getLastRow() - 1;
  const rows = n > 0 ? sh.getRange(2, 1, n, 3).getValues() : [];
  const now = new Date();
  const day = Utilities.formatDate(now, TZ, 'yyyy-MM-dd'), month = day.slice(0, 7);
  const pick = test => {
    const best = {};                     // one entry per name: their best score
    for (const [t, name, score] of rows) {
      if (!(t instanceof Date) || !test(Utilities.formatDate(t, TZ, 'yyyy-MM-dd'))) continue;
      const k = String(name).toLowerCase();
      if (!best[k] || score > best[k].score) best[k] = { name: String(name), score: Number(score) };
    }
    return Object.values(best).sort((a, b) => b.score - a.score).slice(0, TOP);
  };
  return { day: pick(d => d === day), month: pick(d => d.slice(0, 7) === month), all: pick(() => true) };
}

function doGet() { return json_(boards_()); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const name = String(d.name || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 24).replace(/^[=+\-@]/, "'$&");  // stop the sheet reading it as a formula
    const score = Math.floor(Number(d.score));
    if (name && score > 0 && score < 1e6) sheet_().appendRow([new Date(), name, score]);
  } finally { lock.releaseLock(); }
  return json_(boards_());
}
