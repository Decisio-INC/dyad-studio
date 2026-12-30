/**
 * ============================================================================
 * DYAD v3 — Google Apps Script Bidirectional Sync Web App
 * ============================================================================
 * STRICT ISOLATION CONTRACT:
 * This script is bound EXCLUSIVELY to the `Dyad` tab (gid = 1674239507).
 * It will REFUSE any request targeting another tab name or gid.
 *
 * SETUP:
 * 1. Open spreadsheet 1_S0WnJOXL6o8-Un7bVojPCSiq2XXiFSDQhmcGo6JNI8
 * 2. Extensions -> Apps Script -> paste this file
 * 3. Project Settings -> Script Properties -> add:
 *      DYAD_SECRET = <strong random secret matching DYAD_APPS_SCRIPT_SECRET on Vercel>
 * 4. Deploy -> New deployment -> Web app:
 *      Execute as: Me
 *      Who has access: Anyone
 * 5. Set DYAD_APPS_SCRIPT_URL and DYAD_APPS_SCRIPT_SECRET in Vercel Env Vars
 *    (and .env.local for local dev).
 * ============================================================================
 */

var ALLOWED_SPREADSHEET_ID = '1_S0WnJOXL6o8-Un7bVojPCSiq2XXiFSDQhmcGo6JNI8';
var ALLOWED_TAB_NAME = 'Dyad';
var ALLOWED_GID = 1674239507;

function getDyadSheetOrThrow_() {
  var ss = SpreadsheetApp.openById(ALLOWED_SPREADSHEET_ID);
  var sheet = ss.getSheetByName(ALLOWED_TAB_NAME);
  if (!sheet) {
    throw new Error('Strict isolation: tab "' + ALLOWED_TAB_NAME + '" not found.');
  }
  if (sheet.getSheetId() !== ALLOWED_GID) {
    throw new Error('Strict isolation: gid mismatch on "' + ALLOWED_TAB_NAME + '".');
  }
  return sheet;
}

function getExpectedSecret_() {
  return PropertiesService.getScriptProperties().getProperty('DYAD_SECRET') || '';
}

function assertAuthorized_(providedSecret) {
  var expected = getExpectedSecret_();
  if (!expected || providedSecret !== expected) {
    throw new Error('Unauthorized: invalid DYAD_SECRET.');
  }
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Detects whether Description (col E, idx 4) and URL (col F, idx 5) are swapped
 * on a given row so we always write back cleanly into the row's existing layout.
 */
function isUrlLike_(val) {
  return /^https?:\/\/\S+$/i.test(String(val || '').trim());
}

function doGet(e) {
  try {
    var params = (e && e.parameter) || {};
    if (params.tab && params.tab !== ALLOWED_TAB_NAME) {
      return jsonResponse_({ ok: false, error: 'Forbidden tab scope.' });
    }
    if (params.gid && Number(params.gid) !== ALLOWED_GID) {
      return jsonResponse_({ ok: false, error: 'Forbidden gid scope.' });
    }
    // Optional secret verification for private reads
    if (getExpectedSecret_() && params.secret !== getExpectedSecret_()) {
      return jsonResponse_({ ok: false, error: 'Unauthorized.' });
    }

    var sheet = getDyadSheetOrThrow_();
    var lastRow = sheet.getLastRow();
    var lastCol = Math.max(sheet.getLastColumn(), 12);
    var values = lastRow > 0 ? sheet.getRange(1, 1, lastRow, Math.min(lastCol, 12)).getDisplayValues() : [];

    return jsonResponse_({
      ok: true,
      tab: ALLOWED_TAB_NAME,
      gid: String(ALLOWED_GID),
      rows: values,
      syncedAt: new Date().toISOString(),
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    assertAuthorized_(body.secret);

    if (body.tab !== ALLOWED_TAB_NAME || Number(body.gid) !== ALLOWED_GID) {
      return jsonResponse_({ ok: false, error: 'Forbidden tab scope: only Dyad (gid=1674239507) is writable.' });
    }

    var sheet = getDyadSheetOrThrow_();
    var action = body.action;
    var p = body.payload || {};
    var metaJson = JSON.stringify(p.meta || {});

    if (action === 'create') {
      // Standard column order: ID, Nom, Thématique, Catégorie, Description, URL, Problème, JTBD, BV1, BV2, BV3, Autres champs bruts
      var newRow = [
        String(p.id || ''),
        String(p.rawName || ''),
        String(p.thematique || 'Dynamiques sociales & Relations'),
        String(p.category || ''),
        String(p.description || ''),
        String(p.url || ''),
        String(p.problem || ''),
        String(p.jobToBeDone || ''),
        String(p.businessValue1 || ''),
        String(p.businessValue2 || ''),
        String(p.businessValue3 || ''),
        metaJson,
      ];
      sheet.appendRow(newRow);
      return jsonResponse_({ ok: true, action: 'create', row: newRow, syncedAt: new Date().toISOString() });
    }

    if (action === 'update') {
      var lastRow = sheet.getLastRow();
      if (lastRow < 2) {
        return jsonResponse_({ ok: false, error: 'Dyad sheet has no data rows.' });
      }
      var allRows = sheet.getRange(2, 1, lastRow - 1, 12).getDisplayValues();
      var targetIndex = -1;

      for (var i = 0; i < allRows.length; i++) {
        var rowId = String(allRows[i][0] || '').trim();
        var rowMetaRaw = String(allRows[i][11] || '').trim();
        var matchedByOrigine = false;

        if (p.idOrigine && rowMetaRaw) {
          try {
            var parsed = JSON.parse(rowMetaRaw);
            if (parsed && parsed.id_origine === p.idOrigine) {
              matchedByOrigine = true;
            }
          } catch (ignore) {}
        }

        if (matchedByOrigine || (p.id && rowId === String(p.id))) {
          targetIndex = i;
          break;
        }
      }

      if (targetIndex === -1) {
        return jsonResponse_({ ok: false, error: 'Row not found in Dyad tab for id=' + p.id });
      }

      var existingRow = allRows[targetIndex];
      var isSwapped = isUrlLike_(existingRow[4]) && !isUrlLike_(existingRow[5]);

      var colE = isSwapped ? String(p.url || '') : String(p.description || '');
      var colF = isSwapped ? String(p.description || '') : String(p.url || '');

      var updatedRow = [
        String(existingRow[0] || p.id || ''),
        String(p.rawName || existingRow[1] || ''),
        String(p.thematique || existingRow[2] || 'Dynamiques sociales & Relations'),
        String(p.category || existingRow[3] || ''),
        colE,
        colF,
        String(p.problem || ''),
        String(p.jobToBeDone || ''),
        String(p.businessValue1 || ''),
        String(p.businessValue2 || ''),
        String(p.businessValue3 || ''),
        metaJson,
      ];

      sheet.getRange(targetIndex + 2, 1, 1, 12).setValues([updatedRow]);
      SpreadsheetApp.flush();
      var verifiedRow = sheet.getRange(targetIndex + 2, 1, 1, 12).getDisplayValues()[0];

      return jsonResponse_({
        ok: true,
        action: 'update',
        rowNumber: targetIndex + 2,
        row: verifiedRow,
        syncedAt: new Date().toISOString(),
      });
    }

    return jsonResponse_({ ok: false, error: 'Unsupported action: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
