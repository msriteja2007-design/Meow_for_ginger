export interface CatProfile {
  id?: string;
  ownerName: string;
  catName: string;
  breed: string;
  age: string;
  gender: "Male" | "Female";
  photoUrl: string;
  favoriteFood: string;
  foodAllergies: string;
  healthNotes: string;
  vaccinationStatus: "Up to Date" | "Needs Dose" | "Unvaccinated";
  neuteredStatus: "Neutered/Spayed" | "Incomplete";
  birthday?: string; // For countdown
}

export interface FeedingMeal {
  type: string;
  quantity: string;
  notes: string;
}

export interface FeedingSchedule {
  morning: FeedingMeal;
  afternoon: FeedingMeal;
  night: FeedingMeal;
  treats: FeedingMeal;
  waterReminderMinutes: number;
}

export type ReminderType =
  | "Feeding"
  | "Water change"
  | "Litter cleaning"
  | "Grooming"
  | "Vet visit"
  | "Vaccination"
  | "Deworming"
  | "Flea/tick check"
  | "Medicine";

export interface CatReminder {
  id: string;
  type: ReminderType;
  frequency: "Daily" | "Weekly" | "Monthly" | "Once";
  time: string;
  active: boolean;
  notes: string;
}

export type CatMood = "playful" | "sleepy" | "angry" | "cuddly" | "sick" | "active";

export interface DiaryEntry {
  id: string;
  date: string;
  behavior: string;
  mood: CatMood;
  foodEaten: string;
  toiletNotes: string;
  sicknessNotes: string;
  photoUrl?: string;
}

export interface VaccinationRecord {
  id: string;
  name: string;
  date: string;
  nextDue: string;
  completed: boolean;
}

export interface DewormingRecord {
  id: string;
  name: string;
  date: string;
  completed: boolean;
}

export interface MedicineRecord {
  id: string;
  name: string;
  dose: string;
  schedule: string;
  active: boolean;
}

export interface VetVisit {
  id: string;
  date: string;
  reason: string;
  clinic: string;
  notes: string;
}

export interface WeightRecord {
  id: string;
  date: string;
  weightKg: number;
}

export interface ExpenseRecord {
  id: string;
  date: string;
  category: "Food" | "Toys" | "Litter" | "Medical" | "Grooming" | "Other";
  description: string;
  amount: number;
}

export interface UserSession {
  email: string;
  isRegistered: boolean;
}
