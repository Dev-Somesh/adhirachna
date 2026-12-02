import { GraduationCap, Hospital, TrainFront, type LucideIcon } from 'lucide-react';

// Documented project experience. Used by the home page and the Projects page.
// There are no photos of these projects yet, so each card shows an icon panel
// instead of a stock image.
export type Project = {
  id: number;
  title: string;
  category: string;
  location: string;
  year?: string;
  client?: string;
  role: string;
  description: string;
  detailedDescription: string;
  icon: LucideIcon;
};

export const projects: Project[] = [
  {
    id: 1,
    title: 'Gangrar Railway Station Building',
    category: 'Railway Infrastructure',
    location: 'Gangrar, Ajmer Division (Bhilwara Section)',
    client: 'M/s VPRPL-SBEL JV, Jodhpur',
    role: 'Design Consultant',
    description:
      'Structural design consultancy for a new station building, including tie beam, roof and mumty beam layouts.',
    detailedDescription:
      'Complete structural framing for the station building: tie beam layouts, first floor roof beam and mumty beam layouts, beam schedules and detailed cross sections.',
    icon: TrainFront,
  },
  {
    id: 2,
    title: 'Railway Health Unit, Barmer',
    category: 'Railway Infrastructure',
    location: 'Barmer, North Western Railway (Jodhpur Division)',
    client: 'Jangid Engineering Works, Jaipur',
    role: 'Design Consultant',
    description:
      'Architectural and structural drawings for a railway health unit for North Western Railway.',
    detailedDescription:
      'Architectural layout planning, structural building plans and construction section details for the health unit at Barmer.',
    icon: Hospital,
  },
  {
    id: 3,
    title: 'Engineering Consultancy with SVNIT Surat',
    category: 'Research & Consultancy',
    location: 'Sardar Vallabhbhai National Institute of Technology, Surat',
    year: 'FY 2023-24',
    role: 'Technical Consultant',
    description:
      'Technical engineering consultancy and applied civil engineering research with SVNIT Surat.',
    detailedDescription:
      'Technical engineering consultancy and applied civil engineering research carried out with Sardar Vallabhbhai National Institute of Technology, Surat, during FY 2023-24.',
    icon: GraduationCap,
  },
];

export const projectCategories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
