"use client";

import React, { useState, useEffect } from 'react';
import {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { ThemeToggleButton } from '@/components/hematogo/theme-toggle-button';
import { PageContainer } from '@/components/hematogo/page-container';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';

import { 
  Home, BookOpenText, BookMarked, Search, FlaskConical, Microscope, Syringe, TestTube, BarChart3, AlertCircle, FileText, Settings, User, LogOut, Download, LifeBuoy, Users, Dna, ShieldCheck, AlertTriangle, Biohazard, Droplet, TestTubeDiagonal, ThermometerSnowflake, ListChecks, Cog, CircuitBoard, Gauge, BellRing, BrainCircuit, PlaySquare
} from 'lucide-react';

import { thematicSectionsData, type ThematicSection } from '@/content/thematic-sections';
import { glossaryTermsData, type GlossaryTerm } from '@/content/glossary-terms';

type PageName = 
  | "inicio"
  | "contenido-temas"
  | "detalle-tema"
  | "glosario"
  | "buscador"
  | "simuladores"
  | "simulador-toma-muestra"
  | "simulador-microhematocrito"
  | "simulador-hemograma";

interface CurrentPageDetail {
  id: string; // e.g., sectionId or termId
  data?: any;
}

const navItems = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "contenido-temas", label: "Contenido por Temas", icon: BookOpenText },
  { id: "glosario", label: "Glosario", icon: BookMarked },
  { id: "buscador", label: "Buscador", icon: Search },
  { id: "simuladores", label: "Simuladores", icon: FlaskConical },
];

const thematicIcons: { [key: string]: React.ElementType } = {
  bioseguridad: ShieldCheck,
  'conducta-accidentes': AlertTriangle,
  'reactivos-peligrosos': Biohazard,
  hemograma: Droplet,
  hematopoyesis: Dna,
  'toma-muestras': Syringe,
  anticoagulantes: TestTubeDiagonal,
  'estabilidad-muestras': ThermometerSnowflake,
  'parametros-hematologicos': ListChecks,
  'tecnologia-contadores': Cog,
  'frotis-morfologia': Microscope,
  'pruebas-coagulacion': Gauge,
  'valores-alerta': BellRing,
  'interpretacion-hemograma': BarChart3,
  'simuladores-interactivos': BrainCircuit,
};

function AppLogo() {
  return (
    <div className="flex items-center gap-2 px-2 py-3">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="h-10 w-10 text-primary">
        <path fill="currentColor" d="M50,5 A20,20 0 0,0 30,25 L30,45 A5,5 0 0,0 35,50 L45,50 A5,5 0 0,0 50,45 L50,25 A20,20 0 0,0 50,5 M50,55 A20,20 0 0,0 70,75 L70,95 A5,5 0 0,0 65,100 L55,100 A5,5 0 0,0 50,95 L50,75 A20,20 0 0,0 50,55 M20,35 Q15,50 20,65 L30,65 Q35,50 30,35 Z M80,35 Q85,50 80,65 L70,65 Q65,50 70,35 Z"/>
        <circle cx="30" cy="20" r="4" fill="hsl(var(--accent))" />
        <circle cx="70" cy="20" r="4" fill="hsl(var(--accent))" />
        <circle cx="30" cy="80" r="4" fill="hsl(var(--accent))" />
        <circle cx="70" cy="80" r="4" fill="hsl(var(--accent))" />
      </svg>
      <div className="flex flex-col">
        <h1 className="text-xl font-bold font-headline text-primary">HematoGO</h1>
        <p className="text-xs text-muted-foreground">UST 2025</p>
      </div>
    </div>
  );
}

export default function HomeApp() {
  const [currentPage, setCurrentPage] = useState<PageName>("inicio");
  const [currentPageDetail, setCurrentPageDetail] = useState<CurrentPageDetail | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<{ type: string; item: any }[]>([]);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      return;
    }
    const lowerSearchTerm = searchTerm.toLowerCase();
    const themeResults = thematicSectionsData
      .filter(section => 
        section.title.toLowerCase().includes(lowerSearchTerm) ||
        (typeof section.content === 'function' && typeof section.content() === 'string' && (section.content() as string).toLowerCase().includes(lowerSearchTerm)) // Basic content search
      )
      .map(item => ({ type: 'tema', item }));

    const glossaryResults = glossaryTermsData
      .filter(term => 
        term.term.toLowerCase().includes(lowerSearchTerm) || 
        term.definition.toLowerCase().includes(lowerSearchTerm)
      )
      .map(item => ({ type: 'glosario', item }));
    
    setSearchResults([...themeResults, ...glossaryResults]);
  };

  const navigateTo = (page: PageName, detail: CurrentPageDetail | null = null) => {
    setCurrentPage(page);
    setCurrentPageDetail(detail);
    // Close sidebar on mobile after navigation
    const mobileSidebarTrigger = document.querySelector('[data-sidebar="trigger"]') as HTMLElement;
    if (mobileSidebarTrigger && window.innerWidth < 768) {
      // Logic to close mobile sidebar, depends on Sidebar component implementation
      // For this specific sidebar, toggling it if open might be one way.
      // Or find a specific close function if available.
    }
  };
  
  const renderContent = () => {
    switch (currentPage) {
      case "inicio":
        return (
          <PageContainer title="Bienvenido a HematoGO">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-4xl font-headline text-primary">HematoGO</CardTitle>
                <CardDescription className="text-lg">Guía interactiva para el estudio de la Hematología Clínica – UST 2025</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-lg leading-relaxed">
                  Esta aplicación está diseñada para ser tu compañera en el aprendizaje y la consulta rápida
                  de los temas fundamentales de la hematología clínica, basada en la guía "Hematología Básica 2025"
                  de la Universidad Santo Tomás.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button size="lg" variant="default" className="w-full justify-start text-left py-6" onClick={() => navigateTo("contenido-temas")}>
                    <BookOpenText className="mr-3 h-6 w-6" />
                    <div>
                      <p className="font-semibold">Contenido por Temas</p>
                      <p className="text-sm font-normal text-primary-foreground/80">Explora los capítulos de la guía.</p>
                    </div>
                  </Button>
                  <Button size="lg" variant="default" className="w-full justify-start text-left py-6" onClick={() => navigateTo("glosario")}>
                    <BookMarked className="mr-3 h-6 w-6" />
                     <div>
                      <p className="font-semibold">Glosario</p>
                      <p className="text-sm font-normal text-primary-foreground/80">Consulta definiciones clave.</p>
                    </div>
                  </Button>
                  <Button size="lg" variant="default" className="w-full justify-start text-left py-6" onClick={() => navigateTo("buscador")}>
                    <Search className="mr-3 h-6 w-6" />
                     <div>
                      <p className="font-semibold">Buscador de Términos</p>
                      <p className="text-sm font-normal text-primary-foreground/80">Encuentra información rápidamente.</p>
                    </div>
                  </Button>
                  <Button size="lg" variant="default" className="w-full justify-start text-left py-6" onClick={() => navigateTo("simuladores")}>
                    <FlaskConical className="mr-3 h-6 w-6" />
                     <div>
                      <p className="font-semibold">Simuladores Interactivos</p>
                      <p className="text-sm font-normal text-primary-foreground/80">Practica tus conocimientos.</p>
                    </div>
                  </Button>
                </div>
                 <Image src="https://placehold.co/800x300.png" alt="Estudiantes de Tecnología Médica" width={800} height={300} className="rounded-lg shadow-md mt-8 mx-auto" data-ai-hint="medical students lab" />
              </CardContent>
            </Card>
          </PageContainer>
        );
      case "contenido-temas":
        return (
          <PageContainer title="Contenido por Temas">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {thematicSectionsData.map((section) => {
                const Icon = thematicIcons[section.id] || BookOpenText;
                return (
                  <Card 
                    key={section.id} 
                    className="hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={() => navigateTo("detalle-tema", { id: section.id })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && navigateTo("detalle-tema", { id: section.id })}
                  >
                    <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                       <div className="p-3 rounded-full bg-primary/10 text-primary">
                        <Icon className="h-8 w-8" />
                       </div>
                       <div>
                        <CardTitle className="text-xl font-headline">{section.emoji} {section.title}</CardTitle>
                       </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        Explora los detalles sobre {section.title.toLowerCase()}.
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </PageContainer>
        );
      case "detalle-tema":
        const section = thematicSectionsData.find(s => s.id === currentPageDetail?.id);
        if (section) {
          return <PageContainer>{section.content()}</PageContainer>;
        }
        return <PageContainer title="Error"><p>Sección no encontrada.</p></PageContainer>;
      
      case "glosario":
        const sortedGlossary = [...glossaryTermsData].sort((a,b) => a.term.localeCompare(b.term));
        return (
          <PageContainer title="Glosario de Términos">
            <div className="space-y-4">
              {sortedGlossary.map(term => (
                <Card key={term.id} className="shadow-md">
                  <CardHeader>
                    <CardTitle className="text-xl font-headline text-primary">{term.term}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p dangerouslySetInnerHTML={{ __html: term.definition }} className="text-base leading-relaxed" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </PageContainer>
        );

      case "buscador":
        return (
          <PageContainer title="Buscador">
            <div className="flex space-x-2 mb-6">
              <Input 
                type="search" 
                placeholder="Buscar término o palabra clave..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-grow"
                aria-label="Campo de búsqueda"
              />
              <Button onClick={handleSearch} aria-label="Buscar"><Search className="mr-2 h-4 w-4" /> Buscar</Button>
            </div>
            {searchResults.length > 0 ? (
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Resultados ({searchResults.length}):</h2>
                {searchResults.map((result, index) => (
                  <Card key={index} className="shadow-sm">
                    <CardHeader>
                      <CardTitle 
                        className="text-lg font-headline hover:text-primary cursor-pointer"
                        onClick={() => {
                          if (result.type === 'tema') navigateTo("detalle-tema", { id: result.item.id });
                          // Could add navigation to specific glossary term if glossary items had anchors
                        }}
                      >
                        {result.item.title || result.item.term} ({result.type === 'tema' ? 'Tema' : 'Glosario'})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {result.type === 'tema' ? 'Sección temática.' : result.item.definition.replace(/<[^>]+>/g, '')}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              searchTerm && <p>No se encontraron resultados para "{searchTerm}".</p>
            )}
          </PageContainer>
        );

      case "simuladores":
        const simulators = [
          { id: "toma-muestra", title: "Toma de Muestra (Venosa/Capilar)", description: "Procedimiento paso a paso.", page: "simulador-toma-muestra" as PageName, icon: Syringe },
          { id: "microhematocrito", title: "Lectura de Microhematocrito", description: "Interpretación visual.", page: "simulador-microhematocrito" as PageName, icon: TestTube },
          { id: "hemograma", title: "Interpretación de Hemograma", description: "Análisis básico de parámetros.", page: "simulador-hemograma" as PageName, icon: BarChart3 },
        ];
        return (
          <PageContainer title="Simuladores Interactivos">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {simulators.map(sim => (
                 <Card 
                    key={sim.id} 
                    className="hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={() => navigateTo(sim.page)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && navigateTo(sim.page)}
                  >
                  <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                    <div className="p-3 rounded-full bg-accent/10 text-accent">
                      <sim.icon className="h-8 w-8" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-headline">{sim.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{sim.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
             <Alert className="mt-8">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>En Desarrollo</AlertTitle>
                <AlertDescription>
                  Los simuladores interactivos son una característica planificada y se implementarán en futuras versiones.
                  Por ahora, esta sección es demostrativa.
                </AlertDescription>
              </Alert>
          </PageContainer>
        );
      
      case "simulador-toma-muestra":
      case "simulador-microhematocrito":
      case "simulador-hemograma":
         return (
          <PageContainer title="Simulador Interactivo (En Desarrollo)">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-headline">Simulador: {
                  currentPage === "simulador-toma-muestra" ? "Toma de Muestra" :
                  currentPage === "simulador-microhematocrito" ? "Lectura de Microhematocrito" :
                  "Interpretación de Hemograma"
                }</CardTitle>
              </CardHeader>
              <CardContent className="text-center py-12">
                <FlaskConical className="mx-auto h-24 w-24 text-primary/50 mb-4" />
                <p className="text-xl text-muted-foreground">
                  Este simulador interactivo está actualmente en desarrollo.
                </p>
                <p className="mt-2">¡Vuelve pronto para probarlo!</p>
                <Image src="https://placehold.co/600x300.png?text=Simulador+Placeholder" alt="Placeholder Simulador" width={600} height={300} className="rounded-md shadow-md mt-8 mx-auto" data-ai-hint="interactive simulation medical" />
                <Button onClick={() => navigateTo("simuladores")} className="mt-8">Volver a Simuladores</Button>
              </CardContent>
            </Card>
          </PageContainer>
        );

      default:
        return <PageContainer title="Página no encontrada" />;
    }
  };

  return (
    <SidebarProvider defaultOpen>
      <div className="flex min-h-screen bg-background">
        <Sidebar collapsible="icon" className="shadow-lg">
          <SidebarHeader>
            <AppLogo />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => navigateTo(item.id as PageName)}
                    isActive={currentPage === item.id || (currentPage === "detalle-tema" && item.id === "contenido-temas") || (currentPage.startsWith("simulador-detail") && item.id === "simuladores")}
                    tooltip={item.label}
                    aria-label={item.label}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="border-t border-sidebar-border pt-2">
            <SidebarMenu>
              <SidebarMenuItem>
                 <a 
                    href="https://placehold.co/hematologia_basica_2025.pdf" // Placeholder PDF Link
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0"
                  >
                  <Download className="h-5 w-5" />
                  <span>Descargar Guía PDF</span>
                 </a>
              </SidebarMenuItem>
            </SidebarMenu>
            <div className="flex items-center justify-between px-2 py-1 mt-auto">
              <ThemeToggleButton />
              <p className="text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">v1.0.0</p>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex-1">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 md:hidden">
            <SidebarTrigger className="sm:hidden" />
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="h-6 w-6 text-primary">
                 <path fill="currentColor" d="M50,5 A20,20 0 0,0 30,25 L30,45 A5,5 0 0,0 35,50 L45,50 A5,5 0 0,0 50,45 L50,25 A20,20 0 0,0 50,5 M50,55 A20,20 0 0,0 70,75 L70,95 A5,5 0 0,0 65,100 L55,100 A5,5 0 0,0 50,95 L50,75 A20,20 0 0,0 50,55 M20,35 Q15,50 20,65 L30,65 Q35,50 30,35 Z M80,35 Q85,50 80,65 L70,65 Q65,50 70,35 Z"/>
                <circle cx="30" cy="20" r="4" fill="hsl(var(--accent))" />
                <circle cx="70" cy="20" r="4" fill="hsl(var(--accent))" />
                <circle cx="30" cy="80" r="4" fill="hsl(var(--accent))" />
                <circle cx="70" cy="80" r="4" fill="hsl(var(--accent))" />
              </svg>
              <h1 className="text-lg font-bold font-headline text-primary">HematoGO</h1>
            </div>
          </header>
          {renderContent()}
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
