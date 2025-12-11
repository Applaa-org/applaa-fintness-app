import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Mail, Calendar, Target, Settings } from 'lucide-react';

const Profile = () => {
  const user = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    joinDate: "January 2024",
    fitnessGoal: "Build Muscle & Lose Fat",
    level: "Intermediate"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Your Profile
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Manage your account and fitness preferences
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="border-0 shadow-lg mb-8">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                  <User className="text-white" size={40} />
                </div>
                <div>
                  <CardTitle className="text-3xl font-black">{user.name}</CardTitle>
                  <CardDescription className="text-lg">{user.level} Level</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="text-blue-500" size={20} />
                  <span className="text-gray-700">{user.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="text-green-500" size={20} />
                  <span className="text-gray-700">Joined {user.joinDate}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Target className="text-purple-500" size={20} />
                  <span className="text-gray-700">{user.fitnessGoal}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-black">Settings</CardTitle>
              <CardDescription>Customize your fitness experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="mr-2" size={18} />
                  Account Settings
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Target className="mr-2" size={18} />
                  Fitness Goals
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <User className="mr-2" size={18} />
                  Personal Information
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <MadeWithApplaa />
    </div>
  );
};

export default Profile;