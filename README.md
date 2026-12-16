# Lakhan Automates Resource Library

Static educational catalogue. No payments, accounts, tracking or external dependencies. Open index.html locally to preview. Upload the CONTENTS of this folder to the root of your public repository (not the enclosing folder or ZIP). In Settings → Pages choose Deploy from a branch, main, / (root), then Save. Use the website URL displayed in Pages settings.

To add an item: create a folder for its public files, copy the entry in catalog.js and edit its unique id, category, description, version, requirements, files and notes. All file links are relative to the site root. Commit changes to main. Share the site URL plus #wf-001 for the first resource. Test new file links and review all content for personal data, credentials, private IDs and distribution rights before committing. The workflow is the generic v2 with placeholders, not an export of a configured mailbox. Its use is subject to the limitations in its setup guide. No license grant is implied by this site scaffold; decide resource licensing before public distribution.

## v2 — free software and Excel templates

Six existing free/pay-what-you-want Gumroad listings are now included. Until the original release files are uploaded, their buttons open Gumroad; the workflow remains a direct download. To enable direct downloads, copy the existing public release files (not source code or build folders) to the following exact repository-relative paths, renaming only the outer files as necessary:

- `software/APP-001/Excel_Consolidator_Lite.exe` — Excel Consolidator Lite
- `software/APP-002/PDF_Extractor_Lite.zip` — PDF Data Extractor Lite
- `software/APP-003/DataReconciliationLite.exe` — Data Reconciliation Lite
- `excel/XL-001/Excel_Reconciliation_Toolkit.xlsx` — Excel Reconciliation Toolkit
- `excel/XL-002/Duplicate_Payment_Detection_Toolkit.xlsx` — Duplicate Payment Detection Toolkit
- `excel/XL-003/Evidence_Tracker.zip` — Sample Evidence Tracker

Commit and push via GitHub Desktop. On the deployed site the catalogue checks whether each file is available and automatically switches its button to a direct download. No additional catalogue changes are required. Local file:// previews show the Gumroad fallback; use the published site to test availability. Check each downloaded file and compare it with the intended public release. Keep paid Pro editions off this repository. Avoid committing secrets, customer data, proprietary source, installers not intended for redistribution, or other private assets. GitHub keeps commit history, so verify files before pushing.

For the existing repository, the v2 patch only replaces index.html, app.js, catalog.js and README.md. If the v1 folder layout is still incorrect, use the complete v2 ZIP instead, preserving all subfolders.
