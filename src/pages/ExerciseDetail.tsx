import { useParams, Link } from '@tanstack/react-router';
import { useState } from 'react';
import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Clock, Flame, Target, Dumbbell, Play, Check } from 'lucide-react';
import { mockExercises } from '@/data/exercises';
import { toast } from 'sonner';

const ExerciseDetail = () => {
  const { exerciseId } = useParams({ from: '/exercises/$exerciseId' });
  const [isExercising, setIsExercising] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const exercise = mockExercises.find(e => e.id === parseInt(exerciseId)) || mockExercises[0];

  const handleStartExercise = () => {
    setIsExercising(true);
    setProgress(0);
    
    toast.success(`Starting ${exercise.name}!`, {
      description: `${exercise.duration_minutes} minutes • ${exercise.calories_burned} calories`,
    });

    // Simulate exercise progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExercising(false);
          toast.success('Exercise Complete! 🎉', {
            description: `You burned ${exercise.calories_burned} calories!`,
          });
          return 100;
        }
        return prev + 10;
      });
    }, (exercise.duration_minutes * 60 * 1000) / 10);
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
        <Link to="/exercises">
          <Button variant="ghost" className="mb-6 hover:bg-white/50">
            <ArrowLeft className="mr-2" size={20} />
            Back to Exercises
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="relative">
            <img
              src={exercise.image_url}
              alt={exercise.name}
              className="w-full h-96 object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute top-4 right-4">
              <Badge className={`${getDifficultyColor(exercise.difficulty)} text-white font-bold px-4 py-2 text-sm shadow-lg`}>
                {exercise.difficulty}
              </Badge>
            </div>
          </div>

          <div>
            <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white mb-4 px-4 py-1 text-sm font-semibold">
              {exercise.category}
            </Badge>
            <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              {exercise.name}
            </h1>
            <p className="text-xl text-gray-700 mb-6 leading-relaxed">{exercise.description}</p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-4 text-center">
                  <Clock className="mx-auto mb-2 text-blue-500" size={28} />
                  <div className="font-black text-2xl text-gray-800">{exercise.duration_minutes} min</div>
                  <div className="text-xs text-gray-600 font-semibold">Duration</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-4 text-center">
                  <Flame className="mx-auto mb-2 text-orange-500" size={28} />
                  <div className="font-black text-2xl text-gray-800">{exercise.calories_burned} cal</div>
                  <div className="text-xs text-gray-600 font-semibold">Calories</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-4 text-center">
                  <Target className="mx-auto mb-2 text-purple-500" size={28} />
                  <div className="font-black text-2xl text-gray-800">{exercise.muscle_groups.length}</div>
                  <div className="text-xs text-gray-600 font-semibold">Muscles</div>
                </CardContent>
              </Card>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Target Muscle Groups</h3>
              <div className="flex flex-wrap gap-2">
                {exercise.muscle_groups.map((muscle, idx) => (
                  <Badge key={idx} variant="secondary" className="text-sm font-semibold px-3 py-1">
                    {muscle}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Equipment Needed</h3>
              <div className="flex flex-wrap gap-2">
                {exercise.equipment.map((item, idx) => (
                  <Badge key={idx} className="bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            {isExercising ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-600">Exercise in progress...</span>
                  <span className="text-sm font-bold text-blue-600">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <Button 
                  variant="outline"
                  className="w-full"
                  disabled
                >
                  <Check className="mr-2" size={20} />
                  Exercise Running...
                </Button>
              </div>
            ) : (
              <Button 
                size="lg" 
                onClick={handleStartExercise}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white py-6 text-lg font-bold shadow-xl hover:shadow-2xl transition-all"
              >
                <Play className="mr-2" size={24} />
                Start Exercise
              </Button>
            )}
          </div>
        </div>

        <Card className="border-0 shadow-2xl mb-8">
          <CardHeader>
            <CardTitle className="text-3xl font-black text-gray-800">Step-by-Step Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-4">
              {exercise.instructions.map((step, idx) => (
                <li key={idx} className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="font-bold text-white text-lg">{idx + 1}</span>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        {exercise.video_url && (
          <Card className="border-0 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-3xl font-black text-gray-800">Video Tutorial</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <Play className="mx-auto mb-4 text-gray-400" size={64} />
                  <p className="text-gray-600 font-semibold">Video tutorial coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <MadeWithApplaa />
    </div>
  );
};

export default ExerciseDetail;