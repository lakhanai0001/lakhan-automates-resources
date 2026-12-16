# Lakhan Automates | Workflow Automation — EP 01
## Collect and organize email attachments automatically

This is a recording and workflow test kit, not a Creator Studio video import. The workflow is inactive on import, contains no credentials, and uses Gmail, Google Drive and Google Sheets. No AI service is required.

## Configure
1. Use a dedicated demo Gmail account (or an approved test mailbox). Open your local n8n instance and import `workflow.json` via the workflow editor's import-from-file option. Select credentials in both Gmail nodes, Google Drive and Google Sheets. For self-hosted n8n, configure Google OAuth using the redirect URL shown by your own n8n credential screen, enable the Gmail, Drive and Sheets APIs in the Google Cloud project as required, and add your test user if the OAuth consent screen is in testing. Do not expose credentials during recording.
2. In My Drive create `LA Attachment Demo` and four child folders: `Invoices`, `Bank Statements`, `Sales Reports`, `Other`. Open each folder and copy the ID after `/folders/` in its URL. Paste those four IDs into the first lines of the Split and classify attachments Code node. The supplied code deliberately rejects placeholders; do not paste the entire URL.
3. Create a Google spreadsheet with a tab named `Attachment Register`. Paste the single header row from `Register_Header.csv` into row 1 (split into columns if pasted as one cell). Copy the spreadsheet ID from its URL (between `/d/` and `/edit`) to the Log successful upload node. Re-select the tab and confirm the mappings against the exact header names. Google Sheets receives one row for each completed upload.
4. Confirm Gmail Trigger: every minute, Simplify off, Download Attachments on, prefix `attachment_`, Read Status both, search `subject:LADEMO has:attachment`. Keep this test filter until you explicitly configure the intended sender/label rules for your production mailbox. No email is sent, deleted, or marked read by the workflow.
5. Test with a single fresh dummy email first. Check the trigger's Binary output, the Code node's category and folder ID, the Drive result ID and sheet row. For the recorded six-file demonstration, clear only your test folders/register or use a fresh demo destination. Unpin test data. Activate/publish the workflow and allow initial polling to start before sending fresh test messages. For historical messages, use the Manual Trigger → Gmail Get All branch instead; test it up to the classification node first. Do not run both branches on overlapping emails. Allow the polling interval and processing time before verifying results.

## Five emails to send to the test mailbox
Send separately with the exact subject prefix `LADEMO`. Do not attach sensitive files. All sample files are fictitious.

| Subject | Attachments | Expected category |
|---|---|---|
| LADEMO Vendor invoice 101 | Invoice_101.pdf | Invoices |
| LADEMO November bank statement | Bank_Statement_Nov.csv | Bank Statements |
| LADEMO Branch sales reports | Sales_Hyderabad_Nov.csv; Sales_Pune_Nov.csv | Sales Reports (2) |
| LADEMO Expense summary | Expense_Summary_Nov.csv | Other |
| LADEMO Vendor invoice 102 | Invoice_102.pdf | Invoices |

Expected: six files in four folders (2 invoices, 1 bank, 2 sales, 1 other); six new register rows. The sales email tests multiple attachments. Use a sixth non-LADEMO email as a negative filter test if desired, and do not count it in the six-file demo. You can also test a fresh matching email with a PNG: it should not upload that file. The filename is retained with a suffix containing Gmail message ID and attachment index. The register keeps the original name separately.

## Acceptance checks
- Each of the six eligible attachments is uploaded once in the initial test, and the categories and register IDs reconcile. Open a PDF and CSV from Drive; verify the content matches the sample originals.
- The register has correct subject, original file name, category, stored name and working Drive link for each file. A link does not make the file public.
- Confirm email with two files gives two items; verify negative filter and extension tests separately.
- If a credential, folder ID, sheet mapping or expression fails, stop, review n8n executions and correct it. Do not blindly retry: Drive uploads may already have succeeded even if logging failed.
- No persistent duplicate check or failure recovery in v2. The attachment key is traceable, not an enforced uniqueness constraint. Same message replay can create duplicate files and rows. Resends have distinct Gmail IDs. Unsupported extensions are silently skipped. Routing uses the filename only, in priority order Invoice > Bank > Sales > Other, not document content. Extension screening is not malware scanning. For production add approved sender filters, duplicate controls, failure alerts, an exception register, least-privilege access, retention and review of organizational policy. Do not run on employer/client mail without authorization.

## Offline validation performed
JSON generated and structurally parsed. In the original kit, the classification node JavaScript was executed under Node.js using mock Gmail items: six eligible attachments, correct four routes, image skipped, distinct keys, binary preserved, source-item pairing correct, and placeholder IDs rejected. Google OAuth, actual n8n import/execution, upload and Sheets logging are NOT tested in this environment. The sample invoice is visibly labeled synthetic. n8n version compatibility must be checked on the installed instance.

## References
- n8n Gmail Trigger source: https://github.com/n8n-io/n8n/blob/master/packages/nodes-base/nodes/Google/Gmail/GmailTrigger.node.ts
- Drive file operations: https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googledrive/file-operations/
- Google Sheets operations: https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/sheet-operations/
- Self-hosted OAuth: https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/
