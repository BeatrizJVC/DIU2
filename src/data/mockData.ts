import { Assistant, Subject } from '@/types/assistant';

export const mockSubjects: Subject[] = [
  {
    id: 'sub1',
    name: 'Programación Avanzada',
    code: 'IIC2233',
    professor: 'Dr. Carlos Mendoza',
    semester: 'Otoño',
    year: 2024,
    maxAssistants: 4,
    selectedAssistants: []
  },
  {
    id: 'sub2',
    name: 'Algoritmos y Estructuras de Datos',
    code: 'IIC2282',
    professor: 'Dr. Carlos Mendoza',
    semester: 'Otoño',
    year: 2024,
    maxAssistants: 3,
    selectedAssistants: []
  },
  {
    id: 'sub3',
    name: 'Bases de Datos',
    code: 'IIC2413',
    professor: 'Dr. Carlos Mendoza',
    semester: 'Primavera',
    year: 2024,
    maxAssistants: 2,
    selectedAssistants: []
  }
];

export const mockAssistants: Assistant[] = [
  {
    id: '1',
    name: 'María González Pérez',
    email: 'maria.gonzalez@usm.cl',
    studentId: '2021123456',
    type: 'A',
    gpa: 6.8,
    year: 4,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 1234 5678',
    availableHours: 20,
    isSelected: false,
    subjectGrade: 6.5,
    experience: [
      {
        subject: 'Programación Avanzada',
        semester: 'Otoño',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza'
      },
      {
        subject: 'Algoritmos y Estructuras de Datos',
        semester: 'Primavera',
        year: 2022,
        performance: 'Muy Bueno',
        professor: 'Dra. Ana López'
      }
    ]
  },
  {
    id: '2',
    name: 'Juan Pablo Silva',
    email: 'juan.silva@usm.cl',
    studentId: '2022234567',
    type: 'B',
    gpa: 6.2,
    year: 3,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 2345 6789',
    availableHours: 15,
    isSelected: true,
    subjectGrade: 6.0,
    experience: [
      {
        subject: 'Investigación de Operaciones',
        semester: 'Otoño',
        year: 2023,
        performance: 'Bueno',
        professor: 'Dr. Roberto Fuentes'
      }
    ]
  },
  {
    id: '3',
    name: 'Sofía Ramírez Chen',
    email: 'sofia.ramirez@usm.cl',
    studentId: '2023345678',
    type: 'C',
    gpa: 5.8,
    year: 2,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 3456 7890',
    availableHours: 10,
    isSelected: false,
    subjectGrade: 5.5,
    experience: []
  },
  {
    id: '4',
    name: 'Diego Morales Ortiz',
    email: 'diego.morales@usm.cl',
    studentId: '2021456789',
    type: 'A',
    gpa: 7.0,
    year: 5,
    major: 'Ingeniería Civil Matemática',
    phone: '+56 9 4567 8901',
    availableHours: 25,
    isSelected: true,
    subjectGrade: 6.8,
    experience: [
      {
        subject: 'Cálculo III',
        semester: 'Primavera',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Fernando Torres'
      },
      {
        subject: 'Álgebra Lineal',
        semester: 'Otoño',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dra. Patricia Soto'
      }
    ]
  },
  {
    id: '5',
    name: 'Valentina Torres López',
    email: 'valentina.torres@usm.cl',
    studentId: '2022567890',
    type: 'B',
    gpa: 6.5,
    year: 3,
    major: 'Ingeniería Civil Química',
    phone: '+56 9 5678 9012',
    availableHours: 18,
    isSelected: false,
    subjectGrade: 6.2,
    experience: [
      {
        subject: 'Termodinámica',
        semester: 'Otoño',
        year: 2023,
        performance: 'Muy Bueno',
        professor: 'Dr. Miguel Vargas'
      }
    ]
  },
  {
    id: '6',
    name: 'Andrés Castillo Ruiz',
    email: 'andres.castillo@usm.cl',
    studentId: '2023678901',
    type: 'C',
    gpa: 5.9,
    year: 2,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 6789 0123',
    availableHours: 12,
    isSelected: false,
    subjectGrade: 5.8,
    experience: []
  }
];