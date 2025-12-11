import { Link } from '@tanstack/react-router';
import { Activity, Dumbbell, TrendingUp, Zap, Target, Award, Library } from 'lucide-react';
import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Index = () => {
  const stats = [
    { label: 'Exercises', value: '200+', icon: Dumbbell },
    { label: 'Workouts', value: '50+', icon: Activity },
    { label: 'Active Users', value: '10K+', icon: Target },
    { label: 'Calories Burned', value: '1M+', icon: Zap },
  ];

  const features = [
    {
      icon: Library,
      title: 'Exercise Library',
      description: 'Access over 200 professionally designed exercises with detailed instructions and video demonstrations.',
      gradient: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Activity,
      title: 'Custom Workouts',
      description: 'Create personalized workout routines tailored to your fitness goals and schedule.',
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      icon: TrendingUp,
      title: 'Progress Tracking',
      description: 'Monitor your fitness journey with detailed analytics, charts, and achievement milestones.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Zap,
      title: 'Smart Recommendations',
      description: 'Get AI-powered workout suggestions based on your fitness level and goals.',
      gradient: 'from-pink-500 to-orange-500'
    },
    {
      icon: Target,
      title: 'Goal Setting',
      description: 'Set specific fitness targets and receive guidance to achieve them efficiently.',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: Award,
      title: 'Achievements',
      description: 'Earn badges and rewards as you complete workouts and reach new milestones.',
      gradient: 'from-red-500 to-cyan-500'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 via-blue-600/20 to-purple-600/20" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-2 rounded-full mb-8 shadow-lg animate-pulse">
              <Zap size={20} />
              <span className="font-semibold">Transform Your Body & Mind</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent leading-tight">
              Your Complete Fitness Journey Starts Here
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
              Track workouts, monitor progress, and achieve your fitness goals with our comprehensive exercise platform. Join thousands of users transforming their lives.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/exercises">
                <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-6 text-lg font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <Dumbbell className="mr-2" size={24} />
                  Browse Exercises
                </Button>
              </Link>
              <Link to="/workouts">
                <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <Activity className="mr-2" size={24} />
                  Start Workout
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-blue-50">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <stat.icon className="text-white" size={32} strokeWidth={2.5} />
                  </div>
                  <div className="text-4xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-semibold">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to help you reach your fitness goals faster and smarter.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-white overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${feature.gradient}`} />
                <CardHeader>
                  <div className={`w-16 h-16 mb-4 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="text-white" size={32} strokeWidth={2.5} />
                  </div>
                  <CardTitle className="text-2xl font-black text-gray-800">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-base text-gray-600 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-5xl font-black text-white mb-6">
            Ready to Transform Your Life?
          </h2>
          <p className="text-xl text-cyan-100 mb-10 max-w-2xl mx-auto">
            Start your fitness journey today with personalized workouts and expert guidance.
          </p>
          <Link to="/exercises">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-6 text-lg font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
              Get Started Free
              <Zap className="ml-2" size={24} />
            </Button>
          </Link>
        </div>
      </section>

      <MadeWithApplaa />
    </div>
  );
};

export default Index;