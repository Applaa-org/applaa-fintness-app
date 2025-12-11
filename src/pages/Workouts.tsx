import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';

const Workouts = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <h1 className<dyad-problem-report summary="4 problems">
<problem file="src/App.tsx" line="16" column="22" code="2307">Cannot find module './pages/Workouts' or its corresponding type declarations.</problem>
<problem file="src/App.tsx" line="17" column="22" code="2307">Cannot find module './pages/Progress' or its corresponding type declarations.</problem>
<problem file="src/App.tsx" line="18" column="21" code="2307">Cannot find module './pages/Profile' or its corresponding type declarations.</problem>
<problem file="src/pages/NotFound.tsx" line="1" column="29" code="2307">Cannot find module 'react-router-dom' or its corresponding type declarations.</problem>
</dyad-problem-report>I'll create the missing page components:

<applaa-write path="src/pages/Workouts.tsx" description="Workouts page">
import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Activity, Clock, Flame, Play } from 'lucide-react';

const Workouts = () => {
  const workouts = [
    {
      id: 1,
      name: "Full Body HIIT",
      description: "High-intensity interval training targeting all major muscle groups",
      duration: 30,
      calories: 350,
      exercises: 8,
      difficulty: "intermediate"
    },
    {
      id: 2,
      name: "Upper Body Strength",
      description: "Build strength in chest, back, shoulders, and arms",
      duration: 45,
      calories: 280,
      exercises: 6,
      difficulty: "advanced"
    },
    {
      id: 3,
      name: "Core Blast",
      description: "Intensive core workout for abs and obliques",
      duration: 20,
      calories: 150,
      exercises: 10,
      difficulty: "beginner"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Custom Workouts
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pre-designed workout routines to help you achieve your fitness goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workouts.map((workout) => (
            <Card key={workout.id} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-2xl font-black text-gray-800">{workout.name}</CardTitle>
                <CardDescription className="text-base">{workout.description}</CardDescription>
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
                    <span className="text-sm font-semibold">{workout.exercises} exercises</span>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                  <Play className="mr-2" size={18} />
                  Start Workout
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <MadeWithApplaa />
    </div>
  );
};

export default Workouts;