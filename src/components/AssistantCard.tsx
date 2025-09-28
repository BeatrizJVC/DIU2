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
  Award
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AssistantCardProps {
  assistant: Assistant;
  onSelect: (id: string) => void;
  onViewHistory: (assistant: Assistant) => void;
  isSelected: boolean;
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

export function AssistantCard({ assistant, onSelect, onViewHistory, isSelected }: AssistantCardProps) {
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
      
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12 border-2 border-border">
              <AvatarImage src={assistant.profileImage} />
              <AvatarFallback className="bg-gradient-secondary">
                <User className="h-6 w-6 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg text-card-foreground">
                {assistant.name}
              </h3>
              <p className="text-sm text-muted-foreground">{assistant.studentId}</p>
            </div>
          </div>
          
          <Badge className={cn('text-xs font-medium', getTypeColor(assistant.type))}>
            Tipo {assistant.type}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">Año:</span>
            <span className="font-medium">{assistant.year}°</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Star className="h-4 w-4 text-academic" />
            <span className="text-muted-foreground">PGA:</span>
            <span className="font-medium">{assistant.gpa.toFixed(1)}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Award className="h-4 w-4 text-success" />
            <span className="text-muted-foreground">Nota:</span>
            <span className="font-medium">{assistant.subjectGrade.toFixed(1)}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">Horas:</span>
            <span className="font-medium">{assistant.availableHours}h</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-sm">
          <Mail className="h-4 w-4 text-primary" />
          <span className="text-muted-foreground truncate">{assistant.email}</span>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-1">Carrera</p>
          <p className="font-medium text-sm">{assistant.major}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-1">Clasificación</p>
          <p className="text-sm">{getTypeDescription(assistant.type)}</p>
        </div>

        <div className="flex space-x-2 pt-2">
          <Button
            variant={isSelected ? "secondary" : "default"}
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(assistant.id);
            }}
            className="flex-1"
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
            className="px-3"
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}