
"use client";

import { Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useState } from 'react';

const hematologyTips: string[] = [
  "Recuerda siempre mezclar suavemente los tubos con anticoagulante EDTA, invirtiéndolos 8-10 veces, no agitándolos.",
  "Un frotis sanguíneo de calidad, con una buena cabeza, cuerpo y cola, es clave para una correcta evaluación morfológica.",
  "El EDTA es el anticoagulante de elección para hemogramas porque preserva mejor la morfología celular.",
  "En un paciente con anemia, el recuento de reticulocitos ayuda a determinar si la médula ósea está respondiendo adecuadamente.",
  "La presencia de esquistocitos en un frotis puede indicar una anemia hemolítica microangiopática.",
  "Los neutrófilos son la primera línea de defensa contra las infecciones bacterianas.",
  "Una desviación a la izquierda en el recuento diferencial sugiere una infección bacteriana aguda o inflamación intensa.",
  "El Volumen Corpuscular Medio (VCM) es crucial para clasificar las anemias en microcíticas, normocíticas o macrocíticas.",
  "La Velocidad de Sedimentación Globular (VSG) es una prueba inespecífica, pero puede ser útil para monitorizar la actividad inflamatoria.",
  "Las plaquetas son esenciales para la hemostasia primaria, formando el tapón plaquetario inicial."
];

export function TipOfTheDay() {
  const [tip, setTip] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // This ensures Math.random runs only on the client after hydration
    // to prevent hydration mismatch errors.
    const randomIndex = Math.floor(Math.random() * hematologyTips.length);
    setTip(hematologyTips[randomIndex]);

    // Start animation after a short delay to ensure it's visible on first render
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []); // Empty dependency array ensures this runs once on mount (client-side)

  if (!tip) {
    // Return a skeleton or null while waiting for the client-side effect to run.
    // This prevents rendering anything on the server for this component.
    return null; 
  }

  return (
    <Card 
      className={`mt-6 bg-accent/10 border-accent/30 shadow-md transition-opacity duration-700 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <CardHeader className="pb-3 pt-4">
        <CardTitle className="text-lg font-headline text-accent flex items-center">
          <Lightbulb className="mr-2 h-5 w-5" />
          Tip Hematológico del Día
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-4">
        <p className="text-sm text-accent/90">{tip}</p>
      </CardContent>
    </Card>
  );
}
