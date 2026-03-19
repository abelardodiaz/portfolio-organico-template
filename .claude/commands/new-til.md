Create a new TIL (Today I Learned) entry.

Ask the user for:
1. Title of the TIL
2. Category (python, fastapi, ai, nextjs, security, devops, etc.)
3. Stack/technologies involved

Then run:
```bash
python tools/til_entry.py --title "$TITLE" --category "$CATEGORY" --stack "$STACK"
```

After creating the entry, open the generated file and help the user fill in the content sections (Contexto, Lo que aprendi, Ejemplo, Referencias).
