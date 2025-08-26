import { useMemo } from 'react';
import { calculatePredictions, calculateSensitivityAnalysis, PatientData } from '@/services/predictionService';

export const usePredictions = (formData: PatientData) => {
  const predictions = useMemo(() => {
    return calculatePredictions(formData);
  }, [formData]);

  const sensitivityAnalysis = useMemo(() => {
    return calculateSensitivityAnalysis(formData);
  }, [formData]);

  return {
    predictions,
    sensitivityAnalysis
  };
};