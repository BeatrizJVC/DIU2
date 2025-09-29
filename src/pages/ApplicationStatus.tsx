import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, User, Mail, Phone, GraduationCap } from 'lucide-react';
import { mockAssistants } from '@/data/mockData';
import { Assistant } from '@/types/assistant';

const ApplicationStatus = () => {
  const [selectedAssistant, setSelectedAssistant] = useState<Assistant | null>(null);

  const getStatusColor = (status: Assistant['status']) => {
    switch (status) {
      case 'Confirmado': return 'bg-green-500';
      case 'En espera de confirmación': return 'bg-yellow-500';
      case 'Rechazado': return 'bg-red-500';
      default: return 'bg-blue-500';
    }
  };

  const getStudentStatusColor = (status: string) => {
    return status === 'Regular' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  if (selectedAssistant) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 p-6">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => setSelectedAssistant(null)}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a Estado de Postulaciones
          </Button>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{selectedAssistant.name}</h2>
                  <p className="text-muted-foreground">{selectedAssistant.studentId}</p>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedAssistant.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedAssistant.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedAssistant.major}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="font-medium">Estado:</span>
                    <Badge className={getStatusColor(selectedAssistant.status)}>
                      {selectedAssistant.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Calidad de Estudiante:</span>
                    <Badge className={getStudentStatusColor(selectedAssistant.studentStatus)}>
                      {selectedAssistant.studentStatus}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Créditos Académicos:</span>
                    <span>{selectedAssistant.academicCredits}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Promedio:</span>
                    <span>{selectedAssistant.gpa}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Comentario de Postulación</h3>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm leading-relaxed">{selectedAssistant.applicationComment}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Experiencia como Ayudante</h3>
                {selectedAssistant.experience.length > 0 ? (
                  <div className="space-y-3">
                    {selectedAssistant.experience.map((exp, index) => (
                      <div key={index} className="bg-muted/50 p-4 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium">{exp.subject}</h4>
                          <Badge variant="outline">{exp.type}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {exp.semester} {exp.year} • Prof. {exp.professor}
                        </p>
                        <p className="text-sm">Desempeño: {exp.performance}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">Sin experiencia previa como ayudante</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Estado de Postulaciones</h1>
          <p className="text-muted-foreground">Revisa el estado de todas las postulaciones de ayudantes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockAssistants.map((assistant) => (
            <Card 
              key={assistant.id} 
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedAssistant(assistant)}
            >
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{assistant.name}</h3>
                    <p className="text-sm text-muted-foreground">{assistant.studentId}</p>
                  </div>
                  <Badge className={getStatusColor(assistant.status)}>
                    {assistant.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Calidad:</span>
                  <Badge className={getStudentStatusColor(assistant.studentStatus)}>
                    {assistant.studentStatus}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Créditos:</span>
                  <span className="text-sm font-medium">{assistant.academicCredits}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Promedio:</span>
                  <span className="text-sm font-medium">{assistant.gpa}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Tipo:</span>
                  <span className="text-sm font-medium">{assistant.type}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ApplicationStatus;