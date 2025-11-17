import { RotateCw, TrendingDown, TrendingUp } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { getStatistics } from '~/api/mock-api';
import { Button } from '~/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '~/components/ui/card';

interface StatItem {
  id: number;
  title: string;
  value: number;
  format: 'currency' | 'number' | 'percentage';
  change: number;
  trend: 'up' | 'down';
  description: string;
}

const StatisticsSummary = () => {
  const [stats, setStats] = useState<StatItem[] | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchStats = useCallback(() => {
    setLoading(true);
    getStatistics()
      .then((res: any) => setStats(res.stats || []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const formatValue = (value: number, format: string) => {
    switch (format) {
      case 'currency':
        return `$${value.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`;
      case 'percentage':
        return `${value}%`;
      default:
        return value.toLocaleString();
    }
  };

  return (
    <div className='space-y-4'>
      <Card>
        <CardHeader className='flex items-center justify-between'>
          <CardTitle>Statistics Summary</CardTitle>
          <Button variant='outline' size='sm' onClick={fetchStats}>
            <RotateCw
              className={`${loading ? 'animate-spin w-4 h-4' : 'w-4 h-4'}`}
            />
            <span className='hidden lg:inline ml-2'>Refresh</span>
          </Button>
        </CardHeader>
        <CardContent>
          {stats ? (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              {stats.map((stat) => (
                <Card
                  key={stat.id}
                  className='bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm'
                >
                  <CardContent className='flex flex-col gap-2'>
                    <div className='text-sm text-muted-foreground'>
                      {stat.title}
                    </div>
                    <div className='flex items-baseline gap-2'>
                      <div className='text-2xl font-semibold'>
                        {formatValue(stat.value, stat.format)}
                      </div>
                      <div
                        className={`flex items-center gap-1 text-sm font-medium ${
                          stat.trend === 'up'
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {stat.trend === 'up' ? (
                          <TrendingUp className='w-4 h-4' />
                        ) : (
                          <TrendingDown className='w-4 h-4' />
                        )}
                        <span>
                          {stat.change > 0 ? '+' : ''}
                          {stat.change}%
                        </span>
                      </div>
                    </div>
                    <CardDescription className='text-xs mt-1'>
                      {stat.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className='text-sm text-muted-foreground'>
              No statistics available
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default StatisticsSummary;
