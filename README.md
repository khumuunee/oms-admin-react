# OMS

Захиалга, нийлүүлэлтийн систем (npm workspaces monorepo).

| Хавтас | Тайлбар | Хөгжүүлэх |
|---|---|---|
| `apps/admin` | Админ тал | `npm run dev:admin` → http://localhost:5173 |
| `apps/buyer` | Худалдан авагч тал | `npm run dev:buyer` → http://localhost:5174 |
| `packages/ui` | Дундын дизайн, компонент | |
| `packages/shared` | Дундын төрөл, туслах функц | |

```sh
npm install          # зөвхөн root дээр
npm run dev          # admin, buyer хоёуланг зэрэг асаана
npx tsc -b           # бүх апп, package-ийн type-check
npm run lint
npm run build:admin
npm run build:buyer
```

## Deploy (Cloudflare, Git-тэй холбосон үед)

Апп бүр өөрийн Worker-тэй, deploy тохиргоо нь аппынхаа хавтаст байна. Worker-ийн нэр давхцаж болохгүй.

| | admin | buyer |
|---|---|---|
| Root directory | `apps/admin` | `apps/buyer` |
| Build watch paths | `apps/admin/*`, `packages/*`, `package.json`, `package-lock.json`, `tsconfig.base.json` | `apps/buyer/*`, `packages/*`, `package.json`, `package-lock.json`, `tsconfig.base.json` |

`packages/` өөрчлөгдвөл хоёр апп хоёулаа дахин deploy болно.
