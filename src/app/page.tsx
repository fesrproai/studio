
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";


import { 
  Home, BookOpenText, BookMarked, Search, FlaskConical, Microscope, Syringe, TestTube, BarChart3, AlertCircle, FileText, Settings, User, LogOut, Download, LifeBuoy, Users, Dna, ShieldCheck, AlertTriangle, Biohazard, Droplet, TestTubeDiagonal, ThermometerSnowflake, ListChecks, Cog, CircuitBoard, Gauge, BellRing, BrainCircuit, PlaySquare, CheckCircle, Info, MoveRight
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
    const mobileSidebarTrigger = document.querySelector('[data-sidebar="trigger"]') as HTMLElement;
    if (mobileSidebarTrigger && window.innerWidth < 768) {
      // This attempts to close the sidebar if it's open by simulating a click on the trigger.
      // Ensure your Sidebar component handles this correctly or provide a direct close function.
      const sheet = document.querySelector('[data-sidebar="sidebar"][data-mobile="true"]');
      if (sheet && sheet.getAttribute('data-state') === 'open') {
        mobileSidebarTrigger.click();
      }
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
            <p className="mb-6 text-muted-foreground">
              Pon a prueba tus conocimientos con estos simuladores diseñados para reforzar tu aprendizaje en técnicas y conceptos clave de hematología.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {simulators.map(sim => (
                 <Card 
                    key={sim.id} 
                    className="hover:shadow-xl transition-shadow cursor-pointer flex flex-col"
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
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">{sim.description}</p>
                  </CardContent>
                  <CardFooter>
                     <Button variant="outline" className="w-full">
                        Iniciar Simulación <MoveRight className="ml-2 h-4 w-4" />
                      </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
             <Alert className="mt-8 bg-primary/5 border-primary/20">
                <BrainCircuit className="h-5 w-5 text-primary" />
                <AlertTitle className="text-primary font-headline">Simuladores en Expansión</AlertTitle>
                <AlertDescription className="text-primary/80">
                  Estamos trabajando para agregar más simuladores interactivos. ¡Vuelve pronto para nuevas experiencias de aprendizaje!
                </AlertDescription>
              </Alert>
          </PageContainer>
        );
      
      case "simulador-toma-muestra":
         return (
          <PageContainer title="Simulador: Toma de Muestra">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Syringe className="h-10 w-10 text-primary" />
                  <CardTitle className="text-3xl font-headline">Simulación de Toma de Muestra (Venosa)</CardTitle>
                </div>
                <CardDescription>Aprende y practica el procedimiento correcto para la toma de muestra sanguínea venosa.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Image src="https://placehold.co/700x350.png" alt="Simulación de Toma de Muestra" width={700} height={350} className="rounded-lg shadow-md mx-auto" data-ai-hint="phlebotomy simulation medical" />
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="text-lg font-semibold">Paso 1: Preparación</AccordionTrigger>
                    <AccordionContent className="text-base space-y-2">
                      <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Verificar la solicitud médica y los datos del paciente.</p>
                      <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Preparar todos los materiales: guantes, torniquete, antiséptico, tubos de recolección adecuados, gasas, curitas.</p>
                      <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Explicar el procedimiento al paciente y asegurar su comodidad.</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger className="text-lg font-semibold">Paso 2: Selección y Punción de la Vena</AccordionTrigger>
                    <AccordionContent className="text-base space-y-2">
                       <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Colocar el torniquete y seleccionar la vena (generalmente en la fosa antecubital).</p>
                       <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Realizar la asepsia del sitio de punción.</p>
                       <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Realizar la venopunción con el bisel de la aguja hacia arriba.</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger className="text-lg font-semibold">Paso 3: Recolección y Finalización</AccordionTrigger>
                    <AccordionContent className="text-base space-y-2">
                       <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Recolectar los tubos en el orden correcto, invirtiéndolos suavemente si contienen aditivos.</p>
                       <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Retirar el torniquete ANTES de retirar la aguja.</p>
                       <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Retirar la aguja y aplicar presión con una gasa. Descartar la aguja en contenedor para cortopunzantes.</p>
                       <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Etiquetar correctamente los tubos.</p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Alert variant="default" className="bg-accent/10 border-accent/30">
                  <Info className="h-5 w-5 text-accent" />
                  <AlertTitle className="text-accent font-semibold">Zona Interactiva (Próximamente)</AlertTitle>
                  <AlertDescription className="text-accent/90">
                    Aquí podrás interactuar con un escenario virtual para practicar los pasos de la toma de muestra.
                  </AlertDescription>
                </Alert>
              </CardContent>
              <CardFooter>
                <Button onClick={() => navigateTo("simuladores")} className="w-full md:w-auto">
                  <MoveRight className="mr-2 h-4 w-4 transform rotate-180" /> Volver a Simuladores
                </Button>
              </CardFooter>
            </Card>
          </PageContainer>
        );

      case "simulador-microhematocrito":
         return (
          <PageContainer title="Simulador: Lectura de Microhematocrito">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <TestTube className="h-10 w-10 text-primary" />
                  <CardTitle className="text-3xl font-headline">Simulación de Lectura de Microhematocrito</CardTitle>
                </div>
                <CardDescription>Aprende a realizar y leer correctamente la prueba de microhematocrito.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Image src="https://placehold.co/700x350.png" alt="Lectura de Microhematocrito" width={700} height={350} className="rounded-lg shadow-md mx-auto" data-ai-hint="microhematocrit tube reader" />
                
                <p className="text-base leading-relaxed">El microhematocrito es una prueba rápida para determinar el porcentaje de glóbulos rojos en una muestra de sangre. Se realiza centrifugando sangre capilar o venosa anticoagulada en un tubo capilar.</p>

                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="text-lg font-semibold">Procedimiento Básico</AccordionTrigger>
                    <AccordionContent className="text-base space-y-2">
                      <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Llenar el tubo capilar con sangre (aprox. 2/3 a 3/4 de su capacidad).</p>
                      <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Sellar un extremo del tubo con plastilina.</p>
                      <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Centrifugar en una microcentrífuga específica durante el tiempo y velocidad indicados.</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger className="text-lg font-semibold">Lectura e Interpretación</AccordionTrigger>
                    <AccordionContent className="text-base space-y-2">
                       <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Después de la centrifugación, se observan tres capas: glóbulos rojos (fondo), capa leucoplaquetaria o "buffy coat" (delgada capa blanquecina), y plasma (arriba).</p>
                       <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Utilizar una tarjeta lectora de microhematocrito. Alinear el fondo de la columna de glóbulos rojos con la línea 0 y el tope del plasma con la línea 100.</p>
                       <p><CheckCircle className="inline h-5 w-5 mr-2 text-green-500" />Leer el valor en la escala donde termina la columna de glóbulos rojos y comienza el buffy coat. Este valor es el hematocrito en porcentaje.</p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                 <Alert variant="default" className="bg-accent/10 border-accent/30">
                  <Info className="h-5 w-5 text-accent" />
                  <AlertTitle className="text-accent font-semibold">Zona Interactiva (Próximamente)</AlertTitle>
                  <AlertDescription className="text-accent/90">
                    Próximamente podrás arrastrar un tubo capilar virtual a una tarjeta lectora y practicar la lectura del microhematocrito.
                  </AlertDescription>
                </Alert>
              </CardContent>
              <CardFooter>
                <Button onClick={() => navigateTo("simuladores")} className="w-full md:w-auto">
                 <MoveRight className="mr-2 h-4 w-4 transform rotate-180" /> Volver a Simuladores
                </Button>
              </CardFooter>
            </Card>
          </PageContainer>
        );

      case "simulador-hemograma":
         return (
          <PageContainer title="Simulador: Interpretación Básica de Hemograma">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <BarChart3 className="h-10 w-10 text-primary" />
                  <CardTitle className="text-3xl font-headline">Simulación de Interpretación de Hemograma</CardTitle>
                </div>
                <CardDescription>Familiarízate con los parámetros básicos del hemograma y su interpretación inicial.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Image src="https://placehold.co/700x350.png" alt="Interpretación de Hemograma" width={700} height={350} className="rounded-lg shadow-md mx-auto" data-ai-hint="blood test results chart" />
                
                <p className="text-base leading-relaxed">Este simulador te presentará casos simplificados para practicar la identificación de alteraciones comunes en el hemograma. Recuerda que la interpretación completa requiere correlación clínica.</p>
                
                <div className="p-4 border rounded-md bg-secondary/30">
                  <h4 className="text-xl font-semibold mb-3 text-secondary-foreground">Ejemplo de Caso Interactivo (Próximamente):</h4>
                  <p className="mb-2"><strong>Paciente:</strong> Juan Pérez, 45 años.</p>
                  <p className="mb-1"><strong>Resultados del Hemograma:</strong></p>
                  <ul className="list-disc ml-6 mb-3">
                    <li>Glóbulos Rojos: 3.5 x10<sup>12</sup>/L (Ref: 4.5-5.5) <span className="text-red-500 font-bold">(Bajo)</span></li>
                    <li>Hemoglobina: 10 g/dL (Ref: 13.5-17.5) <span className="text-red-500 font-bold">(Bajo)</span></li>
                    <li>VCM: 75 fL (Ref: 80-100) <span className="text-red-500 font-bold">(Bajo)</span></li>
                    <li>Leucocitos: 6.0 x10<sup>9</sup>/L (Ref: 4.0-11.0)</li>
                    <li>Plaquetas: 250 x10<sup>9</sup>/L (Ref: 150-450)</li>
                  </ul>
                  <p className="font-medium"><strong>Posible Interpretación:</strong> Anemia microcítica.</p>
                </div>

                <Alert variant="default" className="bg-accent/10 border-accent/30">
                  <Info className="h-5 w-5 text-accent" />
                  <AlertTitle className="text-accent font-semibold">Simulador Interactivo (Próximamente)</AlertTitle>
                  <AlertDescription className="text-accent/90">
                    Se presentarán diferentes perfiles de hemograma y deberás seleccionar la interpretación más probable de una lista de opciones.
                  </AlertDescription>
                </Alert>
              </CardContent>
              <CardFooter>
                 <Button onClick={() => navigateTo("simuladores")} className="w-full md:w-auto">
                  <MoveRight className="mr-2 h-4 w-4 transform rotate-180" /> Volver a Simuladores
                </Button>
              </CardFooter>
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
                    isActive={currentPage === item.id || (currentPage === "detalle-tema" && item.id === "contenido-temas") || (currentPage.startsWith("simulador") && item.id === "simuladores")}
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

