import { achievements, type Achievement } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CalendarDays, Trophy } from 'lucide-react';

export const metadata = {
  title: 'Our Achievements | LGA Hub',
  description: 'Showcasing the achievements and milestones of the LGA administration.',
};

export default function AchievementsPage() {
  const sortedAchievements = [...achievements].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Our Achievements
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Highlighting the progress and significant accomplishments of our administration.
        </p>
      </header>

      {sortedAchievements.length > 0 ? (
        <div className="space-y-6">
          {sortedAchievements.map((achievement: Achievement) => (
            <Card key={achievement.id} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 md:flex">
              {achievement.imageUrl && (
                <div className="md:w-1/3 relative h-48 md:h-auto">
                  <Image
                    src={achievement.imageUrl}
                    alt={achievement.title}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-t-lg md:rounded-l-lg md:rounded-tr-none"
                    data-ai-hint={achievement.dataAiHint}
                  />
                </div>
              )}
              <div className={`p-6 ${achievement.imageUrl ? 'md:w-2/3' : 'w-full'}`}>
                <CardHeader className="p-0 mb-2">
                  <div className="flex items-center mb-2">
                    {achievement.icon ? (
                      <achievement.icon className="h-7 w-7 text-primary mr-3 shrink-0" />
                    ) : (
                      <Trophy className="h-7 w-7 text-primary mr-3 shrink-0" />
                    )}
                    <CardTitle className="text-xl font-semibold">{achievement.title}</CardTitle>
                  </div>
                  <CardDescription className="flex items-center text-sm text-muted-foreground">
                    <CalendarDays className="h-4 w-4 mr-2" />
                    {new Date(achievement.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-foreground">{achievement.description}</p>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      ) : (
         <Card className="text-center p-8">
            <CardContent>
              <Trophy className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">No achievements to display yet.</p>
              <p className="text-sm text-muted-foreground">We are working hard and will update this page soon!</p>
            </CardContent>
          </Card>
      )}
    </div>
  );
}
