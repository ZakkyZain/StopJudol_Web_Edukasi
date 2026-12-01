// Dijalankan Netlify saat build: membuat js/config.js dari environment variable.
// Lokal: bila env tidak ada dan js/config.js sudah ada, file dibiarkan.
const fs = require('fs');
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_ANON_KEY;
const out = 'js/config.js';

if (url && key) {
  fs.writeFileSync(
    out,
    `// File ini dibuat otomatis oleh scripts/gen-config.js. Jangan diedit atau di-commit.\n` +
      `const SUPABASE_URL = ${JSON.stringify(url)};\n` +
      `const SUPABASE_ANON_KEY = ${JSON.stringify(key)};\n`,
  );
  console.log('js/config.js dibuat dari environment variable.');
} else if (fs.existsSync(out)) {
  console.log('Env SUPABASE_URL/SUPABASE_ANON_KEY kosong. Memakai js/config.js yang ada.');
} else {
  console.error('GAGAL: set SUPABASE_URL dan SUPABASE_ANON_KEY di Netlify (Site configuration > Environment variables).');
  process.exit(1);
}
