set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src/server/routes src/server/db src/client src/shared
cat > package.json <<'J'
{ "name": "clinic", "private": true, "type": "module",
  "scripts": { "dev": "vite", "test": "vitest run", "typecheck": "tsc --noEmit" },
  "dependencies": { "fastify": "5.2.0", "pg": "8.13.1", "react": "19.0.0", "zod": "4.1.12" },
  "devDependencies": { "typescript": "5.7.2", "vite": "6.0.5", "vitest": "2.1.8" } }
J
echo '{ "compilerOptions": { "strict": true, "module": "esnext", "moduleResolution": "bundler", "jsx": "react-jsx", "noEmit": true } }' > tsconfig.json
printf '# Clinic\n\nA web app where patients book, move and cancel appointments, and receptionists see the day. React in front, Fastify and Postgres behind, deployed together. Most changes add a step or a field to one of these journeys.\n' > README.md
cat > src/server/db/appointments.ts <<'J'
import { pool } from './pool';

export const findByDay = async (day: string) =>
  (await pool.query('select id, patient_id, starts_at from appointments where starts_at::date = $1', [day])).rows as any[];
J
echo "import { Pool } from 'pg';

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });" > src/server/db/pool.ts
cat > src/server/routes/appointments.ts <<'J'
import type { FastifyInstance } from 'fastify';
import { findByDay } from '../db/appointments';

export const appointments = (app: FastifyInstance) =>
  app.get('/api/appointments', async (req) => findByDay((req.query as any).day));
J
cat > src/client/DayView.tsx <<'J'
import { useEffect, useState } from 'react';

type Appointment = { id: string; patientId: string; startsAt: string };

export function DayView({ day }: { day: string }) {
  const [rows, setRows] = useState<Appointment[]>([]);
  useEffect(() => {
    fetch(`/api/appointments?day=${day}`).then((r) => r.json()).then(setRows);
  }, [day]);
  return <ul>{rows.map((a) => <li key={a.id}>{a.startsAt}</li>)}</ul>;
}
J
echo 'Run `npm run typecheck` and `npm test` after a change.' > AGENTS.md
echo '@AGENTS.md' > CLAUDE.md
git add . && git commit -qm 'feat: day view'
