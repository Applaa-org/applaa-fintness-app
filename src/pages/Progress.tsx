import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Activity, Flame, Calendar } from 'lucide-react';

const Progress = () => {
  const stats = [
    { label: "Workouts This Week", value: "12", icon: Activity, color: "text-blue-500" },
    { label: "Total Calories Burned", value: "3,450", icon: Flame, color: "text-orange-500" },
    { label: "Workout Streak", value: "7 days", icon: Calendar, color: "text-green-500" },
    { label: "Progress Score", value: "85%", icon: TrendingUp, color: "text-purple-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Your Progress
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Track your fitness journey and celebrate your achievements
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className={stat.color} size={32} strokeWidth={2.5} />
                </div>
                <div className="text-4xl font-black text-gray-800 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 font-semibold">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-black">Recent Activity</CardTitle>
            <CardDescription>Your workout history from the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { date: "Today", workout: "Full Body HIIT", duration: 30, calories: 350 },
                { date: "Yesterday", workout: "Upper Body Strength", duration: 45, calories: 280 },
                { date: "2 days ago", workout: "Core Blast", duration: 20, calories: 150 },
              ].map((activity, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                  <div>
                    <div className="font-bold text-gray-800">{activity.workout}</div>
                    <div className="text-sm text-gray-600">{activity.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-700">{activity.duration} min</div>
                    <div className="text-sm text-orange-500 font-semibold">{activity.calories} cal</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <MadeWithApplaa />
    </div>
  );
};

export default Progress;