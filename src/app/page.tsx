
"use client";

import React, { useState, useEffect, useMemo, useCallback } from 'react';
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
  SidebarInput,
  SidebarGroup,
  SidebarGroupLabel
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { ThemeToggleButton } from '@/components/hematogo/theme-toggle-button';
import { PageContainer } from '@/components/hematogo/page-container';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast"
import toast, { Toaster as HotToaster } from 'react-hot-toast';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from '@/components/ui/skeleton';
import { SplashScreen } from '@/components/hematogo/splash-screen';
import { TipOfTheDay } from '@/components/hematogo/tip-of-the-day';
import { useFontSize } from '@/contexts/font-size-context';
import { DifferentialCounter } from '@/components/hematogo/differential-counter';
import { AIImage } from '@/components/hematogo/ai-image';


import { useAuth } from '@/contexts/auth-context';
import { auth } from '@/lib/firebase';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

import ReactMarkdown from 'react-markdown';


import { 
  Home, BookOpenText, BookMarked, MessageCircle, FlaskConical, Microscope, Syringe, TestTube, BarChart3, AlertCircle, FileText, Settings, User, LogOut, LifeBuoy, Users, Dna, ShieldCheck, AlertTriangle, Biohazard, Droplet, TestTubeDiagonal, ThermometerSnowflake, ListChecks, Cog, BellRing, BrainCircuit, PlaySquare, CheckCircle, Info, MoveRight, RotateCcw, Lightbulb, Sparkles, Filter, Layers, Beaker, Calculator, ScanSearch, AlignVerticalSpaceAround, UsersRound, LogIn, ExternalLink, ChevronRight, CircuitBoard, Gauge, Undo2, Target, Link as LinkIcon, HelpCircle, FileQuestion, BookCopy, Shuffle, History, ArrowLeft, Printer, WandSparkles, Search, BookHeart, Image as ImageIcon, Volume2, Hourglass
} from 'lucide-react';

import { thematicSectionsData, type ThematicSection } from '@/content/thematic-sections';
import { glossaryTermsData, type GlossaryTerm } from '@/content/glossary-terms';
import { quizQuestionsData, type QuizQuestion } from '@/content/quiz-questions';
import { clinicalCasesData, type ClinicalCase, type CaseQuestion } from '@/content/clinical-cases';
import { hematologySearch } from '@/ai/flows/hematology-search-flow';
import { generateImage } from '@/ai/flows/image-generator-flow';
import { askTutor } from '@/ai/flows/tutor-flow';
import { generateClinicalCase } from '@/ai/flows/clinical-case-generator-flow';
import { generateCaseAudio } from '@/ai/flows/audio-generator-flow';

type PageName = 
  | "inicio"
  | "contenido-temas"
  | "detalle-tema"
  | "glosario"
  | "flashcards"
  | "tutor"
  | "casos-clinicos"
  | "generador-casos"
  | "detalle-caso"
  | "simuladores"
  | "simulador-toma-muestra"
  | "simulador-microhematocrito"
  | "simulador-hemograma"
  | "simulador-frotis"
  | "calculos"
  | "calculo-diferencial"
  | "calculo-indices"
  | "banco-imagenes"
  | "ajustes";

interface CurrentPageDetail {
  id: string; 
  data?: any;
}

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

interface CaseQuizState {
  selectedAnswers: { [questionId: string]: string };
  feedback: { [questionId: string]: { isCorrect: boolean; checked: boolean } };
}


const navItems = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "contenido-temas", label: "Contenido por Temas", icon: BookOpenText },
  { id: "glosario", label: "Glosario", icon: BookMarked },
  { id: "flashcards", label: "Flashcards & Quiz", icon: FileQuestion },
  { id: "tutor", label: "Tutor IA", icon: MessageCircle },
  { id: "casos-clinicos", label: "Casos Clínicos", icon: BookHeart },
  { id: "simuladores", label: "Simuladores", icon: FlaskConical },
  { id: "calculos", label: "Cálculos", icon: Calculator },
  { id: "banco-imagenes", label: "Banco de Imágenes IA", icon: ImageIcon },
  { id: "ajustes", label: "Ajustes", icon: Settings },
];

const thematicIcons: { [key: string]: React.ElementType } = {
  bioseguridad: ShieldCheck,
  'conducta-accidentes': AlertTriangle,
  hemograma: Droplet,
  hematopoyesis: Dna,
  'toma-muestras': Syringe,
  anticoagulantes: TestTubeDiagonal,
  'frotis-morfologia': Microscope,
  'pruebas-coagulacion': Gauge,
  'determinacion-hematocrito': Layers,
  'determinacion-hemoglobina': Beaker,
  'indices-eritrocitarios': Calculator,
  'recuento-reticulocitos': ScanSearch,
  'velocidad-sedimentacion': AlignVerticalSpaceAround,
  'conteo-leucocitario': UsersRound,
  'contadores-automaticos': CircuitBoard,
  'reactivos-peligrosos': Biohazard, 
  'estabilidad-muestras': ThermometerSnowflake,
  'parametros-hematologicos': ListChecks, 
  'tecnologia-contadores': Cog, 
  'valores-alerta': BellRing, 
  'interpretacion-hemograma': BarChart3, 
  'simuladores-interactivos': BrainCircuit, 
};

function AppLogo() {
  return (
    <div className="flex items-center gap-2 px-3 py-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-9 w-9 text-primary"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-12.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-5z"
                transform="scale(1.2) translate(-2, -2)" />
          <path d="M12,4c-3.14,1.84-5,5.2-5,9.19C7,17.18,9.82,20,12,20s5-2.82,5-6.81C17,9.2,15.14,5.84,12,4z" opacity="0.6"/>
        </svg>
      <h1 className="text-xl font-bold font-headline text-primary">HematoGO</h1>
    </div>
  );
}

const phlebotomySteps = [
  { id: "prep-1", title: "Verificación y Preparación Inicial", description: "Verificar la solicitud médica y los datos del paciente. Preparar todos los materiales: guantes, torniquete, antiséptico, tubos, gasas, curitas.", points: ["Solicitud verificada", "Paciente identificado", "Materiales listos"] },
  { id: "prep-2", title: "Interacción con el Paciente", description: "Explicar el procedimiento al paciente y asegurar su comodidad y consentimiento.", points: ["Procedimiento explicado", "Paciente cómodo"] },
  { id: "select-1", title: "Selección de Vena", description: "Colocar el torniquete (3-4 dedos por encima del sitio de punción, no más de 1 minuto). Palpar y seleccionar una vena adecuada (generalmente cefálica o basílica en fosa antecubital).", points: ["Torniquete aplicado", "Vena seleccionada"] },
  { id: "select-2", title: "Asepsia", description: "Realizar la asepsia del sitio de punción con alcohol al 70% (movimiento circular del centro a la periferia). Dejar secar al aire.", points: ["Asepsia realizada", "Sitio seco"] },
  { id: "punc-1", title: "Venopunción", description: "Fijar la vena con el pulgar. Realizar la venopunción con el bisel de la aguja hacia arriba, en un ángulo de 15-30°.", points: ["Vena fijada", "Aguja insertada correctamente"] },
  { id: "recol-1", title: "Recolección de Tubos", description: "Conectar y llenar los tubos en el orden correcto. Invertir suavemente los tubos con aditivos 8-10 veces (NO agitar).", points: ["Tubos llenados en orden", "Tubos mezclados suavemente"] },
  { id: "final-1", title: "Retirada", description: "Retirar el torniquete ANTES de retirar la aguja. Retirar la aguja con movimiento suave y aplicar presión inmediata con gasa estéril.", points: ["Torniquete retirado", "Aguja retirada, presión aplicada"] },
  { id: "final-2", title: "Descarte y Etiquetado", description: "Descartar la aguja inmediatamente en contenedor para cortopunzantes. Etiquetar correctamente los tubos FRENTE al paciente. Colocar curita.", points: ["Aguja descartada", "Tubos etiquetados", "Curita colocada"] }
];

const sampleHemogramCase = {
  patientInfo: "Paciente: Ana Gómez, 32 años. Motivo: Chequeo de rutina, refiere cansancio.",
  results: [
    { parameter: "Glóbulos Rojos (RBC)", value: "3.2 x10¹²/L", ref: "4.0-5.4", status: "Bajo" },
    { parameter: "Hemoglobina (HGB)", value: "9.5 g/dL", ref: "12.0-16.0", status: "Bajo" },
    { parameter: "Hematocrito (HCT)", value: "28 %", ref: "36-48", status: "Bajo" },
    { parameter: "Volumen Corpuscular Medio (VCM)", value: "70 fL", ref: "80-100", status: "Bajo" },
    { parameter: "Hemoglobina Corpuscular Media (HCM)", value: "25 pg", ref: "27-33", status: "Bajo" },
    { parameter: "Conc. HCM (CHCM)", value: "30 g/dL", ref: "32-36", status: "Bajo" },
    { parameter: "Ancho Dist. Eritrocitaria (ADE/RDW)", value: "18 %", ref: "11.5-14.5", status: "Alto" },
    { parameter: "Leucocitos (WBC)", value: "7.5 x10⁹/L", ref: "4.5-11.0", status: "Normal" },
    { parameter: "Neutrófilos", value: "60 %", ref: "40-75", status: "Normal" },
    { parameter: "Linfocitos", value: "30 %", ref: "20-45", status: "Normal" },
    { parameter: "Plaquetas (PLT)", value: "280 x10⁹/L", ref: "150-450", status: "Normal" },
  ],
  interpretations: [
    { id: "interp1", text: "Hemograma normal, variaciones dentro de lo esperado." },
    { id: "interp2", text: "Anemia microcítica hipocrómica, posiblemente ferropénica." },
    { id: "interp3", text: "Anemia macrocítica, sugiere deficiencia de B12 o folato." },
    { id: "interp4", text: "Leucocitosis con neutrofilia, posible infección bacteriana." },
  ],
  correctInterpretationId: "interp2",
  explanation: "El caso presenta disminución de Glóbulos Rojos, Hemoglobina y Hematocrito, indicando anemia. El VCM y HCM bajos señalan que los glóbulos rojos son pequeños (microcíticos) y contienen menos hemoglobina de lo normal (hipocrómicos). El ADE (RDW) elevado indica anisocitosis (variación en el tamaño de los glóbulos rojos). Este perfil es característico de una anemia ferropénica (deficiencia de hierro)."
};

const frotisCellsData = [
  {
    id: 'neutrofilo',
    name: 'Neutrófilo',
    dataAiHint: 'neutrophil cell microscope',
    question: '¿Qué tipo de leucocito es este, caracterizado por su núcleo multilobulado y citoplasma con gránulos finos de color neutro/rosa pálido?',
    options: ['Neutrófilo', 'Linfocito', 'Monocito', 'Eosinófilo'],
    correctAnswer: 'Neutrófilo',
    explanation: 'Es un Neutrófilo, el leucocito más abundante. Su núcleo típicamente tiene de 3 a 5 lóbulos conectados por finos filamentos de cromatina. Los gránulos son pequeños y de color rosa pálido o lila. Son fagocitos clave en la respuesta a infecciones bacterianas.',
  },
  {
    id: 'linfocito',
    name: 'Linfocito',
    dataAiHint: 'lymphocyte cell microscope',
    question: 'Esta célula presenta un núcleo grande, redondo u ovalado, que ocupa la mayor parte de la célula, con citoplasma escaso y generalmente agranular de color azul claro. ¿Cuál es?',
    options: ['Neutrófilo', 'Linfocito', 'Monocito', 'Basófilo'],
    correctAnswer: 'Linfocito',
    explanation: 'Es un Linfocito. Característico por su gran núcleo que puede ser redondo, ovalado o ligeramente indentado, y su citoplasma escaso, basófilo (azul claro). Son cruciales para la inmunidad específica (linfocitos T y B).',
  },
  {
    id: 'monocito',
    name: 'Monocito',
    dataAiHint: 'monocyte cell microscope',
    question: 'Este es el leucocito de mayor tamaño, con un núcleo frecuentemente arriñonado o en forma de herradura y citoplasma abundante de color gris azulado, a menudo con vacuolas finas. ¿Qué célula es?',
    options: ['Linfocito', 'Neutrófilo Segmentado', 'Monocito', 'Eosinófilo'],
    correctAnswer: 'Monocito',
    explanation: 'Es un Monocito. Son los leucocitos más grandes, con un núcleo variable (a menudo arriñonado o indentado) y citoplasma abundante, grisáceo, que puede contener finas vacuolas. Son precursores de los macrófagos tisulares.',
  },
  {
    id: 'eosinofilo',
    name: 'Eosinófilo',
    dataAiHint: 'eosinophil cell microscope',
    question: 'Esta célula se distingue por sus grandes gránulos citoplasmáticos que se tiñen de color rojo-anaranjado brillante con la eosina y un núcleo típicamente bilobulado. ¿Cuál es?',
    options: ['Basófilo', 'Neutrófilo en Banda', 'Linfocito Atípico', 'Eosinófilo'],
    correctAnswer: 'Eosinófilo',
    explanation: 'Es un Eosinófilo. Se caracteriza por sus gránulos grandes y eosinófilos (rojo-naranja) en el citoplasma y un núcleo usualmente bilobulado. Participan en respuestas alérgicas y defensa contra parásitos.',
  },
  {
    id: 'basofilo',
    name: 'Basófilo',
    dataAiHint: 'basophil cell microscope',
    question: 'Este leucocito es el menos común y posee gránulos grandes, de color azul oscuro o púrpura intenso, que a menudo oscurecen el núcleo. ¿Cómo se llama?',
    options: ['Monocito', 'Basófilo', 'Célula Plasmática', 'Neutrófilo'],
    correctAnswer: 'Basófilo',
    explanation: 'Es un Basófilo. Son los granulocitos menos frecuentes, reconocibles por sus gránulos grandes, intensamente basófilos (azul oscuro/púrpura) que suelen cubrir el núcleo. Contienen histamina y heparina, involucrados en reacciones de hipersensibilidad.',
  }
];

// Helper function to shuffle an array
const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// --- Erythrocyte Indices Calculator Component ---
const ErythrocyteIndicesCalculator = () => {
  const [rbc, setRbc] = useState('');
  const [hgb, setHgb] = useState('');
  const [hct, setHct] = useState('');
  const [indices, setIndices] = useState<{ vcm: number | null, hcm: number | null, chcm: number | null }>({ vcm: null, hcm: null, chcm: null });
  const [anemiaDiagnosis, setAnemiaDiagnosis] = useState<string | null>(null);

  const calculateIndices = useCallback(() => {
    setAnemiaDiagnosis(null);
    const rbcVal = parseFloat(rbc);
    const hgbVal = parseFloat(hgb);
    const hctVal = parseFloat(hct);

    if (rbcVal > 0 && hgbVal > 0 && hctVal > 0) {
      const vcm = (hctVal / rbcVal) * 10;
      const hcm = (hgbVal / rbcVal) * 10;
      const chcm = (hgbVal / hctVal) * 100;
      
      const calculatedIndices = {
        vcm: parseFloat(vcm.toFixed(1)),
        hcm: parseFloat(hcm.toFixed(1)),
        chcm: parseFloat(chcm.toFixed(1)),
      };
      setIndices(calculatedIndices);
      
      let diagnosis = '';
      if (calculatedIndices.vcm < 80) {
        diagnosis = `Los índices sugieren una morfología microcítica. Si la CHCM también es baja (hipocrómica), este patrón es clásico de la anemia ferropénica o talasemias.`;
      } else if (calculatedIndices.vcm > 100) {
        diagnosis = `Los índices sugieren una morfología macrocítica. Este hallazgo es común en anemias megaloblásticas (déficit de Vitamina B12 o folato) o en hepatopatías.`;
      } else {
        diagnosis = `Los índices sugieren una morfología normocítica. Si se confirma la anemia, las causas pueden ser variadas, como enfermedad crónica, pérdida aguda de sangre o anemia aplásica.`;
      }
      setAnemiaDiagnosis(diagnosis);

    } else {
      setIndices({ vcm: null, hcm: null, chcm: null });
    }
  }, [rbc, hgb, hct]);
  
  const getInterpretation = (value: number | null, type: 'vcm' | 'hcm' | 'chcm') => {
    if (value === null) return '';
    let className = 'text-green-600 dark:text-green-400';
    let text = '';
    
    if (type === 'vcm') {
      if (value < 80) { className = 'text-red-600 dark:text-red-400'; text = 'Microcítico'; }
      else if (value > 100) { className = 'text-yellow-600 dark:text-yellow-400'; text = 'Macrocítico'; }
      else { text = 'Normocítico'; }
    } else if (type === 'hcm') {
      if (value < 27) { className = 'text-red-600 dark:text-red-400'; text = 'Hipocrómico'; }
      else if (value > 33) { className = 'text-yellow-600 dark:text-yellow-400'; text = 'Hipercrómico'; }
      else { text = 'Normocrómico'; }
    } else if (type === 'chcm') {
      if (value < 32) { className = 'text-red-600 dark:text-red-400'; text = 'Hipocrómico'; }
      else if (value > 36) { className = 'text-yellow-600 dark:text-yellow-400'; text = 'Hipercrómico'; }
      else { text = 'Normocrómico'; }
    }
    return <span className={className}>{text}</span>;
  };


  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center space-x-3">
          <Calculator className="h-10 w-10 text-primary" />
          <CardTitle className="text-3xl font-headline">Calculadora de Índices Eritrocitarios</CardTitle>
        </div>
        <CardDescription>Ingresa los valores del hemograma para calcular VCM, HCM y CHCM.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="rbc">Glóbulos Rojos (x10¹²/L)</Label>
            <Input id="rbc" type="number" value={rbc} onChange={(e) => setRbc(e.target.value)} placeholder="Ej: 4.5" />
          </div>
          <div>
            <Label htmlFor="hgb">Hemoglobina (g/dL)</Label>
            <Input id="hgb" type="number" value={hgb} onChange={(e) => setHgb(e.target.value)} placeholder="Ej: 14" />
          </div>
          <div>
            <Label htmlFor="hct">Hematocrito (%)</Label>
            <Input id="hct" type="number" value={hct} onChange={(e) => setHct(e.target.value)} placeholder="Ej: 42" />
          </div>
        </div>
         <Button onClick={calculateIndices} className="w-full">
            <WandSparkles className="mr-2 h-5 w-5"/> Calcular Índices
        </Button>
        {indices.vcm !== null && (
          <div className="space-y-4 pt-4 border-t">
             <CardTitle className="text-2xl font-headline text-primary">Resultados</CardTitle>
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="p-4 text-center">
                    <p className="text-sm font-medium text-muted-foreground">VCM (fL)</p>
                    <p className="text-3xl font-bold">{indices.vcm}</p>
                    <p className="text-sm font-semibold">{getInterpretation(indices.vcm, 'vcm')}</p>
                </Card>
                 <Card className="p-4 text-center">
                    <p className="text-sm font-medium text-muted-foreground">HCM (pg)</p>
                    <p className="text-3xl font-bold">{indices.hcm}</p>
                    <p className="text-sm font-semibold">{getInterpretation(indices.hcm, 'hcm')}</p>
                </Card>
                 <Card className="p-4 text-center">
                    <p className="text-sm font-medium text-muted-foreground">CHCM (g/dL)</p>
                    <p className="text-3xl font-bold">{indices.chcm}</p>
                    <p className="text-sm font-semibold">{getInterpretation(indices.chcm, 'chcm')}</p>
                </Card>
             </div>
             {anemiaDiagnosis && (
                <Alert variant="default" className="mt-4 bg-primary/10 border-primary/30">
                    <Target className="h-4 w-4 text-primary" />
                    <AlertTitle className="font-headline text-primary">Orientación Diagnóstica</AlertTitle>
                    <AlertDescription className="text-primary/90">
                        {anemiaDiagnosis}
                    </AlertDescription>
                </Alert>
             )}
             <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Nota</AlertTitle>
                <AlertDescription>
                  Las fórmulas utilizadas son: VCM = (Hct / RBC) * 10; HCM = (Hgb / RBC) * 10; CHCM = (Hgb / Hct) * 100. Los valores de referencia para la interpretación son aproximados.
                </AlertDescription>
              </Alert>
          </div>
        )}
      </CardContent>
    </Card>
  );
};


export default function HomeApp() {
  const [currentPage, setCurrentPage] = useState<PageName>("inicio");
  const [currentPageDetail, setCurrentPageDetail] = useState<CurrentPageDetail | null>(null);
  const { toast } = useToast();
  const { user, loading: authLoading, isFirebaseInitialized } = useAuth();
  const { fontSize, setFontSize } = useFontSize();

  const [showAppContent, setShowAppContent] = useState(false);

  // Glossary search state
  const [glossarySearchTerm, setGlossarySearchTerm] = useState("");
  
  // AI Search state
  const [aiSearchQuery, setAiSearchQuery] = useState("");
  const [aiSearchResult, setAiSearchResult] = useState<string | null>(null);
  const [isAiSearching, setIsAiSearching] = useState(false);

  // AI Image Bank state
  const [imageBankPrompt, setImageBankPrompt] = useState("");
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);


  // Phlebotomy simulator state
  const [currentPhlebotomyStep, setCurrentPhlebotomyStep] = useState(0);
  const [phlebotomyStepsCompleted, setPhlebotomyStepsCompleted] = useState<boolean[]>(Array(phlebotomySteps.length).fill(false));
  const phlebotomyProgress = (phlebotomyStepsCompleted.filter(Boolean).length / phlebotomySteps.length) * 100;

  // Microhematocrit simulator state
  const [microhematocritReading, setMicrohematocritReading] = useState("");
  const [microhematocritFeedback, setMicrohematocritFeedback] = useState<string | null>(null);
  const [showMicrohematocritAnswer, setShowMicrohematocritAnswer] = useState(false);
  const correctMicrohematocritValue = 42; // Example correct value

  // Hemogram simulator state
  const [selectedInterpretation, setSelectedInterpretation] = useState<string | null>(null);
  const [hemogramFeedback, setHemogramFeedback] = useState<string | null>(null);
  const [showHemogramAnswer, setShowHemogramAnswer] = useState(false);

  // Frotis simulator state
  const [shuffledFrotisCells, setShuffledFrotisCells] = useState<typeof frotisCellsData>([]);
  const [currentFrotisCellIndex, setCurrentFrotisCellIndex] = useState(0);
  const [selectedFrotisOption, setSelectedFrotisOption] = useState<string | null>(null);
  const [frotisSubmissionFeedback, setFrotisSubmissionFeedback] = useState<string | null>(null);
  const [isFrotisCorrect, setIsFrotisCorrect] = useState<boolean | null>(null);
  const [showFrotisCellExplanation, setShowFrotisCellExplanation] = useState(false);

  // Flashcards state
  const [shuffledFlashcards, setShuffledFlashcards] = useState<GlossaryTerm[]>([]);
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);
  const [isFlashcardFlipped, setIsFlashcardFlipped] = useState(false);

  // Quiz State
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuizQuestionIndex, setCurrentQuizQuestionIndex] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
  const [isQuizAnswerChecked, setIsQuizAnswerChecked] = useState(false);
  const [isQuizCorrect, setIsQuizCorrect] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  // AI Tutor State
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [tutorQuery, setTutorQuery] = useState("");
  const [isTutorThinking, setIsTutorThinking] = useState(false);
  const chatContainerRef = React.useRef<HTMLDivElement>(null);
  
  // Clinical Case Quiz State
  const [caseQuizState, setCaseQuizState] = useState<CaseQuizState>({
    selectedAnswers: {},
    feedback: {},
  });

  // AI Case Generator State
  const [caseGeneratorPrompt, setCaseGeneratorPrompt] = useState("");
  const [isGeneratingCase, setIsGeneratingCase] = useState(false);

  // Case Audio State
  const [caseAudioUrl, setCaseAudioUrl] = useState<string | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);

  useEffect(() => {
    // Initialize and shuffle data on client mount
    setShuffledFlashcards(shuffleArray(glossaryTermsData));
    setShuffledFrotisCells(shuffleArray(frotisCellsData));
    setQuizQuestions(shuffleArray(quizQuestionsData));
  }, []);

  const handleShuffleFlashcards = useCallback(() => {
    setShuffledFlashcards(shuffleArray(glossaryTermsData));
    setCurrentFlashcardIndex(0);
    setIsFlashcardFlipped(false);
  }, []);
  
  const handleShuffleFrotisCells = useCallback(() => {
    setShuffledFrotisCells(shuffleArray(frotisCellsData));
    resetFrotisSimulator(true);
  }, []);


  const handleNextFlashcard = () => {
    setCurrentFlashcardIndex((prev) => (prev + 1) % shuffledFlashcards.length);
    setIsFlashcardFlipped(false);
  };

  const handlePreviousFlashcard = () => {
    setCurrentFlashcardIndex((prev) => (prev - 1 + shuffledFlashcards.length) % shuffledFlashcards.length);
    setIsFlashcardFlipped(false);
  };
  
  const handleTutorSubmit = async () => {
    if (!tutorQuery.trim() || isTutorThinking) return;

    const newHistory: ChatMessage[] = [...chatHistory, { role: 'user', content: tutorQuery }];
    setChatHistory(newHistory);
    setTutorQuery("");
    setIsTutorThinking(true);

    try {
      const result = await askTutor({
        history: chatHistory, // Pass previous history for context
        query: tutorQuery,
      });
      setChatHistory(prev => [...prev, { role: 'model', content: result.response }]);
    } catch (error) {
      console.error("AI tutor error:", error);
      setChatHistory(prev => [...prev, { role: 'model', content: "Lo siento, tuve un problema para procesar tu pregunta. Por favor, intenta de nuevo." }]);
      toast({
        variant: "destructive",
        title: "Error del Tutor IA",
        description: "No se pudo conectar con el asistente de IA.",
      });
    } finally {
      setIsTutorThinking(false);
    }
  };

  useEffect(() => {
    // Auto-scroll chat to the bottom
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory]);


  const resetPhlebotomySimulator = useCallback(() => {
    setCurrentPhlebotomyStep(0);
    setPhlebotomyStepsCompleted(Array(phlebotomySteps.length).fill(false));
    toast({ title: "Simulación Reiniciada", description: "El simulador de toma de muestra está listo para empezar de nuevo." });
  }, [toast]);

  const handlePhlebotomyStepComplete = (index: number) => {
    const newCompleted = [...phlebotomyStepsCompleted];
    newCompleted[index] = true;
    setPhlebotomyStepsCompleted(newCompleted);
    if (index < phlebotomySteps.length - 1) {
      setCurrentPhlebotomyStep(index + 1);
      setTimeout(() => {
        const nextTrigger = document.querySelector(`#phleb-item-${index + 1}-trigger`) as HTMLElement;
        if (nextTrigger && nextTrigger.getAttribute('data-state') === 'closed') {
          nextTrigger.click();
        }
      }, 100);
    } else {
       toast({ title: "¡Simulación Completada!", description: "Has completado todos los pasos de la toma de muestra." });
    }
  };

  const resetMicrohematocritSimulator = useCallback(() => {
    setMicrohematocritReading("");
    setMicrohematocritFeedback(null);
    setShowMicrohematocritAnswer(false);
    toast({ title: "Simulador Reiniciado", description: "El simulador de microhematocrito está listo." });
  }, [toast]);

  const checkMicrohematocritReading = () => {
    const userValue = parseFloat(microhematocritReading);
    if (isNaN(userValue)) {
      setMicrohematocritFeedback("Por favor, ingresa un valor numérico.");
      return;
    }
    if (userValue >= correctMicrohematocritValue - 2 && userValue <= correctMicrohematocritValue + 2) {
      setMicrohematocritFeedback(`¡Correcto! El valor ${userValue}% está dentro del rango esperado. El valor de referencia es ${correctMicrohematocritValue}%.`);
       toast({ title: "¡Lectura Correcta!", variant: "default", description: "Tu valor está en el rango esperado." });
    } else if (userValue < correctMicrohematocritValue - 2) {
      setMicrohematocritFeedback(`El valor ${userValue}% es demasiado bajo. Intenta de nuevo o revisa la respuesta. El valor de referencia es ${correctMicrohematocritValue}%.`);
    } else {
      setMicrohematocritFeedback(`El valor ${userValue}% es demasiado alto. Intenta de nuevo o revisa la respuesta. El valor de referencia es ${correctMicrohematocritValue}%.`);
    }
  };

  const resetHemogramSimulator = useCallback(() => {
    setSelectedInterpretation(null);
    setHemogramFeedback(null);
    setShowHemogramAnswer(false);
    toast({ title: "Simulador Reiniciado", description: "El caso de hemograma ha sido reiniciado." });
  }, [toast]);

  const checkHemogramInterpretation = () => {
    if (!selectedInterpretation) {
      setHemogramFeedback("Por favor, selecciona una interpretación.");
      return;
    }
    if (selectedInterpretation === sampleHemogramCase.correctInterpretationId) {
      setHemogramFeedback("¡Interpretación Correcta! " + sampleHemogramCase.explanation);
      toast({ title: "¡Interpretación Correcta!", description: "Buen trabajo analizando el caso.", variant: "default" });
    } else {
      setHemogramFeedback("Interpretación incorrecta. Revisa los datos e intenta de nuevo, o muestra la explicación.");
    }
  };

  const resetFrotisSimulator = useCallback((isShuffling = false) => {
    setCurrentFrotisCellIndex(0);
    setSelectedFrotisOption(null);
    setFrotisSubmissionFeedback(null);
    setIsFrotisCorrect(null);
    setShowFrotisCellExplanation(false);
    if (!isShuffling) {
      toast({ title: "Simulador Reiniciado", description: "El simulador de frotis está listo de nuevo." });
    }
  }, [toast]);

  const handleFrotisOptionChange = (option: string) => {
    setSelectedFrotisOption(option);
    setFrotisSubmissionFeedback(null); // Clear previous feedback when a new option is selected
    setIsFrotisCorrect(null);
    setShowFrotisCellExplanation(false);
  };

  const handleCheckFrotisAnswer = () => {
    if (!selectedFrotisOption) {
      setFrotisSubmissionFeedback("Por favor, selecciona una opción.");
      setIsFrotisCorrect(false);
      setShowFrotisCellExplanation(false);
      toast({ title: "Error", variant: "destructive", description: "Debes seleccionar una respuesta." });
      return;
    }
    const currentCell = shuffledFrotisCells[currentFrotisCellIndex];
    if (selectedFrotisOption === currentCell.correctAnswer) {
      setFrotisSubmissionFeedback("¡Correcto! " + currentCell.explanation);
      setIsFrotisCorrect(true);
      toast({ title: "¡Identificación Correcta!", variant: "default", description: `Has identificado correctamente el ${currentCell.name}.` });
    } else {
      setFrotisSubmissionFeedback(`Incorrecto. La respuesta correcta es ${currentCell.correctAnswer}. ${currentCell.explanation}`);
      setIsFrotisCorrect(false);
      toast({ title: "Identificación Incorrecta", variant: "destructive", description: "Intenta de nuevo o revisa la explicación." });
    }
    setShowFrotisCellExplanation(true);
  };

  const handleNextFrotisCell = () => {
    setSelectedFrotisOption(null);
    setFrotisSubmissionFeedback(null);
    setIsFrotisCorrect(null);
    setShowFrotisCellExplanation(false);
    setCurrentFrotisCellIndex((prevIndex) => (prevIndex + 1) % shuffledFrotisCells.length);
  };

  // --- Quiz Handlers ---
  const handleRestartQuiz = useCallback(() => {
    setQuizQuestions(shuffleArray(quizQuestionsData));
    setCurrentQuizQuestionIndex(0);
    setSelectedQuizOption(null);
    setIsQuizAnswerChecked(false);
    setIsQuizCorrect(false);
    setQuizScore(0);
    setIsQuizFinished(false);
    toast({ title: "Quiz Reiniciado", description: "¡Buena suerte en tu nuevo intento!" });
  }, [toast]);

  const handleCheckQuizAnswer = useCallback(() => {
    if (!selectedQuizOption) {
      toast({
        variant: "destructive",
        title: "Sin respuesta",
        description: "Por favor, selecciona una opción antes de verificar.",
      });
      return;
    }

    const currentQuestion = quizQuestions[currentQuizQuestionIndex];
    const isCorrect = selectedQuizOption === currentQuestion.correctAnswer;

    setIsQuizCorrect(isCorrect);
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
    setIsQuizAnswerChecked(true);
  }, [selectedQuizOption, quizQuestions, currentQuizQuestionIndex, toast]);

  const handleNextQuizQuestion = useCallback(() => {
    if (currentQuizQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuizQuestionIndex(prev => prev + 1);
      setSelectedQuizOption(null);
      setIsQuizAnswerChecked(false);
      setIsQuizCorrect(false);
    } else {
      setIsQuizFinished(true);
    }
  }, [currentQuizQuestionIndex, quizQuestions.length]);
  
  // --- Clinical Case Quiz Handlers ---
  const handleCaseQuizAnswerChange = (questionId: string, selectedOption: string) => {
    setCaseQuizState(prevState => ({
      ...prevState,
      selectedAnswers: {
        ...prevState.selectedAnswers,
        [questionId]: selectedOption,
      },
      // Reset feedback when a new option is selected
      feedback: {
        ...prevState.feedback,
        [questionId]: { isCorrect: false, checked: false },
      }
    }));
  };

  const handleCheckCaseQuizAnswer = (question: CaseQuestion) => {
    const selectedAnswer = caseQuizState.selectedAnswers[question.id];
    if (!selectedAnswer) {
      toast({
        variant: "destructive",
        title: "Sin respuesta",
        description: "Por favor, selecciona una opción.",
      });
      return;
    }
    
    const isCorrect = selectedAnswer === question.correctAnswer;
    setCaseQuizState(prevState => ({
      ...prevState,
      feedback: {
        ...prevState.feedback,
        [question.id]: { isCorrect, checked: true },
      },
    }));
  };
  
  const resetCaseQuiz = () => {
    setCaseQuizState({ selectedAnswers: {}, feedback: {} });
  };


  const handleSignInWithGoogle = async () => {
    if (!isFirebaseInitialized) {
      toast({
        variant: "destructive",
        title: "Error de Configuración",
        description: "Firebase no está configurado correctamente. Contacta al administrador.",
      });
      return;
    }
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast({ title: "Inicio de sesión exitoso", description: `Bienvenido de nuevo!` });
    } catch (error: any) {
      console.error("Error al iniciar sesión con Google:", error);
      toast({
        variant: "destructive",
        title: "Error de inicio de sesión",
        description: error.message || "No se pudo iniciar sesión con Google. Intenta de nuevo.",
      });
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      toast({ title: "Cierre de sesión exitoso" });
    } catch (error: any) {
      console.error("Error al cerrar sesión:", error);
      toast({
        variant: "destructive",
        title: "Error al cerrar sesión",
        description: error.message || "No se pudo cerrar la sesión. Intenta de nuevo.",
      });
    }
  };

  const getPageTitle = useCallback((page: PageName, detail?: CurrentPageDetail | null): string => {
    if (page === "detalle-tema" && detail?.id) {
      const section = thematicSectionsData.find(s => s.id === detail.id);
      return section ? `${section.title}` : "Detalle de Tema";
    }
     if (page === "detalle-caso" && detail?.data) {
      const clinicalCase = detail.data as ClinicalCase;
      return clinicalCase ? `Caso: ${clinicalCase.caseTitle}` : "Detalle de Caso";
    }
    if (page === "generador-casos") return "Generador de Casos Clínicos IA";
    if (page === "simulador-toma-muestra") return "Simulador: Toma de Muestra";
    if (page === "simulador-microhematocrito") return "Simulador: Microhematocrito";
    if (page === "simulador-hemograma") return "Simulador: Hemograma";
    if (page === "simulador-frotis") return "Simulador: Frotis Sanguíneo";
    if (page === "calculo-diferencial") return "Cálculo: Contador Diferencial";
    if (page === "calculo-indices") return "Cálculo: Índices Eritrocitarios";
    
    const navItem = navItems.find(item => item.id === page);
    return navItem?.label || "Página Desconocida";
  }, []);


  const navigateTo = useCallback((page: PageName, detail: CurrentPageDetail | null = null) => {
    setCurrentPage(page);
    setCurrentPageDetail(detail);

    if (page === "flashcards") {
       handleShuffleFlashcards(); 
       handleRestartQuiz();
    }
    if (page === 'simulador-frotis') {
      handleShuffleFrotisCells();
    }
    if (page === 'detalle-caso') {
      resetCaseQuiz();
      setCaseAudioUrl(null); // Reset audio URL on new case navigation
    }
    
    setGlossarySearchTerm(""); 

    // Auto-close mobile sidebar on navigation
    const mobileSidebarTrigger = document.querySelector('[data-sidebar="trigger"]') as HTMLElement;
    if (mobileSidebarTrigger && window.innerWidth < 768) {
      const sheet = document.querySelector('[data-sidebar="sidebar"][data-mobile="true"]');
      if (sheet && sheet.getAttribute('data-state') === 'open') {
        mobileSidebarTrigger.click();
      }
    }
  }, [handleShuffleFlashcards, handleShuffleFrotisCells, handleRestartQuiz]);

  const filteredGlossaryTerms = useMemo(() => {
    if (!glossarySearchTerm.trim()) {
      return [...glossaryTermsData].sort((a,b) => a.term.localeCompare(b.term));
    }
    const lowercasedFilter = glossarySearchTerm.toLowerCase();
    return glossaryTermsData
      .filter(term => 
        term.term.toLowerCase().includes(lowercasedFilter) || 
        term.definition.toLowerCase().includes(lowercasedFilter)
      )
      .sort((a,b) => a.term.localeCompare(b.term));
  }, [glossarySearchTerm]);
  
    const handleAiSearch = useCallback(async () => {
    if (!aiSearchQuery.trim()) return;
    setIsAiSearching(true);
    setAiSearchResult(null);
    try {
      const result = await hematologySearch({ query: aiSearchQuery });
      setAiSearchResult(result.response);
    } catch (error) {
      console.error("AI search error:", error);
      setAiSearchResult("Hubo un error al realizar la búsqueda. Por favor, intenta de nuevo.");
      toast({
        variant: "destructive",
        title: "Error de Búsqueda IA",
        description: "No se pudo conectar con el asistente de IA.",
      });
    } finally {
      setIsAiSearching(false);
    }
  }, [aiSearchQuery, toast]);
  
  const handleImageGeneration = async () => {
    if (!imageBankPrompt.trim() || isGeneratingImage) return;

    setIsGeneratingImage(true);
    setGeneratedImageUrl(null);
    const toastId = toast.loading('Generando imagen... por favor espera.');

    try {
      const result = await generateImage({ prompt: imageBankPrompt });
      setGeneratedImageUrl(result.imageUri);
      toast.success('¡Imagen generada con éxito!', { id: toastId });
    } catch (error) {
      console.error("AI image generation error:", error);
      toast.error('Error al generar la imagen. Intenta de nuevo.', { id: toastId });
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleCaseGeneration = async () => {
    if (!caseGeneratorPrompt.trim() || isGeneratingCase) return;

    setIsGeneratingCase(true);
    const toastId = toast.loading('Generando caso clínico con IA... Esto puede tardar un momento.');

    try {
      const generatedCase = await generateClinicalCase({ topic: caseGeneratorPrompt });
      toast.success('¡Caso clínico generado con éxito!', { id: toastId });
      navigateTo("detalle-caso", { id: generatedCase.id, data: generatedCase });
    } catch (error) {
      console.error("AI clinical case generation error:", error);
      toast.error('Error al generar el caso clínico. Por favor, intenta de nuevo.', { id: toastId });
    } finally {
      setIsGeneratingCase(false);
    }
  };

  const handleAudioGeneration = useCallback(async (clinicalCase: ClinicalCase) => {
    if (!clinicalCase || isGeneratingAudio) return;

    setIsGeneratingAudio(true);
    setCaseAudioUrl(null);
    try {
      const result = await generateCaseAudio(clinicalCase);
      setCaseAudioUrl(result.audioUri);
    } catch (error) {
      console.error("AI audio generation error:", error);
      toast.error('Error al generar el audio del caso.');
    } finally {
      setIsGeneratingAudio(false);
    }
  }, [isGeneratingAudio]);


  const renderContent = () => {
    switch (currentPage) {
      case "inicio":
        return (
          <PageContainer title="Bienvenido a HematoGO">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-4xl font-headline text-primary">HematoGO</CardTitle>
                <CardDescription className="text-lg">Tu compañero de estudio para la Hematología Clínica</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-lg leading-relaxed">
                  Esta aplicación está diseñada para ser tu compañera en el aprendizaje y la consulta rápida
                  de los temas fundamentales de la hematología clínica.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button size="lg" variant="default" className="w-full justify-start text-left py-6 transition-transform hover:scale-105" onClick={() => navigateTo("contenido-temas")}>
                    <BookOpenText className="mr-3 h-6 w-6" />
                    <div>
                      <p className="font-semibold">Contenido por Temas</p>
                      <p className="text-sm font-normal text-primary-foreground/80">Explora los capítulos de la guía.</p>
                    </div>
                  </Button>
                  <Button size="lg" variant="default" className="w-full justify-start text-left py-6 transition-transform hover:scale-105" onClick={() => navigateTo("glosario")}>
                    <BookMarked className="mr-3 h-6 w-6" />
                     <div>
                      <p className="font-semibold">Glosario</p>
                      <p className="text-sm font-normal text-primary-foreground/80">Consulta definiciones clave.</p>
                    </div>
                  </Button>
                   <Button size="lg" variant="default" className="w-full justify-start text-left py-6 transition-transform hover:scale-105" onClick={() => navigateTo("flashcards")}>
                    <FileQuestion className="mr-3 h-6 w-6" />
                     <div>
                      <p className="font-semibold">Flashcards & Quiz</p>
                      <p className="text-sm font-normal text-primary-foreground/80">Pon a prueba tu conocimiento.</p>
                    </div>
                  </Button>
                  <Button size="lg" variant="default" className="w-full justify-start text-left py-6 transition-transform hover:scale-105" onClick={() => navigateTo("tutor")}>
                    <MessageCircle className="mr-3 h-6 w-6" />
                     <div>
                      <p className="font-semibold">Tutor IA</p>
                      <p className="text-sm font-normal text-primary-foreground/80">Habla con un tutor de IA.</p>
                    </div>
                  </Button>
                  <Button size="lg" variant="default" className="w-full justify-start text-left py-6 transition-transform hover:scale-105" onClick={() => navigateTo("simuladores")}>
                    <FlaskConical className="mr-3 h-6 w-6" />
                     <div>
                      <p className="font-semibold">Simuladores Interactivos</p>
                      <p className="text-sm font-normal text-primary-foreground/80">Practica tus conocimientos.</p>
                    </div>
                  </Button>
                   <Button size="lg" variant="default" className="w-full justify-start text-left py-6 transition-transform hover:scale-105" onClick={() => navigateTo("calculos")}>
                    <Calculator className="mr-3 h-6 w-6" />
                     <div>
                      <p className="font-semibold">Cálculos Hematológicos</p>
                      <p className="text-sm font-normal text-primary-foreground/80">Accede a herramientas de cálculo.</p>
                    </div>
                  </Button>
                </div>
                 <TipOfTheDay />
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
                    className="cursor-pointer transition-all duration-200 ease-in-out hover:shadow-xl hover:scale-[1.03] hover:border-primary/30"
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
                        <CardTitle className="text-xl font-headline">{section.title}</CardTitle>
                       </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        Explora los detalles sobre {section.title.toLowerCase()}.
                      </p>
                    </CardContent>
                     <CardFooter className="pt-2 pb-4">
                        <Button variant="link" className="p-0 h-auto text-sm text-accent hover:text-accent/80" tabIndex={-1}>
                            Ver más <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </PageContainer>
        );
      case "detalle-tema": {
        const section = thematicSectionsData.find(s => s.id === currentPageDetail?.id);
        if (section) {
          return (
            <PageContainer title={section.title} onBack={() => navigateTo("contenido-temas")} onPrint={() => window.print()}>
              {section.content()}
            </PageContainer>
          );
        }
        return <PageContainer title="Error"><p>Sección no encontrada.</p></PageContainer>;
      }
      case "glosario":
        return (
          <PageContainer title="Glosario de Términos">
            <div className="mb-6 relative">
              <Input 
                type="search" 
                placeholder="Buscar término en el glosario..." 
                value={glossarySearchTerm}
                onChange={(e) => setGlossarySearchTerm(e.target.value)}
                className="pl-10 text-base"
                aria-label="Buscar en Glosario"
              />
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
            
            {filteredGlossaryTerms.length > 0 ? (
              <div className="space-y-4">
                {filteredGlossaryTerms.map(term => (
                  <Card key={term.id} className="shadow-md">
                    <CardHeader>
                      <CardTitle className="text-xl font-headline text-primary">{term.term}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="prose dark:prose-invert max-w-none text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: term.definition }} />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Alert variant="destructive">
                <FileQuestion className="h-5 w-5" />
                <AlertTitle className="font-headline">No se encontraron términos</AlertTitle>
                <AlertDescription>
                  No hay términos que coincidan con "{glossarySearchTerm}". Intenta con otra palabra o revisa el listado completo.
                </AlertDescription>
              </Alert>
            )}
          </PageContainer>
        );
      case "flashcards": {
        const currentFlashcard = shuffledFlashcards[currentFlashcardIndex];
        const currentQuizQuestion = quizQuestions[currentQuizQuestionIndex];
        const quizProgress = isQuizFinished ? 100 : (currentQuizQuestionIndex / quizQuestions.length) * 100;
        return (
          <PageContainer title="Flashcards & Quiz">
            <Tabs defaultValue="flashcards" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="flashcards"><BookCopy className="mr-2 h-4 w-4"/>Flashcards</TabsTrigger>
                <TabsTrigger value="quiz"><BrainCircuit className="mr-2 h-4 w-4"/>Quiz de Práctica</TabsTrigger>
              </TabsList>
              <TabsContent value="flashcards" className="pt-6">
                {shuffledFlashcards.length > 0 && currentFlashcard ? (
                  <Card className="max-w-xl mx-auto shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-center text-2xl font-headline text-primary">
                        Flashcard ({currentFlashcardIndex + 1} / {shuffledFlashcards.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div 
                        className="min-h-[200px] flex items-center justify-center p-6 border rounded-md cursor-pointer bg-card hover:bg-muted/50 transition-colors"
                        onClick={() => setIsFlashcardFlipped(!isFlashcardFlipped)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && setIsFlashcardFlipped(!isFlashcardFlipped)}
                        aria-live="polite"
                      >
                        {isFlashcardFlipped ? (
                          <div className="prose dark:prose-invert text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: currentFlashcard.definition }} />
                        ) : (
                          <h2 className="text-3xl font-bold text-center">{currentFlashcard.term}</h2>
                        )}
                      </div>
                      <p className="text-center text-sm text-muted-foreground mt-2">
                        {isFlashcardFlipped ? "Mostrando Definición" : "Mostrando Término"} (Haz clic para voltear)
                      </p>
                    </CardContent>
                    <CardFooter className="flex flex-col sm:flex-row justify-between gap-2">
                      <Button onClick={handlePreviousFlashcard} variant="outline">
                        <Undo2 className="mr-2 h-4 w-4 transform rotate-180 scale-x-[-1]" /> Anterior
                      </Button>
                      <Button onClick={handleShuffleFlashcards} variant="secondary">
                        <Shuffle className="mr-2 h-4 w-4" /> Barajar
                      </Button>
                      <Button onClick={handleNextFlashcard} variant="outline">
                        Siguiente <MoveRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                ) : (
                  <p>Cargando flashcards...</p>
                )}
              </TabsContent>
              <TabsContent value="quiz" className="pt-6">
                 <Card className="max-w-3xl mx-auto shadow-xl">
                  {isQuizFinished ? (
                     <CardContent className="pt-6 text-center">
                        <CardTitle className="text-3xl font-headline text-primary mb-4">¡Quiz Completado!</CardTitle>
                        <CheckCircle className="h-16 w-16 text-green-500 mx-auto my-4"/>
                        <p className="text-2xl mb-2">Tu puntuación final es:</p>
                        <p className="text-4xl font-bold mb-6">{quizScore} / {quizQuestions.length}</p>
                        <Button onClick={handleRestartQuiz} size="lg">
                          <RotateCcw className="mr-2 h-5 w-5"/> Volver a Intentar
                        </Button>
                     </CardContent>
                  ) : (
                    <>
                      <CardHeader>
                        <CardTitle className="text-center text-2xl font-headline text-primary">
                          Pregunta {currentQuizQuestionIndex + 1} de {quizQuestions.length}
                        </CardTitle>
                        <Progress value={quizProgress} className="w-full mt-2" />
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <p className="text-lg font-semibold text-center min-h-[5em] flex items-center justify-center">{currentQuizQuestion.question}</p>
                        <RadioGroup 
                          value={selectedQuizOption || ""} 
                          onValueChange={setSelectedQuizOption}
                          disabled={isQuizAnswerChecked}
                          className="space-y-3"
                        >
                          {currentQuizQuestion.options.map((option, index) => (
                            <Label 
                              key={index} 
                              htmlFor={`quiz-opt-${index}`} 
                              className={`flex items-center space-x-3 p-3 border rounded-md cursor-pointer transition-colors ${
                                isQuizAnswerChecked && option === currentQuizQuestion.correctAnswer ? 'border-green-500 bg-green-500/10' :
                                isQuizAnswerChecked && option === selectedQuizOption && !isQuizCorrect ? 'border-red-500 bg-red-500/10' :
                                'hover:bg-muted/50'
                              }`}
                            >
                              <RadioGroupItem value={option} id={`quiz-opt-${index}`} />
                              <span className="text-base">{option}</span>
                            </Label>
                          ))}
                        </RadioGroup>
                        {isQuizAnswerChecked && (
                           <Alert variant={isQuizCorrect ? 'default' : 'destructive'} className={isQuizCorrect ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}>
                             {isQuizCorrect ? <CheckCircle className="h-5 w-5 text-green-600"/> : <AlertTriangle className="h-5 w-5 text-red-600"/>}
                            <AlertTitle className="font-bold">{isQuizCorrect ? "¡Correcto!" : "Incorrecto"}</AlertTitle>
                            <AlertDescription>{currentQuizQuestion.explanation}</AlertDescription>
                          </Alert>
                        )}
                      </CardContent>
                      <CardFooter className="flex justify-end">
                        {!isQuizAnswerChecked ? (
                           <Button onClick={handleCheckQuizAnswer}>
                             <CheckCircle className="mr-2 h-4 w-4" /> Verificar
                           </Button>
                        ) : (
                           <Button onClick={handleNextQuizQuestion}>
                            {currentQuizQuestionIndex === quizQuestions.length - 1 ? "Finalizar Quiz" : "Siguiente"} <MoveRight className="ml-2 h-4 w-4" />
                           </Button>
                        )}
                      </CardFooter>
                    </>
                  )}
                 </Card>
              </TabsContent>
            </Tabs>
          </PageContainer>
        );
      }
      case "tutor":
        return (
          <PageContainer title="Tutor IA HematoBot">
            <div className="flex flex-col h-[calc(100vh-10rem)] max-h-[700px] max-w-3xl mx-auto">
              <Card className="flex-grow flex flex-col shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <MessageCircle />
                    <span>Conversando con HematoBot</span>
                  </CardTitle>
                   <CardDescription>
                    Hazle preguntas o pídele que defina términos con su herramienta de glosario.
                  </CardDescription>
                </CardHeader>
                <ScrollArea className="flex-grow p-4" ref={chatContainerRef}>
                  <div className="space-y-4">
                    {chatHistory.length === 0 && (
                      <Alert variant="default" className="bg-primary/5 border-primary/20">
                          <Info className="h-5 w-5 text-primary" />
                          <AlertTitle className="text-primary font-headline">¡Hola! Soy HematoBot</AlertTitle>
                          <AlertDescription className="text-primary/80">
                            Puedes preguntarme algo como: <br/>
                            - "¿Qué es la anisocitosis?"<br/>
                            - "¿Cuál es la función de los neutrófilos?"
                          </AlertDescription>
                      </Alert>
                    )}
                    {chatHistory.map((msg, index) => (
                      <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'model' && <Avatar className="h-8 w-8"><AvatarFallback>AI</AvatarFallback></Avatar>}
                        <div className={`rounded-lg px-4 py-2 max-w-sm md:max-w-md lg:max-w-lg ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                           <ReactMarkdown
                              className="prose dark:prose-invert"
                              components={{
                                p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                                strong: ({node, ...props}) => <strong className="font-bold" {...props} />,
                                ul: ({node, ...props}) => <ul className="list-disc list-inside" {...props} />,
                                ol: ({node, ...props}) => <ol className="list-decimal list-inside" {...props} />,
                              }}
                            >{msg.content}</ReactMarkdown>
                        </div>
                         {msg.role === 'user' && <Avatar className="h-8 w-8"><AvatarFallback><User/></AvatarFallback></Avatar>}
                      </div>
                    ))}
                    {isTutorThinking && (
                       <div className="flex items-end gap-2 justify-start">
                         <Avatar className="h-8 w-8"><AvatarFallback>AI</AvatarFallback></Avatar>
                         <div className="rounded-lg px-4 py-2 bg-muted flex items-center space-x-2">
                           <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                           <span className="text-sm text-muted-foreground">HematoBot está pensando...</span>
                         </div>
                       </div>
                    )}
                  </div>
                </ScrollArea>
                <CardFooter className="pt-4 border-t">
                   <div className="flex w-full space-x-2">
                      <Input
                        type="text"
                        placeholder="Escribe tu pregunta a HematoBot..."
                        value={tutorQuery}
                        onChange={(e) => setTutorQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleTutorSubmit()}
                        disabled={isTutorThinking}
                        className="flex-grow text-base"
                      />
                      <Button onClick={handleTutorSubmit} disabled={isTutorThinking || !tutorQuery.trim()}>
                        {isTutorThinking ? <Sparkles className="h-4 w-4 animate-spin" /> : <MoveRight className="h-4 w-4" />}
                        <span className="sr-only">Enviar</span>
                      </Button>
                    </div>
                </CardFooter>
              </Card>
            </div>
          </PageContainer>
        );
      case "casos-clinicos":
        return (
          <PageContainer title="Casos Clínicos de Estudio">
             <div className="mb-8">
                <Card 
                  className="cursor-pointer transition-all duration-200 ease-in-out hover:shadow-xl hover:scale-[1.03] bg-gradient-to-br from-primary/80 to-accent/80 text-primary-foreground"
                  onClick={() => navigateTo("generador-casos")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && navigateTo("generador-casos")}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl font-headline">
                      <WandSparkles className="h-8 w-8" />
                      Generador de Casos Clínicos con IA
                    </CardTitle>
                    <CardDescription className="text-primary-foreground/90">
                      Crea casos de estudio únicos y personalizados sobre cualquier tema de hematología para poner a prueba tus conocimientos.
                    </CardDescription>
                  </CardHeader>
                </Card>
            </div>
             <h2 className="text-2xl font-bold mb-4 text-primary font-headline">Casos Predefinidos</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clinicalCasesData.map((clinicalCase) => (
                  <Card 
                    key={clinicalCase.id} 
                    className="cursor-pointer transition-all duration-200 ease-in-out hover:shadow-xl hover:scale-[1.03] hover:border-accent/30 flex flex-col"
                    onClick={() => navigateTo("detalle-caso", { id: clinicalCase.id, data: clinicalCase })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && navigateTo("detalle-caso", { id: clinicalCase.id, data: clinicalCase })}
                  >
                    <CardHeader className="pb-2">
                       <CardTitle className="text-xl font-headline text-primary">{clinicalCase.caseTitle}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {clinicalCase.clinicalHistory}
                      </p>
                    </CardContent>
                     <CardFooter className="pt-2 pb-4">
                        <Button variant="link" className="p-0 h-auto text-sm text-accent hover:text-accent/80" tabIndex={-1}>
                            Ver caso completo <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </PageContainer>
        );
      case "generador-casos":
        return (
          <PageContainer title="Generador de Casos Clínicos IA" onBack={() => navigateTo("casos-clinicos")}>
            <Card className="shadow-lg max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-primary flex items-center">
                  <WandSparkles className="text-4xl mr-3" /> Generador de Casos Clínicos
                </CardTitle>
                <CardDescription>
                  Escribe un tema o diagnóstico hematológico y la IA generará un caso de estudio completo para que lo resuelvas.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="case-prompt" className="text-base">Tema del Caso Clínico</Label>
                  <Input
                    id="case-prompt"
                    type="text"
                    value={caseGeneratorPrompt}
                    onChange={(e) => setCaseGeneratorPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCaseGeneration()}
                    placeholder="Ej: Anemia megaloblástica, leucemia mieloide crónica..."
                    className="text-base"
                    disabled={isGeneratingCase}
                  />
                  <p className="text-sm text-muted-foreground">Sé tan específico como quieras. Prueba "Policitemia Vera" o "Talasemia menor".</p>
                </div>
                
                <Button onClick={handleCaseGeneration} disabled={isGeneratingCase || !caseGeneratorPrompt.trim()} className="w-full" size="lg">
                  {isGeneratingCase ? <Sparkles className="mr-2 h-5 w-5 animate-spin" /> : <BrainCircuit className="mr-2 h-5 w-5" />}
                  {isGeneratingCase ? "Generando Caso..." : "Generar Caso con IA"}
                </Button>
              </CardContent>
              <CardFooter>
                  <Alert variant="default" className="bg-accent/10 border-accent/30">
                    <Info className="h-5 w-5 text-accent" />
                    <AlertTitle className="font-headline text-accent">¿Cómo funciona?</AlertTitle>
                    <AlertDescription className="text-accent/90">
                      La IA creará una historia clínica, resultados de laboratorio, interpretación y preguntas de opción múltiple totalmente nuevos basados en el tema que proporciones.
                    </AlertDescription>
                  </Alert>
              </CardFooter>
            </Card>
          </PageContainer>
        );
      case "detalle-caso": {
        const clinicalCase = currentPageDetail?.data as ClinicalCase;
        
        useEffect(() => {
          if (clinicalCase) {
            handleAudioGeneration(clinicalCase);
          }
        }, [clinicalCase?.id]); // Re-generate audio if case ID changes

        if (clinicalCase) {
          return (
            <PageContainer title={`Caso: ${clinicalCase.caseTitle}`} onBack={() => navigateTo("casos-clinicos")} onPrint={() => window.print()}>
               <div className="space-y-6">
                  <Card>
                    <CardHeader className="flex flex-row justify-between items-center">
                      <CardTitle className="text-xl font-headline text-primary flex items-center gap-2"><History className="h-6 w-6"/> Historia Clínica</CardTitle>
                       <div className="flex items-center gap-2">
                        {isGeneratingAudio && (
                          <div className="flex items-center gap-2 text-muted-foreground text-sm">
                            <Hourglass className="h-4 w-4 animate-spin" />
                            <span>Generando audio...</span>
                          </div>
                        )}
                        {caseAudioUrl && !isGeneratingAudio && (
                          <audio controls src={caseAudioUrl} className="h-8">
                            Tu navegador no soporta el elemento de audio.
                          </audio>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-base leading-relaxed whitespace-pre-line">{clinicalCase.clinicalHistory}</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-xl font-headline text-primary flex items-center gap-2"><TestTube className="h-6 w-6"/> Resultados del Hemograma</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left p-2 font-medium">Parámetro</th>
                              <th className="text-left p-2 font-medium">Valor</th>
                              <th className="text-left p-2 font-medium">Referencia</th>
                              <th className="text-left p-2 font-medium">Estado</th>
                            </tr>
                          </thead>
                          <tbody>
                            {clinicalCase.hemogramResults.map(res => (
                              <tr key={res.parameter} className="border-b last:border-b-0 hover:bg-muted/50">
                                <td className="p-2">{res.parameter}</td>
                                <td className={`p-2 font-medium ${res.status !== 'Normal' ? 'text-destructive' : ''}`}>{res.value}</td>
                                <td className="p-2 text-muted-foreground">{res.ref}</td>
                                <td className={`p-2 font-bold ${res.status === 'Bajo' || res.status === 'Low' ? 'text-red-500' : res.status === 'Alto' || res.status === 'High' ? 'text-yellow-600' : 'text-green-600'}`}>{res.status}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-xl font-headline text-primary flex items-center gap-2"><Lightbulb className="h-6 w-6"/> Interpretación Diagnóstica</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-base leading-relaxed whitespace-pre-line">{clinicalCase.diagnosticInterpretation}</p>
                    </CardContent>
                  </Card>
                  
                   <Card>
                    <CardHeader>
                      <CardTitle className="text-xl font-headline text-primary flex items-center gap-2"><FileQuestion className="h-6 w-6"/> Comprueba tu Conocimiento</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {clinicalCase.questions.map((q, index) => {
                        const feedback = caseQuizState.feedback[q.id];
                        const selectedAnswer = caseQuizState.selectedAnswers[q.id];
                        return (
                          <div key={q.id} className="p-4 border rounded-lg space-y-4">
                            <p className="font-semibold text-base">{index + 1}. {q.question}</p>
                            <RadioGroup
                              value={selectedAnswer || ''}
                              onValueChange={(val) => handleCaseQuizAnswerChange(q.id, val)}
                              disabled={feedback?.checked}
                              className="space-y-2"
                            >
                              {q.options.map(opt => (
                                <Label
                                  key={opt}
                                  htmlFor={`${q.id}-${opt}`}
                                  className={`flex items-center space-x-3 p-3 border rounded-md cursor-pointer transition-colors ${
                                    feedback?.checked && opt === q.correctAnswer ? 'border-green-500 bg-green-500/10' :
                                    feedback?.checked && opt === selectedAnswer && !feedback?.isCorrect ? 'border-red-500 bg-red-500/10' :
                                    'hover:bg-muted/50'
                                  }`}
                                >
                                  <RadioGroupItem value={opt} id={`${q.id}-${opt}`} />
                                  <span>{opt}</span>
                                </Label>
                              ))}
                            </RadioGroup>
                            
                            {!feedback?.checked && (
                              <Button onClick={() => handleCheckCaseQuizAnswer(q)} disabled={!selectedAnswer}>
                                <CheckCircle className="mr-2 h-4 w-4"/> Verificar Respuesta
                              </Button>
                            )}

                            {feedback?.checked && (
                              <Alert variant={feedback.isCorrect ? 'default' : 'destructive'} className={feedback.isCorrect ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}>
                                {feedback.isCorrect ? <CheckCircle className="h-5 w-5 text-green-600"/> : <AlertTriangle className="h-5 w-5 text-red-600"/>}
                                <AlertTitle className="font-bold">{feedback.isCorrect ? "¡Correcto!" : "Incorrecto"}</AlertTitle>
                                <AlertDescription>{q.explanation}</AlertDescription>
                              </Alert>
                            )}
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                </div>
            </PageContainer>
          );
        }
        return <PageContainer title="Error"><p>Caso clínico no encontrado.</p></PageContainer>;
      }
      case "simuladores":
        return (
          <PageContainer title="Simuladores Interactivos">
            <p className="mb-6 text-muted-foreground">
              Pon a prueba tus conocimientos con estos simuladores diseñados para reforzar tu aprendizaje en técnicas y conceptos clave de hematología.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { id: "toma-muestra", title: "Toma de Muestra (Venosa/Capilar)", description: "Procedimiento paso a paso.", page: "simulador-toma-muestra" as PageName, icon: Syringe },
                { id: "microhematocrito", title: "Lectura de Microhematocrito", description: "Interpretación visual.", page: "simulador-microhematocrito" as PageName, icon: TestTube },
                { id: "hemograma", title: "Interpretación de Hemograma", description: "Análisis básico de parámetros.", page: "simulador-hemograma" as PageName, icon: BarChart3 },
                { id: "frotis", title: "Identificación de Células en Frotis", description: "Observa y reconoce células sanguíneas.", page: "simulador-frotis" as PageName, icon: Microscope },
              ].map(sim => {
                const SimIcon = sim.icon;
                return (
                 <Card 
                    key={sim.id} 
                    className="cursor-pointer transition-all duration-200 ease-in-out hover:shadow-xl hover:scale-[1.03] hover:border-primary/30 flex flex-col"
                    onClick={() => navigateTo(sim.page)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && navigateTo(sim.page)}
                  >
                  <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                    <div className="p-3 rounded-full bg-accent/10 text-accent">
                      <SimIcon className="h-8 w-8" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-headline">{sim.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">{sim.description}</p>
                  </CardContent>
                   <CardFooter>
                     <Button variant="default" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-transform hover:scale-105" tabIndex={-1}>
                        <PlaySquare className="mr-2 h-5 w-5" /> Iniciar Simulación 
                      </Button>
                  </CardFooter>
                </Card>
                );
              })}
            </div>
          </PageContainer>
        );
      case "simulador-toma-muestra":
        return (
          <PageContainer title="Simulador: Toma de Muestra Venosa" onBack={() => navigateTo("simuladores")}>
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Syringe className="h-10 w-10 text-primary" />
                  <CardTitle className="text-3xl font-headline">Simulación Guiada de Toma de Muestra</CardTitle>
                </div>
                <CardDescription>Sigue los pasos para realizar una toma de muestra venosa correctamente. Completa cada paso para avanzar.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="my-4">
                  <Progress value={phlebotomyProgress} className="w-full" />
                  <p className="text-sm text-muted-foreground mt-1 text-center">{Math.round(phlebotomyProgress)}% completado</p>
                </div>
                <AIImage 
                  className="rounded-lg shadow-md mx-auto" 
                  alt="Simulación de Toma de Muestra" 
                  dataAiHint="phlebotomy procedure steps" 
                  width={700} 
                  height={250} 
                />
                
                <Accordion type="single" collapsible className="w-full" value={`phleb-item-${currentPhlebotomyStep}`} onValueChange={(value) => setCurrentPhlebotomyStep(phlebotomySteps.findIndex(s => `phleb-item-${phlebotomySteps.findIndex(step => step.id === s.id)}` === value) )}>
                  {phlebotomySteps.map((step, index) => (
                    <AccordionItem value={`phleb-item-${index}`} key={step.id} id={`phleb-item-${index}`}>
                      <AccordionTrigger id={`phleb-item-${index}-trigger`} className={`text-lg font-semibold ${phlebotomyStepsCompleted[index] ? 'text-green-600' : ''}`}>
                        Paso {index + 1}: {step.title} {phlebotomyStepsCompleted[index] && <CheckCircle className="inline h-5 w-5 ml-2 text-green-500" />}
                      </AccordionTrigger>
                      <AccordionContent className="text-base space-y-2">
                        <p>{step.description}</p>
                        <ul className="list-disc pl-5 space-y-1 mt-2">
                          {step.points.map(point => <li key={point}>{point}</li>)}
                        </ul>
                        <Button 
                          onClick={() => handlePhlebotomyStepComplete(index)} 
                          disabled={phlebotomyStepsCompleted[index]}
                          className="mt-4 w-full"
                        >
                          {phlebotomyStepsCompleted[index] ? <>Paso Completado <CheckCircle className="ml-2"/></> : <>Marcar como Hecho y Siguiente <MoveRight className="ml-2 h-4 w-4" /></> }
                        </Button>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                {phlebotomyProgress === 100 && (
                   <Alert variant="default" className="bg-green-500/10 border-green-500/30 text-green-700">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <AlertTitle className="font-semibold text-green-700">¡Excelente!</AlertTitle>
                    <AlertDescription>
                      Has completado todos los pasos de la simulación de toma de muestra. ¡Buen trabajo!
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
              <CardFooter>
                <Button onClick={resetPhlebotomySimulator} variant="secondary">
                  <RotateCcw className="mr-2 h-4 w-4" /> Reiniciar Simulación
                </Button>
              </CardFooter>
            </Card>
          </PageContainer>
        );
      case "simulador-microhematocrito":
        return (
          <PageContainer title="Simulador: Lectura de Microhematocrito" onBack={() => navigateTo("simuladores")}>
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <TestTube className="h-10 w-10 text-primary" />
                  <CardTitle className="text-3xl font-headline">Simulación de Lectura de Microhematocrito</CardTitle>
                </div>
                <CardDescription>Observa la imagen y anota tu lectura del microhematocrito (valor en %).</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <AIImage 
                  className="rounded-lg shadow-md mx-auto border-2 border-primary/50" 
                  alt="Lectura de Microhematocrito" 
                  dataAiHint="microhematocrit reader tube" 
                  width={400} 
                  height={400} 
                />
                
                <p className="text-base leading-relaxed">Utiliza la imagen de referencia (representa un tubo capilar centrifugado con su lector). Alinea el fondo de los glóbulos rojos con el 0% y el tope del plasma con el 100%. Lee el valor donde termina la columna de glóbulos rojos.</p>
                
                <div className="flex flex-col sm:flex-row items-center gap-4 p-4 border rounded-md bg-card">
                  <Label htmlFor="hematocritValue" className="text-lg font-medium whitespace-nowrap">Tu lectura (%):</Label>
                  <Input 
                    id="hematocritValue"
                    type="number" 
                    value={microhematocritReading}
                    onChange={(e) => setMicrohematocritReading(e.target.value)}
                    placeholder="Ej: 45"
                    className="max-w-xs text-lg"
                    aria-label="Valor del microhematocrito"
                  />
                  <Button onClick={checkMicrohematocritReading} className="w-full sm:w-auto">
                    <CheckCircle className="mr-2 h-5 w-5"/> Verificar Lectura
                  </Button>
                </div>

                {microhematocritFeedback && (
                  <Alert 
                    variant={microhematocritFeedback.includes("¡Correcto!") ? "default" : "destructive"} 
                    className={`${microhematocritFeedback.includes("¡Correcto!") ? 'bg-green-500/10 border-green-500/30 text-green-700' : 'bg-red-500/10 border-red-500/30 text-red-700'}`}
                  >
                    {microhematocritFeedback.includes("¡Correcto!") ? <CheckCircle className="h-5 w-5 text-green-600" /> : <AlertTriangle className="h-5 w-5 text-red-600" />}
                    <AlertTitle className="font-semibold">{microhematocritFeedback.includes("¡Correcto!") ? "¡Correcto!" : "Revisar"}</AlertTitle>
                    <AlertDescription>{microhematocritFeedback}</AlertDescription>
                  </Alert>
                )}

                {showMicrohematocritAnswer && (
                  <Alert variant="default" className="bg-accent/10 border-accent/30">
                    <Lightbulb className="h-5 w-5 text-accent" />
                    <AlertTitle className="text-accent font-semibold">Respuesta Correcta</AlertTitle>
                    <AlertDescription className="text-accent/90">
                      El valor correcto del microhematocrito en este ejemplo es: <strong>{correctMicrohematocritValue}%</strong>. Compara con tu lectura.
                    </AlertDescription>
                  </Alert>
                )}

              </CardContent>
              <CardFooter className="flex-col sm:flex-row gap-2 justify-between">
                <Button onClick={resetMicrohematocritSimulator} variant="secondary">
                    <RotateCcw className="mr-2 h-4 w-4" /> Reiniciar
                </Button>
                <Button onClick={() => setShowMicrohematocritAnswer(true)} variant="ghost" className="text-accent hover:text-accent/80">
                    <Lightbulb className="mr-2 h-4 w-4"/> Mostrar Respuesta
                </Button>
              </CardFooter>
            </Card>
          </PageContainer>
        );
      case "simulador-hemograma":
        return (
          <PageContainer title="Simulador: Interpretación Básica de Hemograma" onBack={() => navigateTo("simuladores")}>
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <BarChart3 className="h-10 w-10 text-primary" />
                  <CardTitle className="text-3xl font-headline">Simulación de Interpretación de Hemograma</CardTitle>
                </div>
                <CardDescription>Analiza el siguiente caso clínico y los resultados del hemograma. Luego, selecciona la interpretación más probable.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Card className="bg-card p-4 shadow-inner">
                    <CardTitle className="text-xl mb-2 text-primary font-headline">Caso Clínico</CardTitle>
                    <p className="mb-3 text-base">{sampleHemogramCase.patientInfo}</p>
                    <h4 className="font-semibold text-lg mb-2">Resultados del Hemograma:</h4>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left p-2 font-medium">Parámetro</th>
                                    <th className="text-left p-2 font-medium">Valor</th>
                                    <th className="text-left p-2 font-medium">Referencia</th>
                                    <th className="text-left p-2 font-medium">Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sampleHemogramCase.results.map(res => (
                                <tr key={res.parameter} className="border-b last:border-b-0 hover:bg-muted/50">
                                    <td className="p-2">{res.parameter}</td>
                                    <td className={`p-2 font-medium ${res.status !== 'Normal' ? 'text-destructive' : ''}`}>{res.value}</td>
                                    <td className="p-2 text-muted-foreground">{res.ref}</td>
                                    <td className={`p-2 font-bold ${res.status === 'Bajo' ? 'text-red-500' : res.status === 'Alto' ? 'text-yellow-600' : 'text-green-600'}`}>{res.status}</td>
                                </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
                
                <div className="p-4 border rounded-md bg-card">
                  <h4 className="text-xl font-semibold mb-3 text-secondary-foreground">Selecciona la Interpretación Principal:</h4>
                  <RadioGroup value={selectedInterpretation || ""} onValueChange={setSelectedInterpretation} className="space-y-2">
                    {sampleHemogramCase.interpretations.map(interp => (
                      <div key={interp.id} className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted/50">
                        <RadioGroupItem value={interp.id} id={interp.id} />
                        <Label htmlFor={interp.id} className="text-base cursor-pointer flex-1">{interp.text}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                  <Button onClick={checkHemogramInterpretation} className="mt-4 w-full sm:w-auto">
                    <CheckCircle className="mr-2 h-5 w-5"/> Verificar Interpretación
                  </Button>
                </div>

                {hemogramFeedback && (
                  <Alert 
                    variant={hemogramFeedback.includes("¡Interpretación Correcta!") ? "default" : "destructive"}  
                    className={`${hemogramFeedback.includes("¡Interpretación Correcta!") ? 'bg-green-500/10 border-green-500/30 text-green-700' : 'bg-red-500/10 border-red-500/30 text-red-700'}`}
                  >
                    {hemogramFeedback.includes("¡Interpretación Correcta!") ? <CheckCircle className="h-5 w-5 text-green-600" /> : <AlertTriangle className="h-5 w-5 text-red-600" />}
                    <AlertTitle className="font-semibold">{hemogramFeedback.includes("¡Interpretación Correcta!") ? "¡Correcto!" : "Revisar"}</AlertTitle>
                    <AlertDescription className="whitespace-pre-line">{hemogramFeedback}</AlertDescription>
                  </Alert>
                )}

                {showHemogramAnswer && !hemogramFeedback?.includes("¡Interpretación Correcta!") && (
                  <Alert variant="default" className="bg-accent/10 border-accent/30">
                    <Lightbulb className="h-5 w-5 text-accent" />
                    <AlertTitle className="text-accent font-semibold">Explicación del Caso</AlertTitle>
                    <AlertDescription className="text-accent/90 whitespace-pre-line">
                      La interpretación correcta es: <strong>{sampleHemogramCase.interpretations.find(i => i.id === sampleHemogramCase.correctInterpretationId)?.text}</strong>
                      <br /><br />
                      {sampleHemogramCase.explanation}
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
              <CardFooter className="flex-col sm:flex-row gap-2 justify-between">
                <Button onClick={resetHemogramSimulator} variant="secondary">
                  <RotateCcw className="mr-2 h-4 w-4" /> Reiniciar
                </Button>
                 <Button 
                    onClick={() => setShowHemogramAnswer(true)} 
                    variant="ghost" 
                    className="text-accent hover:text-accent/80"
                    disabled={hemogramFeedback?.includes("¡Interpretación Correcta!")}
                  >
                    <Lightbulb className="mr-2 h-4 w-4"/> Mostrar Explicación
                </Button>
              </CardFooter>
            </Card>
          </PageContainer>
        );
      case "simulador-frotis": {
        const currentCell = shuffledFrotisCells[currentFrotisCellIndex];
        if (!currentCell) {
          return <PageContainer title="Cargando Simulador..."><p>Preparando las células...</p></PageContainer>
        }
        return (
          <PageContainer title="Simulador: Identificación de Células en Frotis Sanguíneo" onBack={() => navigateTo("simuladores")}>
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Microscope className="h-10 w-10 text-primary" />
                  <CardTitle className="text-3xl font-headline">Identificación de Células Sanguíneas</CardTitle>
                </div>
                 <CardDescription>
                  Observa la célula en la imagen (o la descripción) y selecciona el tipo correcto. Puedes usar el {' '}
                  <Button 
                    variant="link" 
                    asChild 
                    className="p-0 h-auto text-base text-primary hover:text-primary/80 inline-flex items-center"
                  >
                    <a href="https://histologyguide.com/slideview/MH-033-blood-smear/07-slide-1.html" target="_blank" rel="noopener noreferrer">
                      Atlas de Histología (MH 033 Blood Smear) <ExternalLink className="h-4 w-4 ml-1" />
                    </a>
                  </Button>
                  {' '}como referencia.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 <Card className="bg-card p-4 shadow-inner">
                    <CardTitle className="text-xl mb-3 font-headline text-center">Célula {currentFrotisCellIndex + 1} de {shuffledFrotisCells.length}</CardTitle>
                    <div className="flex flex-col items-center">
                        <AIImage 
                            className="rounded-lg shadow-md border-2 border-primary/30 object-cover w-[300px] h-[300px]" 
                            alt={`Imagen de ${currentCell.name}`} 
                            dataAiHint={currentCell.dataAiHint}
                            width={300} 
                            height={300} 
                        />
                        <p className="text-center mt-4 text-base leading-relaxed">{currentCell.question}</p>
                    </div>
                 </Card>

                <div className="p-4 border rounded-md bg-card">
                  <h4 className="text-lg font-semibold mb-3">Selecciona el tipo de célula:</h4>
                  <RadioGroup 
                    value={selectedFrotisOption || ""} 
                    onValueChange={handleFrotisOptionChange} 
                    className="space-y-2"
                    aria-label="Opciones de identificación de célula"
                  >
                    {currentCell.options.map(option => (
                      <div key={option} className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted/50">
                        <RadioGroupItem value={option} id={`frotis-opt-${option}`} />
                        <Label htmlFor={`frotis-opt-${option}`} className="text-base cursor-pointer flex-1">{option}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                  <Button onClick={handleCheckFrotisAnswer} className="mt-4 w-full sm:w-auto" disabled={!selectedFrotisOption || showFrotisCellExplanation}>
                    <CheckCircle className="mr-2 h-5 w-5"/> Verificar Respuesta
                  </Button>
                </div>

                {showFrotisCellExplanation && frotisSubmissionFeedback && (
                  <Alert 
                    variant={isFrotisCorrect ? "default" : "destructive"}  
                    className={`${isFrotisCorrect ? 'bg-green-500/10 border-green-500/30 text-green-700' : 'bg-red-500/10 border-red-500/30 text-red-700'}`}
                  >
                    {isFrotisCorrect ? <CheckCircle className="h-5 w-5 text-green-600" /> : <AlertTriangle className="h-5 w-5 text-red-600" />}
                    <AlertTitle className="font-semibold">{isFrotisCorrect ? "¡Correcto!" : "Incorrecto"}</AlertTitle>
                    <AlertDescription className="whitespace-pre-line">{frotisSubmissionFeedback}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
              <CardFooter className="flex-col sm:flex-row gap-2 justify-between">
                 <div>
                    <Button onClick={() => handleShuffleFrotisCells()} variant="secondary">
                      <Shuffle className="mr-2 h-4 w-4" /> Barajar y Reiniciar
                    </Button>
                 </div>
                 <Button 
                    onClick={handleNextFrotisCell} 
                    variant="default"
                    disabled={!showFrotisCellExplanation && currentFrotisCellIndex < shuffledFrotisCells.length}
                  >
                    {currentFrotisCellIndex === shuffledFrotisCells.length - 1 ? "Finalizar" : "Siguiente Célula"} <ChevronRight className="ml-2 h-4 w-4"/>
                </Button>
              </CardFooter>
            </Card>
          </PageContainer>
        );
      }
      case "calculos":
        return (
          <PageContainer title="Herramientas de Cálculo Hematológico">
             <p className="mb-6 text-muted-foreground">
              Selecciona una herramienta para realizar cálculos hematológicos comunes de forma interactiva.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { id: "diferencial", title: "Contador Diferencial", description: "Piano de conteo para fórmula leucocitaria.", page: "calculo-diferencial" as PageName, icon: Users },
                { id: "indices", title: "Índices Eritrocitarios", description: "Calcula VCM, HCM y CHCM.", page: "calculo-indices" as PageName, icon: Calculator },
              ].map(tool => {
                const ToolIcon = tool.icon;
                return (
                 <Card 
                    key={tool.id} 
                    className="cursor-pointer transition-all duration-200 ease-in-out hover:shadow-xl hover:scale-[1.03] hover:border-primary/30 flex flex-col"
                    onClick={() => navigateTo(tool.page)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && navigateTo(tool.page)}
                  >
                  <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                    <div className="p-3 rounded-full bg-accent/10 text-accent">
                      <ToolIcon className="h-8 w-8" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-headline">{tool.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">{tool.description}</p>
                  </CardContent>
                   <CardFooter>
                     <Button variant="default" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-transform hover:scale-105" tabIndex={-1}>
                        <PlaySquare className="mr-2 h-5 w-5" /> Abrir Herramienta
                      </Button>
                  </CardFooter>
                </Card>
                );
              })}
            </div>
             <Alert className="mt-8">
               <Info className="h-4 w-4" />
               <AlertTitle className="font-headline">Más Calculadoras Próximamente</AlertTitle>
               <AlertDescription>
                 Estamos trabajando para añadir más herramientas interactivas, como la calculadora del Índice de Producción Reticulocitaria (IPR) y otras relevantes.
               </AlertDescription>
             </Alert>
          </PageContainer>
        );
      case "calculo-diferencial":
        return (
          <PageContainer title="Contador Diferencial" onBack={() => navigateTo("calculos")}>
            <DifferentialCounter />
          </PageContainer>
        );
      case "calculo-indices":
        return (
          <PageContainer title="Calculadora de Índices Eritrocitarios" onBack={() => navigateTo("calculos")}>
            <ErythrocyteIndicesCalculator />
          </PageContainer>
        );
      case "banco-imagenes":
        return (
          <PageContainer title="Banco de Imágenes IA">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-primary flex items-center">
                  <ImageIcon className="text-4xl mr-3" /> Generador de Imágenes Hematológicas
                </CardTitle>
                <CardDescription>
                  Escribe un concepto hematológico y la IA generará una imagen fotorrealista.
                  Prueba con "esquistocitos", "neutrófilo hipersegmentado" o "médula ósea con fibrosis".
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex w-full items-center space-x-2">
                  <Input
                    id="image-prompt"
                    type="text"
                    value={imageBankPrompt}
                    onChange={(e) => setImageBankPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleImageGeneration()}
                    placeholder="Describe la imagen a generar..."
                    className="text-base"
                    disabled={isGeneratingImage}
                  />
                  <Button onClick={handleImageGeneration} disabled={isGeneratingImage || !imageBankPrompt.trim()}>
                    {isGeneratingImage ? <Sparkles className="mr-2 h-4 w-4 animate-spin" /> : <WandSparkles className="mr-2 h-4 w-4" />}
                    Generar
                  </Button>
                </div>
                
                <div className="w-full aspect-video bg-muted/50 rounded-lg flex items-center justify-center border-2 border-dashed">
                  {isGeneratingImage && (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                       <Skeleton className="h-[250px] w-[450px] rounded-lg" />
                       <p>Generando imagen, esto puede tardar un momento...</p>
                    </div>
                  )}
                  {!isGeneratingImage && generatedImageUrl && (
                    <img src={generatedImageUrl} alt={imageBankPrompt} className="max-h-full max-w-full object-contain rounded-md" />
                  )}
                   {!isGeneratingImage && !generatedImageUrl && (
                    <div className="text-center text-muted-foreground">
                      <ImageIcon className="mx-auto h-12 w-12 mb-2" />
                      <p>La imagen generada aparecerá aquí.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </PageContainer>
        );
      case "ajustes":
        return (
          <PageContainer title="Ajustes">
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Apariencia</CardTitle>
                  <CardDescription>Personaliza la apariencia de la aplicación.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <Label htmlFor="theme-toggle-settings" className="text-base">
                      Modo Claro / Oscuro
                    </Label>
                    <ThemeToggleButton />
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <Label htmlFor="font-size-settings" className="text-base">
                      Tamaño de Fuente
                    </Label>
                    <div className="flex gap-2">
                      <Button variant={fontSize === 'sm' ? 'default' : 'outline'} size="sm" onClick={() => setFontSize('sm')}>Pequeña</Button>
                      <Button variant={fontSize === 'base' ? 'default' : 'outline'} size="sm" onClick={() => setFontSize('base')}>Mediana</Button>
                      <Button variant={fontSize === 'lg' ? 'default' : 'outline'} size="sm" onClick={() => setFontSize('lg')}>Grande</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Cuenta</CardTitle>
                  <CardDescription>Administra tu cuenta y sesión.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!isFirebaseInitialized && (
                     <Alert variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>Error de Configuración de Firebase</AlertTitle>
                      <AlertDescription>
                        La autenticación no está disponible porque Firebase no se ha configurado correctamente.
                        Por favor, revisa las credenciales en <code>src/lib/firebase.ts</code> o las variables de entorno.
                      </AlertDescription>
                    </Alert>
                  )}
                  {isFirebaseInitialized && authLoading && <p>Cargando estado de autenticación...</p>}
                  {isFirebaseInitialized && !authLoading && user && (
                    <div className="flex flex-col items-start space-y-4">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={user.photoURL || undefined} alt={user.displayName || user.email || "Usuario"} />
                          <AvatarFallback>
                            {user.displayName ? user.displayName.charAt(0).toUpperCase() : (user.email ? user.email.charAt(0).toUpperCase() : <User />)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{user.displayName || "Usuario Anónimo"}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <Button onClick={handleSignOut} variant="outline">
                        <LogOut className="mr-2 h-4 w-4" /> Cerrar Sesión
                      </Button>
                    </div>
                  )}
                  {isFirebaseInitialized && !authLoading && !user && (
                    <Button onClick={handleSignInWithGoogle} variant="default" className="w-full sm:w-auto">
                      <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
                      Iniciar Sesión con Google
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
          </PageContainer>
        );
      default:
        return (
          <PageContainer title="Página no encontrada">
             <Card className="text-center p-8">
                <CardHeader>
                    <CardTitle className="text-4xl font-bold text-destructive">Error 404</CardTitle>
                    <CardDescription className="text-lg">La página que buscas no existe o ha sido movida.</CardDescription>
                </CardHeader>
                <CardContent>
                    <HelpCircle className="mx-auto h-24 w-24 text-muted-foreground/50 mb-4" />
                    <p className="mb-6">Te sugerimos volver al inicio para encontrar lo que necesitas.</p>
                    <Button onClick={() => navigateTo('inicio')}>
                        <Home className="mr-2 h-5 w-5" /> Volver a Inicio
                    </Button>
                </CardContent>
             </Card>
          </PageContainer>
        );
    }
  };

  useEffect(() => {
    // Splash screen logic
    const splashTimer = setTimeout(() => {
      setShowAppContent(true);
    }, 2500); // Show splash for 2.5 seconds

    return () => clearTimeout(splashTimer);
  }, []);


  useEffect(() => {
    // Reset simulators on page navigation
    const pageId = currentPage;
    const simulatorsToReset: PageName[] = [
      'simulador-toma-muestra', 
      'simulador-microhematocrito',
      'simulador-hemograma', 
      'simulador-frotis'
    ];
    if (simulatorsToReset.includes(pageId)) {
        if(pageId === 'simulador-toma-muestra') resetPhlebotomySimulator();
        if(pageId === 'simulador-microhematocrito') resetMicrohematocritSimulator();
        if(pageId === 'simulador-hemograma') resetHemogramSimulator();
        if(pageId === 'simulador-frotis') resetFrotisSimulator(true); // Don't show toast on initial load
    }
    // Reset flashcards and quiz
    if (pageId === "flashcards") {
      handleShuffleFlashcards();
      handleRestartQuiz();
    }
    if (pageId === "detalle-caso") {
      resetCaseQuiz();
    }
  }, [currentPage, handleShuffleFlashcards, resetPhlebotomySimulator, resetMicrohematocritSimulator, resetHemogramSimulator, resetFrotisSimulator, handleRestartQuiz]); 

  if (!showAppContent) {
    return <SplashScreen />;
  }

  return (
    <SidebarProvider defaultOpen>
       <HotToaster position="top-center" reverseOrder={false} />
      <div className="flex min-h-screen bg-background">
        <Sidebar collapsible="icon" className="shadow-lg no-print">
          <SidebarHeader>
            <AppLogo />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
                <SidebarGroupLabel>Búsqueda IA</SidebarGroupLabel>
                <div className="relative">
                 <SidebarInput 
                    placeholder="Pregúntale a HematoBot..."
                    value={aiSearchQuery}
                    onChange={(e) => setAiSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
                  />
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                    onClick={handleAiSearch}
                    disabled={isAiSearching}
                  >
                   {isAiSearching ? <Sparkles className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                  </Button>
                </div>
                 {aiSearchResult && !isAiSearching && (
                  <Card className="mt-2 text-sm max-h-48 overflow-y-auto">
                    <CardContent className="p-2">
                       <ReactMarkdown
                          className="prose prose-sm dark:prose-invert"
                          components={{
                            p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                            strong: ({node, ...props}) => <strong className="font-bold" {...props} />,
                            ul: ({node, ...props}) => <ul className="list-disc list-inside text-xs" {...props} />,
                            ol: ({node, ...props}) => <ol className="list-decimal list-inside text-xs" {...props} />,
                          }}
                        >{aiSearchResult}</ReactMarkdown>
                    </CardContent>
                  </Card>
                )}
            </SidebarGroup>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => navigateTo(item.id as PageName)}
                    isActive={currentPage === item.id || (currentPage === "detalle-tema" && item.id === "contenido-temas") || (currentPage.startsWith("simulador") && item.id === "simuladores") || (currentPage.startsWith("calculo") && item.id === "calculos") || (currentPage.startsWith("generador") && item.id === "casos-clinicos") || (currentPage === "detalle-caso" && item.id === "casos-clinicos")}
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
                 {isFirebaseInitialized && !authLoading && !user && (
                    <SidebarMenuItem>
                        <SidebarMenuButton onClick={handleSignInWithGoogle} tooltip="Iniciar Sesión">
                            <LogIn className="h-5 w-5" />
                            <span>Iniciar Sesión</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                )}
                {isFirebaseInitialized && !authLoading && user && (
                     <SidebarMenuItem>
                        <SidebarMenuButton onClick={handleSignOut} tooltip="Cerrar Sesión">
                            <LogOut className="h-5 w-5" />
                            <span>Cerrar Sesión</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                )}
            </SidebarMenu>
            <div className="flex items-center justify-between px-2 py-1 mt-auto">
              <ThemeToggleButton />
              <p className="text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">v1.2.0</p>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex-1 sidebar-inset">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 md:hidden no-print sidebar-header-mobile">
            <SidebarTrigger className="sm:hidden" />
            <div className="flex items-center gap-2">
               <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6 text-primary"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-12.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-5z"
                      transform="scale(1.2) translate(-2, -2)" />
                <path d="M12,4c-3.14,1.84-5,5.2-5,9.19C7,17.18,9.82,20,12,20s5-2.82,5-6.81C17,9.2,15.14,5.84,12,4z" opacity="0.6"/>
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
