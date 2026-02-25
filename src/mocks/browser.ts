import { setupWorker } from 'msw/browser';
import { dashboardHandlers } from './handlers/dashboard.handlers';
import { authHandlers } from './handlers/auth.handlers';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers, ...dashboardHandlers, ...authHandlers);