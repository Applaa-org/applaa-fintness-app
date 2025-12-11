import { useParams, Link } from '@tanstack/react-router';
import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Clock, Flame, Target, Dumbbell } from 'lucide-react';

const ExerciseDetail = () => {
  const { exerciseId } = useParams({ from: '/exercises/$exerciseId' });
  
  const exercise = {
    id: parseInt(exerciseId),
    name: "Burpees",
    category: "Full Body",
    difficulty: "intermediate",
    muscle_groups: ["Chest", "Shoulders", "Legs", "Core"],
    equipment: ["None"],
    duration_minutes: 15,
    calories_burned: 150,
    description: "A high-intensity full-body exercise that combines a squat, plank, push-up, and jump into one explosive movement. Burpees are excellent for building strength, endurance, and cardiovascular fitness.",
    instructions: [
      "Start in a standing position with feet shoulder-width apart",
      "Drop into a squat position and place hands on the ground",
      "Kick your feet back into a plank position",
      "Perform a push-up",
      "Jump feet back to squat position",
      "Explosively jump up with arms overhead",
      "Land softly and immediately begin next rep"
    ],
    image_url: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&h=600&fit=crop",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <Link to="/exercises">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2" size={20} />
            Back to Exercises
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <img
              src={exercise.image_url}
              alt={exercise.name}
              className="w-full h-96 object-cover rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white mb-4">
              {exercise.category}
            </Badge>
            <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              {exercise.name}
            </h1>
            <p className="text-xl text-gray-700 mb-6">{exercise.description}</p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="mx-auto mb-2 text-blue-500" size={24} />
                  <div className="font-bold">{exercise.duration_minutes} min</div>
                  <div className="text-xs text-gray-600">Duration</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Flame className="mx-auto mb-2 text-orange-500" size={24} />
                  <div className="font-bold">{exercise.calories_burned} cal</div>
                  <div className="text-xs text-gray-600">Calories</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Target className="mx-auto mb-2 text-purple-500" size={24} />
                  <div className="font-bold">{exercise.difficulty}</div>
                  <div className="text-xs text-gray-600">Level</div>
                </CardContent>
              </Card>
            </div>

            <Button size="lg" className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
              <Dumbbell className="mr-2" />
              Start Exercise
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-black">Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {exercise.instructions.map((step, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="font-bold text-blue-600">{idx + 1}.</span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <MadeWithApplaa />
    </div>
  );
};

export default ExerciseDetail;