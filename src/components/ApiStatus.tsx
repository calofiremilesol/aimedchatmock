import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';

type ApiState = 'loading' | 'ok' | 'error';
type DbState = 'loading' | 'ok' | 'error';

const apiBase = import.meta.env.VITE_API_BASE_URL ?? '';

export function ApiStatus() {
  const [api, setApi] = useState<ApiState>('loading');
  const [db, setDb] = useState<DbState>('loading');

  useEffect(() => {
    const prefix = apiBase.replace(/\/$/, '');

    fetch(`${prefix}/api/health`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((body: { status?: string }) =>
        setApi(body.status === 'ok' ? 'ok' : 'error'),
      )
      .catch(() => setApi('error'));

    fetch(`${prefix}/api/health/db`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((body: { database?: string }) =>
        setDb(body.database === 'connected' ? 'ok' : 'error'),
      )
      .catch(() => setDb('error'));
  }, []);

  return (
    <div className="flex flex-wrap gap-2 pt-2">
      <Badge variant={api === 'ok' ? 'default' : api === 'error' ? 'destructive' : 'secondary'}>
        API {api === 'loading' ? '…' : api === 'ok' ? 'up' : 'down'}
      </Badge>
      <Badge variant={db === 'ok' ? 'default' : db === 'error' ? 'destructive' : 'secondary'}>
        DB {db === 'loading' ? '…' : db === 'ok' ? 'up' : 'down'}
      </Badge>
    </div>
  );
}
