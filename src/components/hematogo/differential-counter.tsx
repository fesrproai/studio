
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Undo, RotateCcw, CheckCircle, Target, Users } from 'lucide-react';

interface CellCounts {
  [key: string]: number;
}

interface DifferentialCounterProps {
  targetCount?: number;
}

const cellTypesConfig = [
  { id: 'neutrofilos', name: 'Neutrófilos', key: 'N' },
  { id: 'linfocitos', name: 'Linfocitos', key: 'L' },
  { id: 'monocitos', name: 'Monocitos', key: 'M' },
  { id: 'eosinofilos', name: 'Eosinófilos', key: 'E' },
  { id: 'basofilos', name: 'Basófilos', key: 'B' },
  { id: 'otros', name: 'Otros', key: 'O' },
];

// Path to your sound file in the `public` directory
const CLICK_SOUND_PATH = '/sounds/counter_click.mp3'; // IMPORTANT: Replace with your actual sound file path

export function DifferentialCounter({ targetCount = 100 }: DifferentialCounterProps) {
  const initialCounts = cellTypesConfig.reduce((acc, cell) => {
    acc[cell.id] = 0;
    return acc;
  }, {} as CellCounts);

  const [counts, setCounts] = useState<CellCounts>(initialCounts);
  const [totalCount, setTotalCount] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Preload audio on component mount (client-side only)
    if (typeof window !== 'undefined') {
      const audioInstance = new Audio(CLICK_SOUND_PATH);
      audioInstance.preload = 'auto';
      setAudio(audioInstance);
    }
  }, []);

  const playSound = () => {
    if (audio) {
      audio.currentTime = 0; // Rewind to the start
      audio.play().catch(error => console.error("Error playing sound:", error));
    }
  };

  useEffect(() => {
    if (totalCount >= targetCount) {
      setIsComplete(true);
    } else {
      setIsComplete(false);
    }
  }, [totalCount, targetCount]);

  const handleCellCount = (cellId: string) => {
    if (isComplete) return;

    playSound();
    setCounts(prevCounts => ({
      ...prevCounts,
      [cellId]: prevCounts[cellId] + 1,
    }));
    setTotalCount(prevTotal => prevTotal + 1);
    setHistory(prevHistory => [...prevHistory, cellId]);
  };

  const handleUndo = () => {
    if (history.length === 0) return;

    playSound();
    const lastCellId = history[history.length - 1];
    setCounts(prevCounts => ({
      ...prevCounts,
      [lastCellId]: prevCounts[lastCellId] - 1,
    }));
    setTotalCount(prevTotal => prevTotal - 1);
    setHistory(prevHistory => prevHistory.slice(0, -1));
    setIsComplete(false); 
  };

  const handleReset = () => {
    playSound();
    setCounts(initialCounts);
    setTotalCount(0);
    setHistory([]);
    setIsComplete(false);
  };

  const progressPercentage = Math.min((totalCount / targetCount) * 100, 100);

  return (
    <Card className="shadow-lg w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-primary flex items-center">
          <Users className="mr-2 h-7 w-7" /> Piano de Conteo Diferencial
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center mb-4">
          <p className="text-lg font-medium">
            Total Contado: <span className="text-primary font-bold">{totalCount}</span> / {targetCount}
          </p>
          <Progress value={progressPercentage} className="w-full h-3 mt-2" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {cellTypesConfig.map(cell => (
            <Button
              key={cell.id}
              onClick={() => handleCellCount(cell.id)}
              disabled={isComplete && counts[cell.id] === 0 && totalCount >= targetCount}
              variant="outline"
              className="flex flex-col h-auto py-3 px-2 text-center text-sm hover:bg-primary/10 transition-colors duration-150 group"
            >
              <span className="font-semibold text-base group-hover:text-primary">{cell.name} ({cell.key})</span>
              <span className="text-xl font-bold text-primary mt-1 group-hover:scale-110 transition-transform">
                {counts[cell.id]}
              </span>
              <span className="text-xs text-muted-foreground">
                {totalCount > 0 ? ((counts[cell.id] / totalCount) * 100).toFixed(1) : '0.0'}%
              </span>
            </Button>
          ))}
        </div>

        {isComplete && (
          <Alert variant="default" className="bg-green-500/10 border-green-500/30 text-green-700">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <AlertTitle className="font-semibold text-green-700">¡Conteo Completado!</AlertTitle>
            <AlertDescription>
              Has alcanzado el objetivo de {targetCount} células. Puedes revisar los porcentajes o reiniciar.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-center gap-3 border-t pt-4">
        <Button onClick={handleUndo} variant="secondary" disabled={history.length === 0} className="w-full sm:w-auto">
          <Undo className="mr-2 h-4 w-4" /> Deshacer Último
        </Button>
        <Button onClick={handleReset} variant="destructive" className="w-full sm:w-auto">
          <RotateCcw className="mr-2 h-4 w-4" /> Reiniciar Conteo
        </Button>
      </CardFooter>
    </Card>
  );
}
