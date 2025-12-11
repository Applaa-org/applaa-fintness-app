import { useState } from 'react';
import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Activity, Clock, Flame, Play, Check, Trophy } from 'lucide-react';
import { useWorkouts } from '@/hooks/useWorkouts';
import { toast } from 'sonner';

const Workouts = () => {
  const { startWorkout } = useWorkouts();
  const [activeWorkout, setActiveWorkout] = useState<number | null>(null);
  const [workoutProgress, setWorkoutProgress] = useState(0);

  const workouts = [
    {
      id: 1,
      name: "Full Body HIIT",
      description: "High-intensity interval training targeting all major muscle groups for maximum calorie burn and strength development",
      duration: 30,
      calories: 350,
      exercises: ["Burpees", "Mountain Climbers", "Jump Squats", "Push-ups", "Plank Hold", "High Knees", "Jumping Jacks", "Russian Twists"],
      difficulty: "intermediate",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop"
    },
    {
      id: 2,
      name: "Upper Body Strength",
      description: "Build impressive upper body strength and muscle definition with compound movements targeting chest, back, shoulders, and arms",
      duration: 45,
      calories: 280,
      exercises: ["Bench Press", "Pull-Ups", "Shoulder Press", "Rows", "Tricep Dips", "Bicep Curls"],
      difficulty: "advanced",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&h=600&fit=crop"
    },
    {
      id: 3,
      name: "Core Blast",
      description: "Intensive core-focused workout designed to strengthen and sculpt your abs, obliques, and lower back muscles",
      duration: 20,
      calories: 150,
      exercises: ["Plank Hold", "Bicycle Crunches", "Russian Twists", "Leg Raises", "Mountain Climbers", "Side Planks", "Ab Wheel Rollouts", "Flutter Kicks", "V-Ups", "Dead Bug"],
      difficulty: "beginner",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"
    },
    {
      id: 4,
      name: "Leg Day Power",
      description: "Comprehensive lower body workout focusing on building powerful legs, glutes, and explosive athletic performance",
      duration: 40,
      calories: 320,
      exercises: ["Squats", "Deadlifts", "Lunges", "Leg Press", "Calf Raises", "Box Jumps", "Wall Sits", "Hamstring Curls"],
      difficulty: "intermediate",
      image: "https://images.unsplash.com/photo-1434754205268-ad3b5f549b11?w=800&h=600&fit=crop"
    },
    {
      id: 5,
      name: "Cardio Endurance",
      description: "Heart-pumping cardiovascular workout to improve endurance, burn fat, and boost your overall fitness level",
      duration: 35,
      calories: 400,
      exercises: ["Running", "Rowing Machine", "High Knees", "Battle Ropes", "Jump Rope", "Mountain Climbers", "Burpees", "Box Jumps"],
      difficulty: "intermediate",
      image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&h=600&fit=crop"
    },
    {
      id: 6,
      name: "Flexibility & Mobility",
      description: "Essential stretching and mobility routine to improve flexibility, reduce injury risk, and enhance overall movement quality",
      duration: 25,
      calories: 80,
      exercises: ["Dynamic Stretching", "Yoga Flow", "Foam Rolling", "Hip Openers", "Shoulder Mobility", "Hamstring Stretches"],
      difficulty: "beginner",
      image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&h=600&fit=crop"
    }
  ];

  const handleStartWorkout = async (workout: typeof workouts[0]) => {
    setActiveWorkout(workout.id);
    setWorkoutProgress(0);
    
    const success = await startWorkout({
      name: workout.name,
      duration: workout.duration,
      calories: workout.calories,
      exercises: workout.exercises
    });

    if (success) {
      // Simulate workout progress
      const interval = setInterval(() => {
        setWorkoutProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setActiveWorkout(null);
            toast.success('Workout Complete! 🎉', {
              description: `You burned ${workout.calories} calories in ${workout.duration} minutes!`,
              icon: <Trophy className="text-yellow-500" />
            });
            return 100;
          }
          return prev + 10;
        });
      }, (workout.duration * 60 * 1000) / 10); // Divide workout time into 10 segments
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500';
      case 'intermediate': return 'bg-yellow-500';
      case 'advanced': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Custom Workouts
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pre-designed workout routines tailored to help you achieve your fitness goals efficiently
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workouts.map((workout) => (
            <Dialog key={workout.id}>
              <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={workout.image} 
                    alt={workout.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`${getDifficultyColor(workout.difficulty)} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg`}>
                      {workout.difficulty}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl font-black text-gray-800">{workout.name}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{workout.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock size={18} className="text-blue-500" />
                        <span className="text-sm font-semibold">{workout.duration} minutes</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Flame size={18} className="text-orange-500" />
                        <span className="text-sm font-semibold">{workout.calories} cal</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Activity size={18} className="text-purple-500" />
                      <span className="text-sm font-semibold">{workout.exercises.length} exercises</span>
                    </div>
                  </div>
                  
                  <DialogTrigger asChild>
                    <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all">
                      <Play className="mr-2" size={18} />
                      View Details
                    </Button>
                  </DialogTrigger>
                </CardContent>
              </Card>

              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    {workout.name}
                  </DialogTitle>
                  <DialogDescription className="text-base text-gray-600">
                    {workout.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  <div className="grid grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="p-4 text-center">
                        <Clock className="mx-auto mb-2 text-blue-500" size={24} />
                        <div className="font-bold text-lg">{workout.duration} min</div>
                        <div className="text-xs text-gray-600">Duration</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <Flame className="mx-auto mb-2 text-orange-500" size={24} />
                        <div className="font-bold text-lg">{workout.calories} cal</div>
                        <div className="text-xs text-gray-600">Burn</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <Activity className="mx-auto mb-2 text-purple-500" size={24} />
                        <div className="font-bold text-lg">{workout.exercises.length}</div>
                        <div className="text-xs text-gray-600">Exercises</div>
                      </CardContent>
                    </Card>
                  </div>

                  <div>
                    <h3 className="text-xl font-black mb-4 text-gray-800">Exercise List</h3>
                    <div className="space-y-2">
                      {workout.exercises.map((exercise, idx) => (
                        <div key={idx} className="flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                          <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {idx + 1}
                          </div>
                          <span className="text-gray-800 font-semibold">{exercise}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {activeWorkout === workout.id ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-600">Workout in progress...</span>
                        <span className="text-sm font-bold text-blue-600">{workoutProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all duration-500 rounded-full"
                          style={{ width: `${workoutProgress}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <Button 
                      onClick={() => handleStartWorkout(workout)}
                      className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white py-6 text-lg font-bold shadow-xl hover:shadow-2xl transition-all"
                    >
                      <Play className="mr-2" size={24} />
                      Start Workout Now
                    </Button>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
      <MadeWithApplaa />
    </div>
  );
};

export default Workouts;