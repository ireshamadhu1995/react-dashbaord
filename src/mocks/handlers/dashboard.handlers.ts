import { http, HttpResponse } from 'msw'
import { dashboardMock } from '../data/dashboard.data'
import { DASHBOARD_ENDPOINT } from '../endpoints'

export const dashboardHandlers = [
  http.get(DASHBOARD_ENDPOINT, () => {
    return HttpResponse.json(dashboardMock, { status: 200 })
  }),
]