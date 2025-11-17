import HomePage from '~/pages/home';
import type { Route } from './+types/home';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Kaizen Star' },
    { name: 'description', content: 'Kaizen Star' },
  ];
}

export default function Home() {
  return <HomePage />;
}
