import { Assistant } from '@/types/assistant';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  GraduationCap, 
  Clock, 
  Star, 
  Phone, 
  Mail, 
  Eye, 
  Check,
  User,
  Award,
  BookOpen
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AssistantCardProps {
  assistant: Assistant;
  onSelect: (id: string) => void;
  onViewHistory: (assistant: Assistant) => void;
  isSelected: boolean;
  selectedSubject?: string;
}

const getTypeColor = (type: Assistant['type']) => {
  switch (type) {
    case 'A':
      return 'bg-gradient-accent text-accent-foreground';
    case 'B':
      return 'bg-gradient-primary text-primary-foreground';
    case 'C':
      return 'bg-warning text-white';
    default:
      return 'bg-secondary text-secondary-foreground';
  }
};

const getTypeDescription = (type: Assistant['type']) => {
  switch (type) {
    case 'A':
      return 'Alta experiencia';
    case 'B':
      return 'Experiencia media';
    case 'C':
      return 'Poca experiencia';
    default:
      return 'Sin clasificar';
  }
};

export function AssistantCard({ assistant, onSelect, onViewHistory, isSelected, selectedSubject }: AssistantCardProps) {
  return (
    <Card className={cn(
      'relative transition-all duration-300 hover:shadow-medium hover:scale-[1.02] cursor-pointer',
      isSelected && 'ring-2 ring-primary shadow-medium bg-primary/5'
    )}>
      {isSelected && (
        <div className="absolute -top-2 -right-2 z-10">
          <div className="bg-gradient-accent rounded-full p-1 shadow-soft">
            <Check className="h-4 w-4 text-accent-foreground" />
          </div>
        </div>
      )}
      
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2">
            <Avatar className="h-8 w-8 border border-border">
              <AvatarImage src={assistant.profileImage} />
              <AvatarFallback className="bg-gradient-secondary">
                <User className="h-4 w-4 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-sm text-card-foreground">
                {assistant.name}
              </h3>
              <p className="text-xs text-muted-foreground">{assistant.studentId}</p>
            </div>
          </div>
          
          <Badge className={cn('text-xs font-medium px-2 py-1', getTypeColor(assistant.type))}>
            {assistant.type}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 gap-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Nota:</span>
            <span className="font-medium">{assistant.subjectGrade}/100</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Tipo:</span>
            <span className="font-medium">{getTypeDescription(assistant.type)}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Experiencia:</span>
            <div className="flex items-center space-x-1">
              <Star className="h-3 w-3 text-warning" />
              <span className="font-medium text-xs">
                {(() => {
                  const subjectExperience = selectedSubject 
                    ? assistant.experience.filter(exp => exp.subject === selectedSubject).length
                    : assistant.experience.length;
                  return `${subjectExperience} ayudantía${subjectExperience !== 1 ? 's' : ''}`;
                })()}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Créditos:</span>
            <span className="font-medium">{assistant.academicCredits}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Estado:</span>
            <Badge 
              variant="outline"
              className={assistant.status === 'Confirmado' ? 'border-green-500 text-green-700' : 
                        assistant.status === 'En espera de confirmación' ? 'border-yellow-500 text-yellow-700' :
                        assistant.status === 'Rechazado' ? 'border-red-500 text-red-700' : 
                        'border-blue-500 text-blue-700'}
            >
              {assistant.status}
            </Badge>
          </div>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-1">Carrera</p>
          <p className="font-medium text-xs leading-tight">{assistant.major}</p>
        </div>

        <div className="flex space-x-2 pt-1">
          <Button
            variant={isSelected ? "secondary" : "default"}
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(assistant.id);
            }}
            className="flex-1 text-xs h-7"
          >
            {isSelected ? 'Deseleccionar' : 'Seleccionar'}
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onViewHistory(assistant);
            }}
            className="px-2 h-7"
          >
            <Eye className="h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}