const API_URL = 'http://localhost:3000/api';

// Exercise interfaces
export interface Exercise {
  id: number;
  name: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  muscle_groups: string[];
  equipment: string[];
  duration_minutes: number;
  calories_burned: number;
  description: string;
  instructions: string[];
  image_url: string;
  video_url?: string;
  created_at: string;
}

export interface Workout {
  id: number;
  user_id: number;
  name: string;
  description: string;
  exercises: number[];
  total_duration: number;
  total_calories: number;
  difficulty: string;
  created_at: string;
}

export interface WorkoutLog {
  id: number;
  user_id: number;
  workout_id?: number;
  exercise_id: number;
  duration_minutes: number;
  calories_burned: number;
  sets?: number;
  reps?: number;
  weight?: number;
  notes?: string;
  completed_at: string;
}

export interface UserProgress {
  id: number;
  user_id: number;
  date: string;
  total_workouts: number;
  total_duration: number;
  total_calories: number;
  weight?: number;
  body_fat_percentage?: number;
}

// GET all exercises
export async function getExercises(): Promise<Exercise[]> {
  const response = await fetch(`${API_URL}/exercises`);
  if (!response.ok) throw new Error('Failed to fetch exercises');
  return response.json();
}

// GET single exercise
export async function getExercise(id: number): Promise<Exercise> {
  const response = await fetch(`${API_URL}/exercises/${id}`);
  if (!response.ok) throw new Error('Failed to fetch exercise');
  return response.json();
}

// CREATE exercise
export async function createExercise(exercise: Omit<Exercise, 'id' | 'created_at'>): Promise<Exercise> {
  const response = await fetch(`${API_URL}/exercises`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(exercise),
  });
  if (!response.ok) throw new Error('Failed to create exercise');
  return response.json();
}

// GET all workouts
export async function getWorkouts(): Promise<Workout[]> {
  const response = await fetch(`${API_URL}/workouts`);
  if (!response.ok) throw new Error('Failed to fetch workouts');
  return response.json();
}

// CREATE workout
export async function createWorkout(workout: Omit<Workout, 'id' | 'created_at'>): Promise<Workout> {
  const response = await fetch(`${API_URL}/workouts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(workout),
  });
  if (!response.ok) throw new Error('Failed to create workout');
  return response.json();
}

// GET workout logs
export async function getWorkoutLogs(): Promise<WorkoutLog[]> {
  const response = await fetch(`${API_URL}/workout_logs`);
  if (!response.ok) throw new Error('Failed to fetch workout logs');
  return response.json();
}

// CREATE workout log
export async function createWorkoutLog(log: Omit<WorkoutLog, 'id'>): Promise<WorkoutLog> {
  const response = await fetch(`${API_URL}/workout_logs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(log),
  });
  if (!response.ok) throw new Error('Failed to create workout log');
  return response.json();
}

// DELETE workout log
export async function deleteWorkoutLog(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/workout_logs/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete workout log');
}

// GET user progress
export async function getUserProgress(): Promise<UserProgress[]> {
  const response = await fetch(`${API_URL}/user_progress`);
  if (!response.ok) throw new Error('Failed to fetch user progress');
  return response.json();
}

// CREATE user progress
export async function createUserProgress(progress: Omit<UserProgress, 'id'>): Promise<UserProgress> {
  const response = await fetch(`${API_URL}/user_progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(progress),
  });
  if (!response.ok) throw new Error('Failed to create user progress');
  return response.json();
}