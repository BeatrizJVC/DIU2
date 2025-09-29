import { Assistant, AssistantExperience } from '@/types/assistant';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  User,
  GraduationCap,
  Star,
  Clock,
  Mail,
  Phone,
  Award,
  BookOpen,
  Languages,
  Calendar
} from 'lucide-react';

interface AssistantHistoryModalProps {
  assistant: Assistant | null;
  open: boolean;
  onClose: () => void;
}

const getPerformanceColor = (performance: AssistantExperience['performance']) => {
  switch (performance) {
    case 'Excelente':
      return 'bg-gradient-accent text-accent-foreground';
    case 'Muy Bueno':
      return 'bg-gradient-primary text-primary-foreground';
    case 'Bueno':
      return 'bg-warning text-white';
    case 'Regular':
      return 'bg-destructive text-destructive-foreground';
    default:
      return 'bg-secondary text-secondary-foreground';
  }
};

export function AssistantHistoryModal({ assistant, open, onClose }: AssistantHistoryModalProps) {
  if (!assistant) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16 border-2 border-border">
              <AvatarImage src={assistant.profileImage} />
              <AvatarFallback className="bg-gradient-secondary text-lg">
                <User className="h-8 w-8" />
              </AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="text-2xl">{assistant.name}</DialogTitle>
              <DialogDescription className="text-base">
                Historial completo del ayudante
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Información Personal */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-primary" />
                <span>Información Personal</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">ID Estudiante:</span>
                <span className="font-medium">{assistant.studentId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span className="font-medium text-sm">{assistant.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Teléfono:</span>
                <span className="font-medium">{assistant.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Calidad de Estudiante:</span>
                <Badge 
                  className={assistant.studentStatus === 'Regular' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                >
                  {assistant.studentStatus}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Carrera:</span>
                <span className="font-medium text-sm">{assistant.major}</span>
              </div>
            </CardContent>
          </Card>

          {/* Información Académica */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                <span>Información Académica</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Año de carrera:</span>
                <span className="font-medium">{assistant.year}° año</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Promedio:</span>
                <span className="font-medium">{assistant.gpa}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Créditos Académicos:</span>
                <span className="font-medium">{assistant.academicCredits}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Horas disponibles:</span>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="font-medium">{assistant.availableHours}h/semana</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Clasificación:</span>
                <Badge className="bg-gradient-primary text-primary-foreground">
                  Tipo {assistant.type}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Nota de la Asignatura */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-primary" />
                <span>Nota de la Asignatura</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  {assistant.subjectGrade}/100
                </div>
                <p className="text-sm text-muted-foreground">
                  Nota con la que aprobó la asignatura
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Comentario de Postulación */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Languages className="h-5 w-5 text-primary" />
              <span>Comentario de Postulación</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm leading-relaxed">{assistant.applicationComment}</p>
            </div>
          </CardContent>
        </Card>

        {/* Experiencia como Ayudante */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <span>Experiencia como Ayudante</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {assistant.experience.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">
                  Este estudiante no tiene experiencia previa como ayudante
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Sería su primera vez en el rol
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {assistant.experience.map((exp, index) => (
                  <div key={index}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-base">{exp.subject}</h4>
                        <p className="text-sm text-muted-foreground">
                          Profesor: {exp.professor}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {exp.semester} {exp.year} - {exp.type}
                        </p>
                      </div>
                      <Badge className={getPerformanceColor(exp.performance)}>
                        {exp.performance}
                      </Badge>
                    </div>
                    {index < assistant.experience.length - 1 && (
                      <Separator className="mt-4" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}