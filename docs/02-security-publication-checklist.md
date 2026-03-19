# Security Publication Checklist

> Este es el documento MAS IMPORTANTE del proyecto. El riesgo #1 es filtrar datos
> sensibles de proyectos privados a repositorios publicos en GitHub.

---

## 1. Pre-Publication Checklist

Ejecutar TODOS estos pasos antes de cada `git push` a un repo publico.

### 1.1 Scanning automatizado

```bash
# gitleaks - secret scanning
gitleaks detect --source . --verbose

# Custom regex patterns
python tools/sanitize_check.py --dir .
```

### 1.2 Grep manual de IPs internas

```bash
# Customize with your actual internal IP ranges
grep -rn "10\.254\.0\." .
grep -rn "192\.168\." .
# Add your public server IPs (RFC 5737 examples shown):
# grep -rn "192\.0\.2\." .
# grep -rn "198\.51\.100\." .
# grep -rn "203\.0\.113\." .
```

### 1.3 Grep de hostnames internos

```bash
# Customize with your actual server hostnames
# grep -rni "myserver" .
# grep -rni "myservice\.com" .
```

### 1.4 Grep de API keys y tokens

```bash
grep -rn "shpss_" .
grep -rn "shpat_" .
grep -rn "sk-[a-zA-Z0-9]" .
grep -rn "Bearer " .
```

### 1.5 Grep de credenciales de base de datos

```bash
grep -rni "postgres://" .
grep -rni "redis://" .
grep -rni "mongodb://" .
grep -rn "DB_PASSWORD" .
grep -rn "DATABASE_URL" .
```

### 1.6 Grep de paths internos

```bash
# Customize with your actual paths
grep -rn "/home/ubuntu" .
# grep -rn "/mnt/c/Users/yourusername" .
```

### 1.7 Grep de WireGuard

```bash
grep -rn "PrivateKey" .
grep -rn "PublicKey" .
```

---

## 2. Reglas de Contenido

### NUNCA (prohibido)
- Referenciar codigos de proyecto internos
- Mencionar infraestructura de servers
- Incluir endpoints internos
- Nombrar clientes o empresas especificas
- Incluir credenciales
- Revelar arquitectura de red interna

### SI (permitido)
- Describir patterns abstractamente ("en un proyecto de produccion con multi-tenancy...")
- Usar datos anonimizados
- Mostrar codigo generico que funcione standalone
- Referenciar tecnologias open source
- Compartir lecciones aprendidas sin revelar contexto interno

### Transformaciones permitidas
| Dato real | Version publica |
|-----------|----------------|
| Nombre de proyecto interno | "un CRM multi-tenant" |
| Nombre de server | "el servidor principal" |
| API interna | "una API de orquestacion" |
| Nombre de cliente | "un mayorista de tecnologia" |
| IP interna | (no mencionar) |

---

## 3. Tooling Recomendado

### Pre-commit hook (en cada repo publico)

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.18.0
    hooks:
      - id: gitleaks

  - repo: local
    hooks:
      - id: sanitize-check
        name: Sanitize Check
        entry: python tools/sanitize_check.py --dir .
        language: python
        pass_filenames: false
        always_run: true
```

---

## 4. Workflow de Publicacion Segura

```
1. Extraer pattern del proyecto fuente
2. Anonimizar: reemplazar datos reales con genericos
3. Crear repo con estructura estandar
4. Ejecutar sanitize_check.py -> DEBE pasar
5. Ejecutar gitleaks -> DEBE pasar
6. Review manual: leer CADA archivo buscando contexto implicito
7. Solo si 4+5+6 pasan: git push al repo publico
```

---

## 5. Respuesta a Incidentes

Si se detecta un leak post-publicacion:

1. **Inmediato:** Eliminar/editar el commit con BFG Repo Cleaner
2. **Rotar:** Cambiar la credencial/key expuesta
3. **Verificar:** Buscar uso no autorizado de la credencial
4. **Documentar:** Agregar el pattern al checklist
5. **Force push:** Reescribir historial del repo publico
