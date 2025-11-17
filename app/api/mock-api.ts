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
      totalUsers: 1205,
      activeUsers: 342,
      newRegistrations: 25,
      revenue: 18500,
      conversionRate: '4.5%',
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
