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
  }
];
