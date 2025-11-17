import { RotateCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { getRecentActivities } from '~/api/mock-api';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { useAutoRefresh } from '~/hooks/use-auto-refresh';

const RecentActivities: React.FC = () => {
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchRecentActivities = useCallback(() => {
    setLoading(true);
    getRecentActivities()
      .then((res: any) => setActivities(res))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchRecentActivities();
  }, [fetchRecentActivities]);

  useAutoRefresh(fetchRecentActivities, 10_000);

  return (
    <Card className='min-h-[180px]'>
      <CardHeader className='flex items-center justify-between'>
        <CardTitle>Recent Activities</CardTitle>
        {loading && <RotateCw className='w-4 h-4 animate-spin' />}
      </CardHeader>

      <CardContent>
        <div className='space-y-2'>
          {activities.map((a) => (
            <Card key={a.id} className='py-0 w-full'>
              <CardContent className='p-4'>
                <div className='flex items-center justify-between gap-3'>
                  <span className='text-sm'>{a.activity}</span>
                  <span className='text-xs text-muted-foreground'>
                    {a.time}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
          {activities.length === 0 && !loading && (
            <div className='text-sm text-muted-foreground'>
              No recent activities
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivities;
