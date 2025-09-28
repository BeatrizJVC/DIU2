import { Subject } from '@/types/assistant';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BookOpen, Users, Calendar } from 'lucide-react';

interface SubjectSelectorProps {
  subjects: Subject[];
  selectedSubject: Subject | null;
  onSubjectChange: (subject: Subject) => void;
}

export function SubjectSelector({ subjects, selectedSubject, onSubjectChange }: SubjectSelectorProps) {
  return (
    <Card className="mb-6 shadow-soft">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center space-x-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <span>Seleccionar Asignatura</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Select
            value={selectedSubject?.id || ''}
            onValueChange={(value) => {
              const subject = subjects.find(s => s.id === value);
              if (subject) onSubjectChange(subject);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona una asignatura para ver los postulantes" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((subject) => (
                <SelectItem key={subject.id} value={subject.id}>
                  <div className="flex flex-col">
                    <span className="font-medium">{subject.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {subject.code} - {subject.semester} {subject.year}
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {selectedSubject && (
            <div className="flex items-center justify-between text-sm bg-muted/50 rounded-lg p-3">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-primary" />
                  <span>Máx. {selectedSubject.maxAssistants} ayudantes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>{selectedSubject.semester} {selectedSubject.year}</span>
                </div>
              </div>
              <span className="text-muted-foreground">{selectedSubject.code}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}