import { Code, Layout, Moon, Server, Type } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '~/components/ui/card';

const designDecisions = [
  {
    title: 'SSR with React Router v7',
    description:
      'Server-side rendering enabled for fast initial page loads and improved SEO.',
    icon: Server,
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-950/20',
  },
  {
    title: 'shadcn/ui + Tailwind',
    description:
      'Component library built on Radix UI primitives with utility-first CSS for consistent, accessible UI.',
    icon: Layout,
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-50 dark:bg-purple-950/20',
  },
  {
    title: 'TypeScript',
    description:
      'Full type safety across the application to catch errors at compile time.',
    icon: Type,
    color: 'text-indigo-600 dark:text-indigo-400',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/20',
  },
  {
    title: 'Responsive Design',
    description:
      'Mobile-first approach with adaptive layouts using Tailwind breakpoints.',
    icon: Code,
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-50 dark:bg-green-950/20',
  },
  {
    title: 'Dark Theme Default',
    description:
      'CSS variables for theming with dark mode as the primary experience.',
    icon: Moon,
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-50 dark:bg-amber-950/20',
  },
];

const DesignAndDecisionPage = () => {
  return (
    <div className='w-full space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Design Decisions</h1>
        <p className='text-muted-foreground mt-2'>
          Key architectural and design choices that shape this application
        </p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
        {designDecisions.map((decision) => {
          const Icon = decision.icon;
          return (
            <Card
              key={decision.title}
              className='hover:shadow-md transition-shadow'
            >
              <CardHeader className='flex items-center gap-3'>
                <div className={`p-2 rounded-lg ${decision.bgColor}`}>
                  <Icon className={`w-5 h-5 ${decision.color}`} />
                </div>
                <CardTitle className='text-lg'>{decision.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className='text-sm leading-relaxed'>
                  {decision.description}
                </CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default DesignAndDecisionPage;
