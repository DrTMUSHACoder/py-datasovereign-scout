# DataSovereign-Scout: Architecture & Developer Guide

This document explains how **DataSovereign-Scout** is built "from scratch" and how the Python packaging machinery turns a folder of code into an installable tool.

## 1. The Anatomy of the Package
A Python package is not magic; it is a specific directory structure that tools like `pip` understand.

```text
datasovereign-scout/           <-- Root Project Folder
├── pyproject.toml             <-- The Identity & Passport (Metadata)
├── README.md                  <-- The User Manual
├── manifest.yaml              <-- Default Configuration
├── src/                       <-- "Clean Room" for Code
│   └── datasovereign_scout/   <-- The Actual Package
│       ├── __init__.py        <-- The "Entry Door" (Makes it importable)
│       ├── cli.py             <-- The Command Line Interface (User interaction)
│       ├── manager.py         <-- The Logic Coordinator
│       └── scanners.py        <-- The Core Logic (File searching)
```

## 2. The "Recipe" for Creation

### Step 1: The Foundation (`src` folder)
We use a `src` layout. This is a best practice. It ensures that when you run tests, you are testing the *installed* version of the package, not just accidental local files.

### Step 2: The Logic (`__init__.py`)
This file is the most critical component.
- **Role**: It tells Python, "This directory contains a valid Python package."
- **Action**: When a user types `import datasovereign_scout`, this file executes first.

### Step 3: The Identity (`pyproject.toml`)
This file replaced `setup.py` as the modern standard. It tells build tools (like `pip` or `build`) everything they need to know.

**Key Sections:**
*   `[project]`: Name (`datasovereign-scout`), Version (`0.1.0`), and Dependencies.
*   `[project.scripts]`: This is the **magic** that creates the executable.
    *   `ds-scout = "datasovereign_scout.cli:main"`
    *   This translates to: "When the user types `ds-scout`, go to the `cli.py` file and run the `main()` function."

## 3. How Installation Works (`pip install .`)

When you run `pip install .` in the terminal, the following sequence occurs:

1.  **Read**: `pip` reads `pyproject.toml` to understand the package identity.
2.  **Verify**: It checks for dependencies (like `pandas` and `rich`). If missing, it downloads them from the internet (PyPI).
3.  **Build**: It creates a "Wheel" (`.whl`), which is a zipped archive of your code optimized for installation.
4.  **Copy**: It extracts your code from `src/datasovereign_scout` into the computer's global `site-packages` directory.
5.  **Register**: It creates the `ds-scout.exe` (on Windows) or `ds-scout` binary (on Linux/Mac) so you can run it from any terminal window.

## 4. The Data Flow
1.  **User Input**: `ds-scout scan --path ./data`
2.  **CLI (`cli.py`)**: Catches the command, parses the arguments.
3.  **Manager (`manager.py`)**: Coordinates the operation.
4.  **Scanner (`scanners.py`)**: Physically touches the hard drive to look for files.
5.  **Report**: Results are passed back up the chain and printed to the user's console using `rich` for beautiful formatting.
