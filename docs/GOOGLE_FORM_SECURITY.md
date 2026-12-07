# Google Form security and retention checklist

The Nathan Scales public enquiry form is embedded from Google Forms. The public responder URL works. Form editor and response spreadsheet permissions are controlled by the Google account owner and are not managed by this website repository.

## Required settings

1. Keep responders able to submit without Google sign-in if that is important for conversion. Do not enable “Limit to 1 response” if it forces prospective clients to sign in.
2. Restrict the form's editor/collaborator list to the owner and named authorised people only.
3. Turn off response summaries/results visibility to respondents.
4. Disable respondent editing unless a genuine workflow requires it.
5. Restrict the linked response Sheet to the owner and authorised people. Do not share it publicly or use “Anyone with the link”.
6. Enable 2-Step Verification on the Google account that owns the form and Sheet.
7. Add a required checkbox acknowledgement with a link to https://nathanscales.vercel.app/privacy. Suggested text:

   “I have read the Nathan Scales Marketing Privacy Policy and understand that the information I submit will be used to assess and respond to my project enquiry, and that enquiry information is normally retained for up to 12 months after the last meaningful communication, subject to applicable legal or contractual requirements.”

## One-year automatic deletion

The file \`scripts/google-form-retention.gs\` is designed to be installed in the form's bound Apps Script project.

1. Open the Google Form in edit mode.
2. Select Extensions → Apps Script.
3. Replace the starter code with the contents of \`scripts/google-form-retention.gs\`.
4. Save the project.
5. Select \`installDailyRetentionTrigger\` and run it once.
6. Review and approve the requested Google Forms and Sheets permissions.
7. Run \`deleteExpiredClientEnquiries\` once manually, then inspect the execution log and verify the trigger exists.

The script removes Form responses older than 365 days and removes matching old timestamped rows from the linked response spreadsheet. Do not rely on the schedule until the owner has installed it, approved permissions and verified a successful execution. Deletion from provider backups may take additional time.

## Important

The website cannot change Google Form editor access, Sheet sharing or Google account security settings by editing this repository. The Google Drive connector is currently unavailable to this ChatGPT workspace, so those account-level settings have not been changed or verified here.
