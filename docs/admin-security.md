# Sécurité admin Emergence

## Accès

1. URL secrète : `https://<domaine>/${NEXT_PUBLIC_ADMIN_BASE_PATH}`  
   Exemple local : `http://localhost:3000/gestion-hwjvy4dnpqe9ck0z`
2. Connexion **Clerk** (e-mail / magic link). Les inscriptions publiques sont fermées : l’allowlist Clerk n’autorise que les e-mails admin, et un nouveau compte se crée uniquement depuis le dashboard Clerk.
3. Allowlist : seuls les e-mails listés dans `ADMIN_EMAIL` (séparés par des virgules) sont acceptés.
4. Activez la **2FA** sur votre compte dans le [dashboard Clerk](https://dashboard.clerk.com).
5. `/admin` en direct renvoie **404** (le chemin interne n’est pas exposé).

## Provisionner Clerk (une fois)

1. Accepter les termes Marketplace :  
   https://vercel.com/1peu2lovs-projects/~/integrations/accept-terms/clerk?source=cli
2. Puis lancer :

```bash
npx vercel integration add clerk --name emergence-clerk --billing-plan hobby_2025_08 --meta enhanced-authentication=true
npx vercel env pull .env.local --yes
```

3. Dashboard Clerk : allowlist activée avec les e-mails de `ADMIN_EMAIL` (inscriptions publiques fermées), e-mail code / magic link, **2FA** sur chaque compte admin. Pour passer en invite-only : **User & authentication → Access mode → Invite-only**.
4. Mettre `ADMIN_EMAIL` sur les e-mails admin réels, séparés par des virgules (ex. `admin@example.com,client@example.com`).

## Firewall Vercel (recommandé)

Dans le dashboard Vercel → projet **emergence** → **Firewall** → Custom Rule :

| Champ | Valeur |
| --- | --- |
| If | Request Path | Starts with | `/${ADMIN_BASE_PATH}` |
| Then | Rate limit | **20** requests / **60** seconds / per IP |
| Else (optional) | Log / allow |

Optionnel : ajouter un **Challenge** (Bot/JS) sur la même path avant le rate limit.

CLI (si disponible sur votre plan) :

```bash
# Voir la config actuelle
npx vercel firewall --help
```

Sans Firewall, Clerk limite déjà le brute-force sur le login ; la règle Firewall reste une 2ᵉ couche utile contre le scan de l’URL secrète.

## Checklist après deploy

- [ ] `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` + `CLERK_SECRET_KEY` en Production
- [ ] `NEXT_PUBLIC_ADMIN_BASE_PATH` / `ADMIN_BASE_PATH` / `ADMIN_EMAIL` en Production
- [ ] Sign-up public désactivé dans Clerk (allowlist des e-mails admin, ou invite-only)
- [ ] 2FA activée sur le compte admin
- [ ] Bookmark privé de l’URL secrète (pas dans le footer / nav)
- [ ] Règle Firewall rate-limit créée
