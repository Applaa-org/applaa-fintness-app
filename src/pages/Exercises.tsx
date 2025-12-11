import { useState, useMemo } from 'react';
import { Link } from '@tanstack/react-router';
import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Clock, Flame, Target } from 'lucide-react';

// Use inline mock data since the data file doesn't exist yet
const mockExercises = [
  {
    id: 1,
    name: "Burpees",
    category: "Full Body",
    difficulty: "intermediate" as const,
    muscle_groups: ["Chest", "Shoulders", "Legs", "Core"],
    equipment: ["None"],
    duration_minutes: 15,
    calories_burned: 150,
    description: "A high-intensity full-body exercise that combines a squat, plank, push-up, and jump into one explosive movement.",
    image_url: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    name: "Mountain Climbers",
    category: "Cardio",
    difficulty: "beginner" as const,
    muscle_groups: ["Core", "Shoulders", "Legs"],
    equipment: ["None"],
    duration_minutes: 10,
    calories_burned: 100,
    description: "A dynamic cardio exercise that targets your core while providing an excellent cardiovascular workout.",
    image_url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    name: "Deadlifts",
    category: "Strength",
    difficulty: "advanced" as const,
    muscle_groups: ["Back", "Glutes", "Hamstrings", "Core"],
    equipment: ["Barbell", "Weight Plates"],
    duration_minutes: 20,
    calories_burned: 180,
    description: "One of the most effective compound exercises for building overall strength and muscle mass.",
    image_url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
  },
];

const Exercises = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  const categories = ['all', ...Array.from(new Set(mockExercises.map(e => e.category)))];
  const difficulties = ['all', 'beginner', 'intermediate', 'advanced'];

  const filteredExercises = useMemo(() => {
    return mockExercises.filter(exercise => {
      const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           exercise.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           exercise.muscle_groups.some(m => m.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = categoryFilter === 'all' || exercise.category === categoryFilter;
      const matchesDifficulty = difficultyFilter === 'all' || exercise.difficulty === difficultyFilter;
      
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [searchTerm, categoryFilter, difficultyFilter]);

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
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Exercise Library
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover professionally designed exercises with detailed instructions and expert tips.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-10 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  type="text"
                  placeholder="Search exercises..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 py-6 rounded-2xl border-2 border-gray-200 focus:border-blue-500 text-lg"
                />
              </div>
            </div>
            
            <div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="py-6 rounded-2xl border-2 border-gray-200 text-lg">
                  <Filter className="mr-2" size={20} />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat: string) => (
                    <SelectItem key={cat} value={cat} className="text-lg">
                      {cat === 'all' ? 'All Categories' : cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                <SelectTrigger className="py-6 rounded-2xl border-2 border-gray-200 text-lg">
                  <Target className="mr-2" size={20} />
                  <SelectValue placeholder="Difficulty" />
                </SelectTrigger>
                <SelectContent>
                  {difficulties.map(diff => (
                    <SelectItem key={diff} value={diff} className="text-lg">
                      {diff === 'all' ? 'All Levels' : diff.charAt(0).toUpperCase() + diff.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-gray-600 font-semibold">
              Showing {filteredExercises.length} exercises
            </p>
            {(searchTerm || categoryFilter !== 'all' || difficultyFilter !== 'all') && (
              <Button
                variant="ghost"
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('all');
                  setDifficultyFilter('all');
                }}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>

        {/* Exercise Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExercises.map((exercise) => (
            <Link key={exercise.id} to="/exercises/$exerciseId" params={{ exerciseId: String(exercise.id) }}>
              <Card className="group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden bg-white">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={exercise.image_url}
                    alt={exercise.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className={`${getDifficultyColor(exercise.difficulty)} text-white font-bold px-3 py-1 shadow-lg`}>
                      {exercise.difficulty}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-0 font-semibold">
                      {exercise.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl font-black text-gray-800 group-hover:text-blue-600 transition-colors">
                    {exercise.name}
                  </CardTitle>
                  <CardDescription className="text-base text-gray-600 line-clamp-2 leading-relaxed">
                    {exercise.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Clock size={16} className="text-blue-500" />
                      <span className="font-semibold">{exercise.duration_minutes} min</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Flame size={16} className="text-orange-500" />
                      <span className="font-semibold">{exercise.calories_burned} cal</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Target size={16} className="text-purple-500" />
                      <span className="font-semibold">{exercise.muscle_groups.length} groups</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {exercise.muscle_groups.slice(0, 3).map((muscle, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs font-semibold">
                        {muscle}
                      </Badge>
                    ))}
                    {exercise.muscle_groups.length > 3 && (
                      <Badge variant="secondary" className="text-xs font-semibold">
                        +{exercise.muscle_groups.length - 3} more
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredExercises.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
              <Search size={48} className="text-gray-400" />
            </div>
            <h3 className="text-3xl font-bold text-gray-600 mb-2">No exercises found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
            <Button
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('all');
                setDifficultyFilter('all');
              }}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold"
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>

      <MadeWithApplaa />
    </div>
  );
};

export default Exercises;