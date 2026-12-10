export type EmploymentType = "Full-Time" | "Part-Time" | "Shift";

export const EMPLOYMENT_TYPES: EmploymentType[] = [
  "Full-Time",
  "Part-Time",
  "Shift",
];

export const VACANCY_DEPARTMENTS = [
  "Kitchen & Culinary",
  "Front of House & Service",
  "Cashier & Reception",
  "Delivery & Takeaway",
  "Cleaning & Support",
  "Management & Operations",
] as const;

export interface VacancyAd {
  id: string;
  title: string;
  department: string;
  employmentType: EmploymentType;
  location: string;
  salaryRange?: string;
  shiftSchedule?: string;
  description: string;
  requirements: string[];
  image?: string;
  closingDate?: string;
  applyPhone?: string;
  active: boolean;
  createdAt: string;
}

/**
 * Starts empty so no vacancy banner appears on the homepage
 * unless the admin explicitly posts active vacancies via /admin.
 */
export const DEFAULT_VACANCIES: VacancyAd[] = [];
