import { RotateCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { getNotifications } from '~/api/mock-api';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { useVisibilityRefresh } from '~/hooks/use-visibility-refresh';

const Notifications: React.FC = () => {
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchNotifications = useCallback(() => {
    setLoading(true);
    getNotifications()
      .then((res: any) => setNotes(res))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  useVisibilityRefresh(fetchNotifications);

  return (
    <Card className='min-h-[180px]'>
      <CardHeader className='flex items-center justify-between'>
        <CardTitle>Notifications</CardTitle>
        {loading && <RotateCw className='w-4 h-4 animate-spin' />}
      </CardHeader>
      <CardContent>
        <div className='space-y-2'>
          {notes.map((n) => (
            <Card key={n.id} className='py-0 w-full'>
              <CardContent className='p-4'>
                <div className='flex items-center justify-between gap-3'>
                  <span className='text-sm'>{n.message}</span>
                  <span className='text-xs text-muted-foreground'>
                    {n.time}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
          {notes.length === 0 && !loading && (
            <div className='text-sm text-muted-foreground'>
              No notifications
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default Notifications;
