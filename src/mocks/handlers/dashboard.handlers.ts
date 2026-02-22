import { http, HttpResponse } from 'msw';

export const dashboardHandlers = [
  http.get('http://localhost:4000/api/dashboard', () => {
    return HttpResponse.json({
      totalUsers: 1250,
      activeUsers: 860,
      revenue: 452000,
      chartData: [
        { label: 'Jan', value: 120 },
        { label: 'Feb', value: 210 },
        { label: 'Mar', value: 340 },
      ],
    });
  }),
];