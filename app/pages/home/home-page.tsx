import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '~/components/ui/tabs';
import RecentActivities from './components/recent-activities';
import StatisticsSummary from './components/statistics-summary';
import Notifications from './components/notifications';
import UserTasks from './components/user-tasks';
import { Label } from '~/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select';
import { Button } from '~/components/ui/button';
import { RotateCcw } from 'lucide-react';

export const TABS = [
  {
    id: 'recent',
    label: 'Recent Activities',
    component: <RecentActivities />,
  },
  {
    id: 'stats',
    label: 'Statistics Summary',
    component: <StatisticsSummary />,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    component: <Notifications />,
  },
  {
    id: 'tasks',
    label: 'User Tasks',
    component: <UserTasks />,
  },
];
const HomePage = () => {
  const [activeTab, setActiveTab] = useState<string>(TABS[0].id);

  return (
    <div className='w-full'>
      <Tabs value={activeTab} onValueChange={setActiveTab} className='w-full'>
        <div className='flex items-center justify-between'>
          <Label htmlFor='view-selector' className='sr-only'>
            View
          </Label>
          <Select value={activeTab} onValueChange={setActiveTab}>
            <SelectTrigger
              className='flex w-fit lg:hidden'
              size='sm'
              id='view-selector'
            >
              <SelectValue placeholder='Select a view' />
            </SelectTrigger>
            <SelectContent>
              {TABS.map((tab) => (
                <SelectItem key={tab.id} value={tab.id}>
                  {tab.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <TabsList className='hidden lg:flex'>
            {TABS.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className='flex items-center gap-2'>
            <Button variant='outline' size='sm'>
              <RotateCcw />
              <span className='hidden lg:inline'>Refresh</span>
            </Button>
          </div>
        </div>
        {TABS.map((tab) => (
          <TabsContent key={tab.id} value={tab.id}>
            {tab.component}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default HomePage;
