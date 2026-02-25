import { http, HttpResponse } from 'msw'
import { dashboardMock } from '../data/dashboard.data'
import { DASHBOARD_ENDPOINT } from '../endpoints'

export const handlers = [
  // Dashboard API
  http.get(DASHBOARD_ENDPOINT, () => {
    return HttpResponse.json(dashboardMock, { status: 200 })
  }),

  // Login API
  http.post('http://localhost:4000/api/auth/login', async ({ request }) => {
    const { email, password } = await request.json() as {
      email: string
      password: string
    }

    if (email === 'iresham@example.com' && password === 'password') {
      return HttpResponse.json({
        accessToken: 'fake-jwt-token',
        user: {
          id: '1',
          name: 'Iresham',
          email,
        },
      })
    }

    return HttpResponse.json(
      { message: 'Invalid credentials' },
      { status: 401 }
    )
  }),
]