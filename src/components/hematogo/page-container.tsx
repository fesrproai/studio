
import type { ReactNode } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PageContainerProps {
  children: ReactNode;
  title?: string;
}

export function PageContainer({ children, title }: PageContainerProps) {
  return (
    <ScrollArea className="h-full flex-1">
      <div className="p-4 md:p-8 pt-6 space-y-4">
        {title && <h1 className="text-3xl font-bold tracking-tight text-primary pb-2 border-b-2 border-primary/20">{title}</h1>}
        {children}
      </div>
    </ScrollArea>
  );
}
