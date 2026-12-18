const RESOURCES = [
  {
    "id": "wf-001",
    "category": "Workflow Automation",
    "type": "n8n · JSON",
    "title": "Automated Email Attachment Collection",
    "summary": "Collect matching emails, sort attachments into Google Drive folders and maintain an automatic Google Sheets register.",
    "version": "v2",
    "difficulty": "Beginner–intermediate",
    "requirements": [
      "n8n",
      "Gmail",
      "Google Drive",
      "Google Sheets"
    ],
    "icon": "workflow",
    "files": [
      {
        "label": "Complete kit",
        "path": "workflows/WF-001/complete-kit.zip",
        "kind": "ZIP"
      },
      {
        "label": "Workflow JSON",
        "path": "workflows/WF-001/workflow.json",
        "kind": "JSON"
      },
      {
        "label": "Setup guide",
        "path": "workflows/WF-001/Setup.md",
        "kind": "MD"
      }
    ],
    "notes": "Use a dedicated test mailbox. Configure your own credentials and destination IDs. Replaying overlapping messages can create duplicate files or rows."
  },
  {
    "id": "app-001",
    "category": "Free Software",
    "type": "Windows · EXE",
    "title": "Excel Consolidator Lite",
    "summary": "Combine Excel and CSV files, map headers and retain source-file information in a consolidated workbook.",
    "version": "Lite",
    "difficulty": "Beginner–intermediate",
    "requirements": [
      "Windows",
      "Excel-compatible files"
    ],
    "icon": "software",
    "art": [
      "FILES",
      "ONE TABLE"
    ],
    "files": [
      {
        "label": "Get free on Gumroad",
        "path": "https://lakhanai.gumroad.com/l/excelconsolite",
        "kind": "EXE",
        "external": true,
        "localPath": "software/APP-001/Excel_Consolidator_Lite.exe"
      }
    ],
    "notes": "Lite limits: five input files, one output table and 1,000 rows per job. If the direct file is not hosted here yet, the button opens the existing pay-what-you-want listing; enter 0 to obtain the free copy."
  },
  {
    "id": "app-002",
    "category": "Free Software",
    "type": "Windows · ZIP",
    "title": "PDF Data Extractor Lite",
    "summary": "Extract recurring PDF fields and basic table data into Excel using configurable extraction rules.",
    "version": "Lite",
    "difficulty": "Beginner–intermediate",
    "requirements": [
      "Windows",
      "Text-based PDFs"
    ],
    "icon": "software",
    "art": [
      "PDF",
      "EXCEL"
    ],
    "files": [
      {
        "label": "Get free on Gumroad",
        "path": "https://lakhanai.gumroad.com/l/pdfextractorlite",
        "kind": "ZIP",
        "external": true,
        "localPath": "software/APP-002/PDF_Extractor_Lite.zip"
      }
    ],
    "notes": "Lite supports limited PDF counts, fields and pages; no OCR. Review extracted values. If the direct file is not hosted here yet, the button opens the existing pay-what-you-want listing; enter 0 to obtain the free copy."
  },
  {
    "id": "app-004",
    "category": "Free Software",
    "type": "Windows · EXE",
    "title": "Automated Presentation Generator Lite",
    "summary": "Turn Excel or CSV data into editable PowerPoint slides. Preview your report, check the figures and export a PPTX using four starter projects.",
    "version": "0.6.3",
    "difficulty": "Beginner",
    "requirements": [
      "Windows x64",
      "WebView2",
      "Excel or CSV"
    ],
    "icon": "software",
    "art": [
      "EXCEL / CSV",
      "PPTX"
    ],
    "files": [
      {
        "label": "Download Lite · 46.2 MB",
        "path": "software/APP-004/LakhanPresentationsLiteSetup.exe",
        "kind": "EXE"
      },
      {
        "label": "View Pro",
        "path": "https://lakhanai.gumroad.com/l/ppt",
        "external": true
      }
    ],
    "notes": "Works offline without a license key. Start with Monthly sales review. Lite allows two data sources, five measures, two rules and up to 15 output slides. The Windows installer is unsigned. Pro is a separate paid download."
  },
  {
    "id": "app-003",
    "category": "Free Software",
    "type": "Windows · EXE",
    "title": "Data Reconciliation Lite",
    "summary": "Compare two Excel or CSV datasets using a common key and identify added, deleted and modified records.",
    "version": "Lite",
    "difficulty": "Beginner–intermediate",
    "requirements": [
      "Windows",
      "XLSX / CSV"
    ],
    "icon": "software",
    "art": [
      "OLD / NEW",
      "CHANGES"
    ],
    "files": [
      {
        "label": "Get free on Gumroad",
        "path": "https://lakhanai.gumroad.com/l/datareconlite",
        "kind": "EXE",
        "external": true,
        "localPath": "software/APP-003/DataReconciliationLite.exe"
      }
    ],
    "notes": "Lite supports single-key matching and edition-specific data limits; review duplicate and blank-key exceptions. If the direct file is not hosted here yet, the button opens the existing pay-what-you-want listing; enter 0 to obtain the free copy."
  },
  {
    "id": "xl-001",
    "category": "Excel Templates",
    "type": "Excel · XLSX",
    "title": "Excel Reconciliation Toolkit",
    "summary": "Compare ledger and bank records using a structured reconciliation workbook.",
    "version": "Template",
    "difficulty": "Beginner–intermediate",
    "requirements": [
      "Microsoft Excel"
    ],
    "icon": "template",
    "art": [
      "LEDGER",
      "BANK"
    ],
    "files": [
      {
        "label": "Get free on Gumroad",
        "path": "https://lakhanai.gumroad.com/l/excelrecon",
        "kind": "XLSX",
        "external": true,
        "localPath": "excel/XL-001/Excel_Reconciliation_Toolkit.xlsx"
      }
    ],
    "notes": "Review match results and outstanding items before relying on the reconciliation. If the direct file is not hosted here yet, the button opens the existing pay-what-you-want listing; enter 0 to obtain the free copy."
  },
  {
    "id": "xl-002",
    "category": "Excel Templates",
    "type": "Excel · XLSX",
    "title": "Duplicate Payment Detection Toolkit",
    "summary": "Review payment registers and vendor information for potential duplicate payments.",
    "version": "Template",
    "difficulty": "Beginner–intermediate",
    "requirements": [
      "Microsoft Excel"
    ],
    "icon": "template",
    "art": [
      "PAYMENTS",
      "FLAGS"
    ],
    "files": [
      {
        "label": "Get free on Gumroad",
        "path": "https://lakhanai.gumroad.com/l/duplicatepayments",
        "kind": "XLSX",
        "external": true,
        "localPath": "excel/XL-002/Duplicate_Payment_Detection_Toolkit.xlsx"
      }
    ],
    "notes": "Flags indicate potential exceptions, not confirmed duplicate payments. If the direct file is not hosted here yet, the button opens the existing pay-what-you-want listing; enter 0 to obtain the free copy."
  },
  {
    "id": "xl-003",
    "category": "Excel Templates",
    "type": "Excel · ZIP",
    "title": "Sample Evidence Tracker",
    "summary": "Match client documents to a sample register, identify pending evidence and open matched files directly from Excel.",
    "version": "Template",
    "difficulty": "Beginner–intermediate",
    "requirements": [
      "Microsoft Excel",
      "Power Query"
    ],
    "icon": "template",
    "art": [
      "SAMPLES",
      "EVIDENCE"
    ],
    "files": [
      {
        "label": "Get free on Gumroad",
        "path": "https://lakhanai.gumroad.com/l/docstracker",
        "kind": "ZIP",
        "external": true,
        "localPath": "excel/XL-003/Evidence_Tracker.zip"
      }
    ],
    "notes": "Filename matching checks availability; document authenticity, contents and accuracy require separate review. If the direct file is not hosted here yet, the button opens the existing pay-what-you-want listing; enter 0 to obtain the free copy."
  }
];
