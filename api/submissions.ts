import { createClient } from '@supabase/supabase-js';
import { applyApiCors } from '../lib/httpCors.mjs';
import { hasValidApiKey } from '../lib/apiAuth.mjs';

declare var process: { env: Record<string, string | undefined> };

type Req = {
  method?: string;
  query?: Record<string, string | string[]>;
  headers?: { origin?: string; [key: string]: string | string[] | undefined };
};

type Res = {
  status: (n: number) => Res;
  setHeader: (n: string, v: string) => void;
  json: (o: object) => void;
  end: (s?: string) => void;
  send: (body: string) => void;
};

export default async function handler(req: Req, res: Res) {
  applyApiCors(req as any, res as any);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'GET' && req.method !== 'DELETE') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  if (!hasValidApiKey(req)) {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({ success: false, error: 'Database configuration missing' });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);
  const type = req.query?.type as string | undefined;
  const startDate = req.query?.startDate as string | undefined;
  const endDate = req.query?.endDate as string | undefined;

  if (req.method === 'DELETE') {
    const id = req.query?.id as string | undefined;
    const type = req.query?.type as string | undefined;

    if (!id && !type) {
      return res.status(400).json({ success: false, error: 'Provide id or type to delete' });
    }

    try {
      let query = supabase.from('form_submissions').delete();
      if (id) {
        query = query.eq('id', id);
      } else if (type) {
        query = query.eq('type', type);
      }
      const { error } = await query;
      if (error) {
        console.error('[Submissions] Database error:', error.message);
        return res.status(500).json({ success: false, error: 'Database error' });
      }
      return res.status(200).json({ success: true });
    } catch (err) {
      console.error('[Submissions] Delete failed:', err instanceof Error ? err.message : err);
      return res.status(500).json({ success: false, error: 'Internal server error' });
    }
  }

  try {
    let query = supabase
      .from('form_submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (type) {
      query = query.eq('type', type);
    }
    if (startDate) {
      query = query.gte('created_at', startDate);
    }
    if (endDate) {
      query = query.lte('created_at', endDate);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[Submissions] Database error:', error.message);
      return res.status(500).json({ success: false, error: 'Database error' });
    }

    return res.status(200).json({ success: true, data });
  } catch (err) {
    console.error('[Submissions] Request failed:', err instanceof Error ? err.message : err);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
}
