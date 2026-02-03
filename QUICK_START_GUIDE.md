# DataSovereign-Scout: Step-by-Step Execution Guide

This guide shows you **exactly where to create files** and **which commands to run** to use DataSovereign-Scout.

---

## 📋 SCENARIO: Scanning Your Project Folder

Let's say you have a project at: `E:\MyProject\`

You want to scan it for ghost data (forgotten files, backups, secrets).

---

## 🛠️ STEP-BY-STEP PROCEDURE

### STEP 1: Install the Tool

**Where to Run:** Anywhere (Command Prompt / PowerShell / Terminal)

**Command:**
```bash
pip install datasovereign-scout
```

**What it does:** Downloads and installs the tool globally on your computer.

**Verify Installation:**
```bash
ds-scout --help
```

You should see the help menu.

---

### STEP 2: Create Your "Known Files" List

**Where to Create:** Inside your project folder (`E:\MyProject\`)

**File Name:** `manifest.yaml`

**Full Path:** `E:\MyProject\manifest.yaml`

**Contents:**
```yaml
assets:
  - data/users.csv
  - reports/quarterly_2024.xlsx
```

**How to Create:**
1. Open Notepad or VS Code
2. Copy the text above
3. Replace the file names with YOUR actual approved files
4. Save as `manifest.yaml` in `E:\MyProject\`

---

### STEP 3: Navigate to Your Project Folder

**Where to Run:** Command Prompt / PowerShell / Terminal

**Command:**
```bash
cd E:\MyProject
```

**What it does:** Changes your terminal's location to your project folder.

---

### STEP 4: Run the Scan

**Where to Run:** Inside `E:\MyProject\` (from Step 3)

**Command:**
```bash
ds-scout scan --manifest manifest.yaml --path .
```

**What each part means:**
- `ds-scout` → Calls the tool
- `scan` → Tells it to scan for ghost data
- `--manifest manifest.yaml` → Points to your approved list
- `--path .` → Scans the current folder (`.` = current directory)

**Alternative - Scan a Specific Subfolder:**
```bash
ds-scout scan --manifest manifest.yaml --path ./data
```

---

### STEP 5: Read the Results

**Example Output:**
```
Scouting for Ghost Data...
Manifest: manifest.yaml
Scan Path: .

╔═══════════════════════════════════════════════════════════╗
║ CRITICAL: Found 3 orphaned datasets!                      ║
╚═══════════════════════════════════════════════════════════╝

Orphaned Assets (Ghost Data)
╔═══════════════════════════════════════════════════════════╗
║ Path                                                      ║
╠═══════════════════════════════════════════════════════════╣
║ E:\MyProject\data\forgotten_backup_2023.csv               ║
║ E:\MyProject\secrets\aws_production.pem                   ║
║ E:\MyProject\.env                                         ║
╚═══════════════════════════════════════════════════════════╝

Total Scanned Files: 15
```

**Interpretation:**
- ✅ **Approved files** (from manifest) were found and ignored
- ⚠️ **Ghost Data** (not on manifest) was flagged
- 🔍 **Total files scanned:** 15

---

## 🎯 COMPLETE EXAMPLE WALKTHROUGH

### Your Folder Structure:
```
E:\MyProject\
├── manifest.yaml          ← You create this
├── data\
│   ├── users.csv          ← Listed in manifest (SAFE)
│   ├── forgotten_backup.csv  ← NOT listed (GHOST!)
│   └── .env               ← NOT listed (GHOST!)
└── reports\
    └── quarterly_2024.xlsx   ← Listed in manifest (SAFE)
```

### Commands to Execute:

#### 1. Open Command Prompt
Press `Win + R`, type `cmd`, press Enter

#### 2. Navigate to Project
```bash
cd E:\MyProject
```

#### 3. Create manifest.yaml
Create a file with:
```yaml
assets:
  - data/users.csv
  - reports/quarterly_2024.xlsx
```

#### 4. Run the Scan
```bash
ds-scout scan --manifest manifest.yaml --path .
```

#### 5. Check Results
The tool will show:
- ✅ 2 authorized files (users.csv, quarterly_2024.xlsx)
- ⚠️ 2 ghost files (forgotten_backup.csv, .env)

---

## 🚨 WHAT TO DO WITH GHOST DATA

When ghost data is found:

1. **Review each file:**
   - Is it needed? → Add to manifest.yaml
   - Is it old/forgotten? → Delete it securely
   - Is it sensitive? → Encrypt or move to secure storage

2. **Update manifest:**
```yaml
assets:
  - data/users.csv
  - reports/quarterly_2024.xlsx
  - data/forgotten_backup.csv  # ← Added after review
```

3. **Re-run scan** to verify:
```bash
ds-scout scan --manifest manifest.yaml --path .
```

---

## 📁 QUICK REFERENCE CARD

| Action | Command | Where to Run |
|--------|---------|--------------|
| Install | `pip install datasovereign-scout` | Anywhere |
| Check Installation | `ds-scout --help` | Anywhere |
| Navigate to Project | `cd E:\MyProject` | Command Prompt |
| Run Scan | `ds-scout scan --manifest manifest.yaml --path .` | Inside project folder |
| Scan Subfolder | `ds-scout scan --manifest manifest.yaml --path ./data` | Inside project folder |

---

## ✅ CHECKLIST

- [ ] Tool installed (`pip install datasovereign-scout`)
- [ ] Created `manifest.yaml` in project folder
- [ ] Listed all approved files in manifest
- [ ] Navigated to project folder (`cd E:\MyProject`)
- [ ] Ran scan (`ds-scout scan --manifest manifest.yaml --path .`)
- [ ] Reviewed results
- [ ] Handled ghost data (delete/encrypt/add to manifest)

---

## 🆘 TROUBLESHOOTING

**Problem:** "ds-scout: command not found"
- **Solution:** Ensure Python's Scripts folder is in PATH, or use `python -m datasovereign_scout.cli scan ...`

**Problem:** "Manifest file not found"
- **Solution:** Make sure you're in the correct folder (`cd E:\MyProject`)

**Problem:** "No files detected"
- **Solution:** Check the `--path` argument points to a folder with data files

---

**Need help?** Contact: ushawin2020@gmail.com
