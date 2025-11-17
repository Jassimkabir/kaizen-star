const mockFetch = (data: any, delay = 1000) =>
  new Promise((resolve) =>
    setTimeout(() => resolve(JSON.parse(JSON.stringify(data))), delay)
  );

const getRecentActivities = () =>
  mockFetch(
    [
      { id: 1, activity: 'User logged in', time: '2025-02-20 09:01 AM' },
      { id: 2, activity: 'Uploaded a document', time: '2025-02-20 09:05 AM' },
      { id: 3, activity: 'Viewed dashboard', time: '2025-02-20 09:10 AM' },
    ],
    1200
  );

const getStatistics = () =>
  mockFetch(
    {
      stats: [
        {
          id: 1,
          title: 'Total Revenue',
          value: 1250.0,
          format: 'currency',
          change: 12.5,
          trend: 'up',
          description: 'Trending up this month',
        },
        {
          id: 2,
          title: 'Total Users',
          value: 1205,
          format: 'number',
          change: 8.2,
          trend: 'up',
          description: 'Growth from last month',
        },
        {
          id: 3,
          title: 'Active Users',
          value: 342,
          format: 'number',
          change: -3.1,
          trend: 'down',
          description: 'Slight decrease this week',
        },
        {
          id: 4,
          title: 'New Registrations',
          value: 25,
          format: 'number',
          change: 15.8,
          trend: 'up',
          description: 'Increase from last week',
        },
        {
          id: 5,
          title: 'Conversion Rate',
          value: 4.5,
          format: 'percentage',
          change: 2.3,
          trend: 'up',
          description: 'Improved conversion',
        },
        {
          id: 6,
          title: 'Visitors',
          value: 8450,
          format: 'number',
          change: 5.4,
          trend: 'up',
          description: 'Visitors for the last 6 months',
        },
      ],
    },
    1500
  );

const getNotifications = () =>
  mockFetch(
    [
      { id: 1, message: 'New message from Admin', time: '2 min ago' },
      { id: 2, message: 'Scheduled maintenance at 6 PM', time: '10 min ago' },
      { id: 3, message: 'Security update completed', time: '1 hour ago' },
    ],
    800
  );

const allTasks = [
  { id: 1, title: 'Complete project report', status: 'pending' },
  { id: 2, title: 'Fix UI bugs on dashboard', status: 'in-progress' },
  { id: 3, title: 'Team meeting at 3 PM', status: 'completed' },
  { id: 4, title: 'Update client about revisions', status: 'pending' },
  { id: 5, title: 'Prepare presentation slides', status: 'in-progress' },
];

const searchTasksApi = (query: string) =>
  mockFetch(
    allTasks.filter((t) =>
      t.title.toLowerCase().includes(query.trim().toLowerCase())
    ),
    1000
  );

export {
  getRecentActivities,
  getStatistics,
  getNotifications,
  allTasks,
  searchTasksApi,
};
