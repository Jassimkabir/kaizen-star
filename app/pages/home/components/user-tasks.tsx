import { RotateCw } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useEffect, useMemo } from 'react';
import { searchTasksApi } from '~/api/mock-api';
import { useDebounce } from '~/hooks/use-debounce';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { Input } from '~/components/ui/input';

const UserTasks: React.FC = () => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 450);
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetch = useCallback((q = '') => {
    setLoading(true);
    searchTasksApi(q)
      .then((res: any) => setTasks(res))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetch('');
  }, [fetch]);

  useEffect(() => {
    fetch(debouncedQuery);
  }, [debouncedQuery, fetch]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setQuery(e.target.value);

  const completed = useMemo(
    () => tasks.filter((t) => t.status === 'completed').length,
    [tasks]
  );

  return (
    <Card className='min-h-[180px]'>
      <CardHeader className='flex items-center justify-between'>
        <CardTitle>User Tasks</CardTitle>
        <div className='flex items-center gap-3'>
          {loading && <RotateCw className='w-4 h-4 animate-spin' />}
          <Input
            value={query}
            onChange={onChange}
            placeholder='Search tasks...'
            className='w-48'
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className='mb-3 text-sm text-muted-foreground'>
          Completed: {completed} / {tasks.length}
        </div>
        <div className='space-y-2'>
          {tasks.map((t) => (
            <Card key={t.id} className='py-0 w-full'>
              <CardContent className='p-4'>
                <div className='flex items-center justify-between gap-3'>
                  <div className='flex-1'>
                    <div className='text-sm font-medium'>{t.title}</div>
                    <div className='text-xs text-muted-foreground'>
                      Status: {t.status}
                    </div>
                  </div>
                  <div>
                    {t.status === 'completed' ? (
                      <span className='text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'>
                        Done
                      </span>
                    ) : (
                      <span className='text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'>
                        {t.status}
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {tasks.length === 0 && !loading && (
            <div className='text-sm text-muted-foreground'>
              No tasks match your search
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default UserTasks;
