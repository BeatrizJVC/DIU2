export type AssistantType = 'A' | 'B' | 'C';

export interface AssistantExperience {
  subject: string;
  semester: string;
  year: number;
  performance: 'Excelente' | 'Muy Bueno' | 'Bueno' | 'Regular';
  professor: string;
  type: 'Contacto' | 'Laboratorio' | 'Corrección';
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
  subjectGrade: number; // Nota con la que aprobó la asignatura (0-100)
  isSelected: boolean;
  profileImage?: string;
  cv?: string;
  paralelo: number; // Paralelo al que quiere unirse
  status: 'Postulando' | 'En espera de confirmación' | 'Confirmado' | 'Rechazado';
  selectionOrder?: number; // Orden de selección
  academicCredits: number; // Créditos académicos (17-35)
  studentStatus: 'Regular' | 'Riesgo académico'; // Calidad de estudiante
  applicationComment: string; // Comentario de postulación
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