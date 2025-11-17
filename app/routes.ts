import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('/design-and-decision', 'routes/design-and-decision.tsx'),
] satisfies RouteConfig;
