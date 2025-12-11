import { useState, useEffect } from 'react';
import { getWorkouts, createWorkout, getWorkoutLogs, createWorkoutLog, type Workout, type WorkoutLog } from '../lib/api';
import { toast } from 'sonner';

export function useWorkouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      setError(null);
      const [workoutsData, logsData] = await Promise.all([
        getWorkouts(),
        getWorkoutLogs()
      ]);
      setWorkouts(workoutsData);
      setWorkoutLogs(logsData);
    } catch (err: any) {
      console.error('Failed to load workout data:', err);
      setError(err.message || 'Failed to load workout data');
    } finally {
      setLoading(false);
    }
  }

  async function startWorkout(workout: { name: string; duration: number; calories: number; exercises: string[] }) {
    try {
      toast.success(`Starting ${workout.name}!`, {
        description: `${workout.duration} minutes • ${workout.calories} calories`,
      });
      
      // You can add actual workout tracking logic here
      // For now, we'll just show a success message
      return true;
    } catch (err: any) {
      console.error('Failed to start workout:', err);
      toast.error('Failed to start workout');
      return false;
    }
  }

  async function logWorkout(exerciseId: number, duration: number, calories: number) {
    try {
      const newLog = await createWorkoutLog({
        user_id: 1, // Replace with actual user ID
        exercise_id: exerciseId,
        duration_minutes: duration,
        calories_burned: calories,
        completed_at: new Date().toISOString()
      });
      
      setWorkoutLogs([newLog, ...workoutLogs]);
      toast.success('Workout logged successfully!');
      return newLog;
    } catch (err: any) {
      console.error('Failed to log workout:', err);
      toast.error('Failed to log workout');
      throw err;
    }
  }

  return { 
    workouts, 
    workoutLogs, 
    loading, 
    error, 
    startWorkout, 
    logWorkout, 
    refresh: loadData 
  };
}