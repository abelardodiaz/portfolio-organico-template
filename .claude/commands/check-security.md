Run the security sanitization check on the current project:

```bash
python tools/sanitize_check.py --dir .
```

If any findings are reported, list them and suggest fixes. Do NOT push to a public repository until all findings are resolved.

Also run a manual grep for common sensitive patterns:
```bash
grep -rn "192\.168\." . --include="*.py" --include="*.ts" --include="*.tsx" --include="*.md"
grep -rn "postgres://" . --include="*.py" --include="*.ts" --include="*.tsx"
grep -rn "sk-[a-zA-Z0-9]" . --include="*.py" --include="*.ts" --include="*.tsx"
```
