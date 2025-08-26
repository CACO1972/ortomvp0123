import jsPDF from "jspdf";
import { PatientData, PredictionResult, SensitivityFactor } from '@/services/predictionService';

export const generatePatientPDF = async (
  formData: PatientData, 
  predictions: PredictionResult, 
  sensitivityAnalysis: SensitivityFactor[]
) => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 20;

  // Header with professional branding
  pdf.setFontSize(24);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(59, 130, 246);
  pdf.text("OrthoPredict AI", pageWidth / 2, 25, { align: "center" });
  
  pdf.setFontSize(12);
  pdf.setTextColor(100, 100, 100);
  pdf.text("Sistema de Predicción Ortodóncica Avanzado", pageWidth / 2, 35, { align: "center" });
  
  // Separator line
  pdf.setLineWidth(0.5);
  pdf.setDrawColor(59, 130, 246);
  pdf.line(margin, 45, pageWidth - margin, 45);

  // Patient information table
  pdf.setFontSize(16);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(0, 0, 0);
  pdf.text("INFORMACIÓN DEL PACIENTE", margin, 60);
  
  pdf.setFontSize(11);
  pdf.setFont("helvetica", "normal");
  const patientInfo = [
    [`Nombre:`, `${formData.firstName} ${formData.lastName}`],
    [`Edad:`, `${formData.age} años`],
    [`Diagnóstico:`, `${formData.malocclusionType}`],
    [`Fecha de análisis:`, `${new Date().toLocaleDateString()}`]
  ];

  let yPos = 70;
  patientInfo.forEach(([label, value]) => {
    pdf.setFont("helvetica", "bold");
    pdf.text(label, margin, yPos);
    pdf.setFont("helvetica", "normal");
    pdf.text(value, margin + 40, yPos);
    yPos += 8;
  });

  // Predictions section with background
  yPos += 15;
  pdf.setFillColor(245, 247, 250);
  pdf.rect(margin - 5, yPos - 5, pageWidth - 2 * margin + 10, 45, 'F');
  
  pdf.setFontSize(16);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(59, 130, 246);
  pdf.text("PREDICCIONES DEL TRATAMIENTO", margin, yPos + 10);

  // Key metrics in visual format
  const metrics = [
    { label: "Duración:", value: `${predictions.duracionEstimada} meses`, color: [59, 130, 246] },
    { label: "Probabilidad de éxito:", value: `${predictions.probabilidadExito}%`, color: [34, 197, 94] },
    { label: "Riesgo de recidiva:", value: predictions.riesgoRecidiva.toUpperCase(), color: predictions.riesgoRecidiva === 'alto' ? [239, 68, 68] : predictions.riesgoRecidiva === 'moderado' ? [245, 158, 11] : [34, 197, 94] },
    { label: "Complejidad:", value: predictions.complejidad.toUpperCase(), color: [107, 114, 128] }
  ];

  yPos += 25;
  metrics.forEach((metric, index) => {
    const xOffset = (index % 2) * (pageWidth / 2);
    const yOffset = Math.floor(index / 2) * 12;
    
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(10);
    pdf.text(metric.label, margin + xOffset, yPos + yOffset);
    
    pdf.setTextColor(metric.color[0], metric.color[1], metric.color[2]);
    pdf.setFontSize(12);
    pdf.text(metric.value, margin + xOffset + 50, yPos + yOffset);
  });

  // Factors affecting treatment
  let yPosition = 165;
  pdf.setFont("helvetica", "bold");
  pdf.text("Factores que Pueden Afectar su Tratamiento:", margin, yPosition);
  yPosition += 15;

  sensitivityAnalysis.forEach((factor) => {
    if (yPosition > 250) {
      pdf.addPage();
      yPosition = 30;
    }

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.text(`• ${factor.nombre}`, margin + 5, yPosition);
    yPosition += 10;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    const explanation = pdf.splitTextToSize(factor.explicacionSimple, pageWidth - 2 * margin - 10);
    pdf.text(explanation, margin + 10, yPosition);
    yPosition += explanation.length * 5 + 5;

    if (factor.impactoCalculado.duracion > 0) {
      pdf.setFont("helvetica", "italic");
      pdf.text(`Impacto: +${factor.impactoCalculado.duracion} meses de tratamiento`, margin + 10, yPosition);
      yPosition += 10;
    }

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.text("Recomendación:", margin + 10, yPosition);
    pdf.setFont("helvetica", "normal");
    const treatment = pdf.splitTextToSize(factor.tratamiento, pageWidth - 2 * margin - 20);
    pdf.text(treatment, margin + 15, yPosition + 5);
    yPosition += treatment.length * 4 + 15;
  });

  // Footer
  if (yPosition > 220) {
    pdf.addPage();
    yPosition = 30;
  }
  yPosition = Math.max(yPosition + 20, 250);
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(10);
  pdf.text("Desarrollado en colaboración con especialistas ortodóncicos", pageWidth / 2, yPosition, { align: "center" });
  
  // Save PDF
  pdf.save(`Plan_Tratamiento_${formData.firstName}_${formData.lastName}.pdf`);
  
  return true;
};