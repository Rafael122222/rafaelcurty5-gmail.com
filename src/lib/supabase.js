import { createClient } from '@supabase/supabase-js'

// As chaves entram na etapa do banco, no arquivo .env.local (que nunca vai para o GitHub).
// Até lá o app roda com os dados de exemplo e esta conexão fica desligada.
const url = import.meta.env?.VITE_SUPABASE_URL
// Chave publicável (sb_publishable_...). A antiga "anon" o Supabase desliga até o fim de 2026.
const key = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY ?? import.meta.env?.VITE_SUPABASE_ANON_KEY

export const supabase = url && key ? createClient(url, key) : null
