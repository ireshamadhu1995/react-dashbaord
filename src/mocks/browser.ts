import { setupWorker } from 'msw/browser';
import { dashboardHandlers } from './handlers/dashboard.handlers';
import { authHandlers } from './handlers/auth.handlers';

export const worker = setupWorker(...dashboardHandlers, ...authHandlers);