
import type { ReactNode } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Printer } from 'lucide-react';

interface PageContainerProps {
  children: ReactNode;
  title?: string;
  onBack?: () => void;
  onPrint?: () => void;
}

export function PageContainer({ children, title, onBack, onPrint }: PageContainerProps) {
  return (
    <ScrollArea className="h-full flex-1 page-container">
      <div className="p-4 md:p-8 pt-6 space-y-4">
        <div className="flex items-center justify-between gap-4 pb-2 border-b-2 border-primary/20 page-container-header">
          <div className="flex items-center gap-4">
            {onBack && (
              <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0 no-print" onClick={onBack} aria-label="Volver">
                <ArrowLeft className="h-6 w-6" />
                <span className="sr-only">Volver</span>
              </Button>
            )}
            {title && <h1 className="text-3xl font-bold tracking-tight text-primary">{title}</h1>}
          </div>
          {onPrint && (
            <Button variant="outline" size="icon" onClick={onPrint} className="h-9 w-9 shrink-0 no-print" aria-label="Imprimir">
              <Printer className="h-5 w-5" />
              <span className="sr-only">Imprimir</span>
            </Button>
          )}
        </div>
        {children}
      </div>
    </ScrollArea>
  );
}
