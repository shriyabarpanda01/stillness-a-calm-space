import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rpatytwiaqtvqxllmabw.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwYXR5dHdpYXF0dnF4bGxtYWJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3NTU1NDEsImV4cCI6MjA5MDMzMTU0MX0.laozufPx8of79PrkSfkSU-3VEOaMINJrg-ru1-Hag_Y'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function callClaude(payload: object) {
  const { data, error } = await supabase.functions.invoke('claude-proxy', {
    body: payload
  })
  if (error) throw error
  return data
}
