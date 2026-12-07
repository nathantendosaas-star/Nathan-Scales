/**
 * One-year retention helper for the Nathan Scales client enquiry Google Form.
 *
 * Install this in the Google Form's own Apps Script project (Extensions > Apps Script).
 * Run installDailyRetentionTrigger() once and approve the Forms/Sheets permissions.
 * It deletes expired responses from the Form and matching timestamped rows from its
 * linked response spreadsheet. It does not delete unrelated Drive files or email.
 */
const RETENTION_DAYS = 365;

function deleteExpiredClientEnquiries() {
  const form = FormApp.getActiveForm();
  if (!form) throw new Error('This script must be bound to the Nathan Scales Google Form.');

  const cutoff = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000);
  const expiredResponses = form.getResponses().filter((response) => response.getTimestamp() < cutoff);

  expiredResponses.forEach((response) => form.deleteResponse(response.getId()));

  const destinationId = form.getDestinationId();
  if (destinationId) {
    const spreadsheet = SpreadsheetApp.openById(destinationId);
    spreadsheet.getSheets().forEach((sheet) => {
      const values = sheet.getDataRange().getValues();
      if (values.length < 2) return;
      const timestampColumn = values[0].findIndex(
        (heading) => String(heading).trim().toLowerCase() === 'timestamp',
      );
      if (timestampColumn < 0) return;

      for (let row = values.length - 1; row >= 1; row -= 1) {
        const timestamp = values[row][timestampColumn];
        if (timestamp instanceof Date && timestamp < cutoff) {
          sheet.deleteRow(row + 1);
        }
      }
    });
  }

  console.log('Deleted ' + expiredResponses.length + ' form responses older than ' + RETENTION_DAYS + ' days.');
}

function installDailyRetentionTrigger() {
  ScriptApp.getProjectTriggers()
    .filter((trigger) => trigger.getHandlerFunction() === 'deleteExpiredClientEnquiries')
    .forEach((trigger) => ScriptApp.deleteTrigger(trigger));

  ScriptApp.newTrigger('deleteExpiredClientEnquiries')
    .timeBased()
    .everyDays(1)
    .atHour(3)
    .create();
}


/**
 * Add a required privacy acknowledgement to the form.
 * Safe to run more than once: it checks for an existing item with the same title.
 * The privacy policy URL is shown in the help text so respondents can open it.
 */
function addRequiredPrivacyAcknowledgement() {
  const form = FormApp.getActiveForm();
  if (!form) throw new Error('This script must be bound to the Nathan Scales Google Form.');

  const title = 'Privacy acknowledgement';
  const existing = form.getItems(FormApp.ItemType.CHECKBOX)
    .some((item) => item.asCheckboxItem().getTitle() === title);

  if (existing) {
    console.log('Privacy acknowledgement already exists; no duplicate was added.');
    return;
  }

  form.addCheckboxItem()
    .setTitle(title)
    .setHelpText('Please read our Privacy Policy before submitting: https://nathanscales.vercel.app/privacy. Enquiry information is normally retained for 12 months from submission, subject to applicable legal requirements.')
    .setChoiceValues(['I have read and understood the Nathan Scales Marketing Privacy Policy.'])
    .setRequired(true);
}
