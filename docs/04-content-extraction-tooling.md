# Content Extraction Tooling

---

## Stack

- Python 3.12
- httpx >= 0.27.0
- rich >= 13.0.0
- python-dotenv >= 1.0.0
- python-slugify >= 8.0.0

---

## Scripts

### 1. extract_pattern.py

Consulta una knowledge base API para generar drafts de patterns en Markdown.

```bash
python tools/extract_pattern.py \
  --query "agent architecture" \
  --project "my-project" \
  --output content/projects/my-pattern.mdx \
  --provider deepseek
```

Requiere configurar PM_BASE_URL y PM_API_KEY en .env.

### 2. sanitize_check.py

Escanea un directorio buscando datos sensibles.

```bash
python tools/sanitize_check.py --dir .
python tools/sanitize_check.py --dir . --strict
```

Exit code: 0 (PASS) o 1 (FAIL).

### 3. repo_scaffold.py

Crea estructura estandar de micro-repo.

```bash
python tools/repo_scaffold.py \
  --name "my-project" \
  --description "Project description" \
  --stack python,asyncio \
  --category ai \
  --output ~/repos/my-project
```

### 4. til_entry.py

Crea nueva entrada TIL con frontmatter.

```bash
python tools/til_entry.py \
  --title "Mi leccion aprendida" \
  --category python \
  --stack python,fastapi
```

### 5. social_post.py

Genera drafts de posts para X y LinkedIn.

```bash
python tools/social_post.py \
  --platform x \
  --repo "my-project" \
  --description "Description" \
  --link "https://github.com/user/repo"
```

---

## .env.example

```
PM_API_KEY=your_pm_api_key_here
PM_BASE_URL=http://localhost:8000
GITHUB_TOKEN=your_github_token_here
```

---

## requirements.txt

```
httpx>=0.27.0
rich>=13.0.0
python-dotenv>=1.0.0
python-slugify>=8.0.0
```
