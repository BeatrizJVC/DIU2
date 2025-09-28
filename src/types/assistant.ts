export type AssistantType = 'A' | 'B' | 'C';

export interface AssistantExperience {
  subject: string;
  semester: string;
  year: number;
  performance: 'Excelente' | 'Muy Bueno' | 'Bueno' | 'Regular';
  professor: string;
}

export interface Assistant {
  id: string;
  name: string;
  email: string;
  studentId: string;
  type: AssistantType;
  gpa: number;
  year: number;
  major: string;
  phone: string;
  availableHours: number;
  experience: AssistantExperience[];
  subjectGrade: number; // Nota con la que aprobó la asignatura
  isSelected: boolean;
  profileImage?: string;
  cv?: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  professor: string;
  semester: string;
  year: number;
  maxAssistants: number;
  selectedAssistants: Assistant[];
}