# @segeda/package

Dummy JS balíček, který **není na npmjs.com**. Instaluje se přímo z git repozitáře.

## Instalace

```bash
# konkrétní commit (doporučeno, neměnné)
npm install github:GITHUB_USER/segeda-package#<plný-40znakový-SHA>

# tag
npm install github:GITHUB_USER/segeda-package#v1.0.0

# semver rozsah nad git tagy
npm install "github:GITHUB_USER/segeda-package#semver:^1.0.0"
```

## Použití

```js
import { greet } from '@segeda/package';

console.log(greet('Segeda')); // Ahoj, Segeda! (@segeda/package v1.0.0)
```

## Poznámky

- `package.json` musí ležet v kořeni repozitáře, protože npm neumí instalovat z podadresáře.
- Do `node_modules` se dostanou jen soubory z pole `files` (git závislost prochází přes `npm pack`).
- Balíček záměrně nemá `prepare` ani build skript. npm by ho při instalaci z gitu spouštěl
  i s instalací devDependencies.
