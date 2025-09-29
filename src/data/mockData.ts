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
    gpa: 87,
    year: 4,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 1234 5678',
    availableHours: 20,
    isSelected: false,
    subjectGrade: 85,
    paralelo: 1,
    status: 'Postulando',
    experience: [
      {
        subject: 'Programación Avanzada',
        semester: 'Otoño',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza',
        type: 'Contacto'
      },
      {
        subject: 'Programación Avanzada',
        semester: 'Primavera',
        year: 2022,
        performance: 'Muy Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Laboratorio'
      },
      {
        subject: 'Algoritmos y Estructuras de Datos',
        semester: 'Primavera',
        year: 2022,
        performance: 'Muy Bueno',
        professor: 'Dra. Ana López',
        type: 'Corrección'
      }
    ]
  },
  {
    id: '2',
    name: 'Juan Pablo Silva',
    email: 'juan.silva@usm.cl',
    studentId: '2022234567',
    type: 'B',
    gpa: 72,
    year: 3,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 2345 6789',
    availableHours: 15,
    isSelected: true,
    subjectGrade: 70,
    paralelo: 2,
    status: 'Confirmado',
    selectionOrder: 1,
    experience: [
      {
        subject: 'Investigación de Operaciones',
        semester: 'Otoño',
        year: 2023,
        performance: 'Bueno',
        professor: 'Dr. Roberto Fuentes',
        type: 'Contacto'
      }
    ]
  },
  {
    id: '3',
    name: 'Sofía Ramírez Chen',
    email: 'sofia.ramirez@usm.cl',
    studentId: '2023345678',
    type: 'C',
    gpa: 68,
    year: 2,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 3456 7890',
    availableHours: 10,
    isSelected: false,
    subjectGrade: 65,
    paralelo: 1,
    status: 'Postulando',
    experience: []
  },
  {
    id: '4',
    name: 'Diego Morales Ortiz',
    email: 'diego.morales@usm.cl',
    studentId: '2021456789',
    type: 'A',
    gpa: 92,
    year: 5,
    major: 'Ingeniería Civil Matemática',
    phone: '+56 9 4567 8901',
    availableHours: 25,
    isSelected: true,
    subjectGrade: 88,
    paralelo: 1,
    status: 'En espera de confirmación',
    selectionOrder: 2,
    experience: [
      {
        subject: 'Cálculo III',
        semester: 'Primavera',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Fernando Torres',
        type: 'Laboratorio'
      },
      {
        subject: 'Álgebra Lineal',
        semester: 'Otoño',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dra. Patricia Soto',
        type: 'Corrección'
      }
    ]
  },
  {
    id: '5',
    name: 'Valentina Torres López',
    email: 'valentina.torres@usm.cl',
    studentId: '2022567890',
    type: 'B',
    gpa: 78,
    year: 3,
    major: 'Ingeniería Civil Química',
    phone: '+56 9 5678 9012',
    availableHours: 18,
    isSelected: false,
    subjectGrade: 75,
    paralelo: 2,
    status: 'Postulando',
    experience: [
      {
        subject: 'Termodinámica',
        semester: 'Otoño',
        year: 2023,
        performance: 'Muy Bueno',
        professor: 'Dr. Miguel Vargas',
        type: 'Contacto'
      }
    ]
  },
  {
    id: '6',
    name: 'Andrés Castillo Ruiz',
    email: 'andres.castillo@usm.cl',
    studentId: '2023678901',
    type: 'C',
    gpa: 66,
    year: 2,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 6789 0123',
    availableHours: 12,
    isSelected: false,
    subjectGrade: 62,
    paralelo: 1,
    status: 'Postulando',
    experience: []
  },
  {
    id: '7',
    name: 'Camila Herrera Soto',
    email: 'camila.herrera@usm.cl',
    studentId: '2020987654',
    type: 'A',
    gpa: 89,
    year: 5,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 7890 1234',
    availableHours: 22,
    isSelected: false,
    subjectGrade: 92,
    paralelo: 1,
    status: 'Postulando',
    experience: [
      {
        subject: 'Programación Avanzada',
        semester: 'Primavera',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza',
        type: 'Contacto'
      },
      {
        subject: 'Programación Avanzada',
        semester: 'Otoño',
        year: 2022,
        performance: 'Muy Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Laboratorio'
      },
      {
        subject: 'Bases de Datos',
        semester: 'Otoño',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza',
        type: 'Corrección'
      }
    ]
  },
  {
    id: '8',
    name: 'Ricardo Peña Moreno',
    email: 'ricardo.pena@usm.cl',
    studentId: '2021876543',
    type: 'B',
    gpa: 76,
    year: 4,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 8901 2345',
    availableHours: 16,
    isSelected: false,
    subjectGrade: 82,
    paralelo: 2,
    status: 'Postulando',
    experience: [
      {
        subject: 'Algoritmos y Estructuras de Datos',
        semester: 'Otoño',
        year: 2023,
        performance: 'Muy Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Laboratorio'
      }
    ]
  },
  {
    id: '9',
    name: 'Isabella Vargas Cruz',
    email: 'isabella.vargas@usm.cl',
    studentId: '2022765432',
    type: 'C',
    gpa: 71,
    year: 3,
    major: 'Ingeniería Civil Matemática',
    phone: '+56 9 9012 3456',
    availableHours: 14,
    isSelected: false,
    subjectGrade: 68,
    paralelo: 1,
    status: 'Postulando',
    experience: []
  },
  {
    id: '10',
    name: 'Sebastián Lagos Díaz',
    email: 'sebastian.lagos@usm.cl',
    studentId: '2020654321',
    type: 'A',
    gpa: 85,
    year: 5,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 0123 4567',
    availableHours: 20,
    isSelected: false,
    subjectGrade: 86,
    paralelo: 2,
    status: 'Postulando',
    experience: [
      {
        subject: 'Bases de Datos',
        semester: 'Primavera',
        year: 2022,
        performance: 'Muy Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Contacto'
      }
    ]
  },
  {
    id: '11',
    name: 'Fernanda Muñoz Ruiz',
    email: 'fernanda.munoz@usm.cl',
    studentId: '2022345123',
    type: 'B',
    gpa: 74,
    year: 3,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 1234 5670',
    availableHours: 18,
    isSelected: false,
    subjectGrade: 78,
    paralelo: 1,
    status: 'Postulando',
    experience: [
      {
        subject: 'Programación Avanzada',
        semester: 'Otoño',
        year: 2023,
        performance: 'Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Corrección'
      }
    ]
  },
  {
    id: '12',
    name: 'Cristóbal Núñez Parra',
    email: 'cristobal.nunez@usm.cl',
    studentId: '2023456234',
    type: 'C',
    gpa: 69,
    year: 2,
    major: 'Ingeniería Civil Matemática',
    phone: '+56 9 2345 6781',
    availableHours: 12,
    isSelected: false,
    subjectGrade: 58,
    paralelo: 2,
    status: 'Postulando',
    experience: []
  },
  {
    id: '13',
    name: 'Paulina Espinoza Vera',
    email: 'paulina.espinoza@usm.cl',
    studentId: '2021567345',
    type: 'A',
    gpa: 88,
    year: 4,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 3456 7892',
    availableHours: 22,
    isSelected: false,
    subjectGrade: 91,
    paralelo: 1,
    status: 'Postulando',
    experience: [
      {
        subject: 'Algoritmos y Estructuras de Datos',
        semester: 'Primavera',
        year: 2023,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza',
        type: 'Laboratorio'
      },
      {
        subject: 'Bases de Datos',
        semester: 'Otoño',
        year: 2023,
        performance: 'Muy Bueno',
        professor: 'Dr. Carlos Mendoza',
        type: 'Contacto'
      }
    ]
  },
  {
    id: '14',
    name: 'Matías Godoy Reyes',
    email: 'matias.godoy@usm.cl',
    studentId: '2022678456',
    type: 'B',
    gpa: 71,
    year: 3,
    major: 'Ingeniería Civil Industrial',
    phone: '+56 9 4567 8903',
    availableHours: 16,
    isSelected: false,
    subjectGrade: 73,
    paralelo: 2,
    status: 'Postulando',
    experience: []
  },
  {
    id: '15',
    name: 'Javiera Contreras Soto',
    email: 'javiera.contreras@usm.cl',
    studentId: '2023789567',
    type: 'C',
    gpa: 65,
    year: 2,
    major: 'Ingeniería Civil Química',
    phone: '+56 9 5678 9014',
    availableHours: 10,
    isSelected: false,
    subjectGrade: 60,
    paralelo: 1,
    status: 'Postulando',
    experience: []
  },
  {
    id: '16',
    name: 'Ignacio Paredes Molina',
    email: 'ignacio.paredes@usm.cl',
    studentId: '2020890678',
    type: 'A',
    gpa: 90,
    year: 5,
    major: 'Ingeniería Civil en Computación',
    phone: '+56 9 6789 0125',
    availableHours: 24,
    isSelected: false,
    subjectGrade: 89,
    paralelo: 1,
    status: 'Postulando',
    experience: [
      {
        subject: 'Programación Avanzada',
        semester: 'Primavera',
        year: 2022,
        performance: 'Excelente',
        professor: 'Dr. Carlos Mendoza',
        type: 'Contacto'
      }
    ]
  }
];