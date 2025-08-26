import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, BarChart3, Shield, Clock, Users, Target, Microscope, Calculator } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "IA Predictiva Avanzada",
      description: "Algoritmos de machine learning entrenados con datasets clínicos validados para predicción de duración y riesgos.",
      color: "text-primary"
    },
    {
      icon: BarChart3,
      title: "Análisis Biomecánico",
      description: "Simulación FEA simplificada de movimientos dentales y distribución de fuerzas en ortodoncia fija/removible.",
      color: "text-clinical"
    },
    {
      icon: Shield,
      title: "Cumplimiento HIPAA",
      description: "Arquitectura segura con cifrado end-to-end, trazabilidad de accesos y cumplimiento normativo completo.",
      color: "text-warning"
    },
    {
      icon: Clock,
      title: "Reducción de Tiempo",
      description: "Disminución documentada del 25% en tiempo de planificación manual y análisis cefalométrico.",
      color: "text-secondary"
    }
  ];

  const clinicalBenefits = [
    "Predicción de duración de tratamiento con intervalo de confianza ≥73%",
    "Análisis de riesgo de recidiva personalizado por paciente",
    "Detección temprana de complicaciones (reabsorción radicular, sobrecarga)",
    "Reportes automáticos para decisión clínica y consentimiento informado",
    "Integración con workflows ortodóncicos existentes",
    "Validación científica con literatura peer-reviewed"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-subtle to-clinical-subtle">
      {/* Header */}
      <header className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-primary to-clinical rounded-xl flex items-center justify-center shadow-medical">
            <span className="text-primary-foreground font-bold">OA</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">Ortho-Predict AI</h1>
        </div>
        <Button 
          onClick={() => navigate("/dashboard")}
          className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-medical"
        >
          Acceder al Sistema
        </Button>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge className="mb-6 bg-clinical text-clinical-foreground">
            Plataforma de Análisis Predictivo Ortodóncico
          </Badge>
          
          <h2 className="text-5xl font-bold text-foreground mb-6 leading-tight">
            Inteligencia Artificial para
            <span className="bg-gradient-to-r from-primary to-clinical bg-clip-text text-transparent"> Ortodoncia Predictiva</span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Sistema web profesional que centraliza análisis predictivo de duración, riesgo de recidiva 
            y complicaciones en ortodoncia fija/removible con validación científico-técnica completa.
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              onClick={() => navigate("/patient/new")}
              className="bg-gradient-to-r from-primary to-clinical text-primary-foreground shadow-medical hover:shadow-clinical"
            >
              <Users className="mr-2 h-5 w-5" />
              Nuevo Análisis Clínico
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate("/dashboard")}
              className="border-primary text-primary hover:bg-primary-subtle"
            >
              <Target className="mr-2 h-5 w-5" />
              Ver Dashboard
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-foreground mb-4">
            Funcionalidades Clínicas Avanzadas
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Herramientas diseñadas específicamente para ortodoncistas con enfoque en evidencia científica y eficiencia clínica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="shadow-medical hover:shadow-clinical transition-all duration-300 border-border">
              <CardHeader className="text-center pb-4">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent mb-4 ${feature.color}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg font-semibold text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Clinical Benefits */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-6">
              Beneficios Clínicos Validados
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Respaldado por evidencia científica y diseñado para integrarse seamlessly en el workflow ortodóncico diario.
            </p>
            
            <div className="space-y-4">
              {clinicalBenefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-clinical rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-foreground">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 text-center shadow-medical">
              <div className="text-3xl font-bold text-clinical mb-2">≥73%</div>
              <p className="text-sm text-muted-foreground">Precisión Predictiva Validada</p>
            </Card>
            <Card className="p-6 text-center shadow-medical">
              <div className="text-3xl font-bold text-primary mb-2">25%</div>
              <p className="text-sm text-muted-foreground">Reducción Tiempo Planificación</p>
            </Card>
            <Card className="p-6 text-center shadow-medical">
              <div className="text-3xl font-bold text-warning mb-2">100%</div>
              <p className="text-sm text-muted-foreground">Cumplimiento HIPAA</p>
            </Card>
            <Card className="p-6 text-center shadow-medical">
              <div className="text-3xl font-bold text-secondary mb-2">5+</div>
              <p className="text-sm text-muted-foreground">Clínicas en Validación</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-16">
        <Card className="p-12 text-center shadow-elevation bg-gradient-to-r from-card to-accent">
          <h3 className="text-3xl font-bold text-foreground mb-4">
            Comience su Análisis Predictivo Hoy
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Únase a ortodoncistas pioneros que están revolucionando la planificación de tratamientos 
            con inteligencia artificial médica validada.
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => navigate("/patient/new")}
              className="bg-gradient-to-r from-primary to-clinical text-primary-foreground shadow-medical"
            >
              <Microscope className="mr-2 h-5 w-5" />
              Iniciar Análisis Clínico
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate("/analysis")}
              className="border-clinical text-clinical hover:bg-clinical-subtle"
            >
              <Calculator className="mr-2 h-5 w-5" />
              Ver Herramientas
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-8 border-t border-border">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-clinical rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">OA</span>
            </div>
            <div>
              <p className="font-semibold text-foreground">Ortho-Predict AI</p>
              <p className="text-xs text-muted-foreground">Plataforma de Análisis Predictivo Ortodóncico</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 - Sistema Profesional para Ortodoncistas
          </p>
        </div>
      </footer>
    </div>
  );
};