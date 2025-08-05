import { announcements, type Announcement } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarDays, AlertTriangle, Info, Megaphone as MegaphoneIcon } from 'lucide-react';

export const metadata = {
  title: 'Announcements | LGA Hub',
  description: 'Latest announcements and notifications from the LGA.',
};

const categoryIcons = {
  General: <Info className="h-5 w-5 mr-2 text-blue-500" />,
  Event: <MegaphoneIcon className="h-5 w-5 mr-2 text-purple-500" />,
  Notice: <CalendarDays className="h-5 w-5 mr-2 text-green-500" />,
  Urgent: <AlertTriangle className="h-5 w-5 mr-2 text-red-500" />,
};

const categoryBadgeVariant = {
  General: "default",
  Event: "secondary",
  Notice: "outline",
  Urgent: "destructive",
} as const;


export default function AnnouncementsPage() {
  const sortedAnnouncements = [...announcements].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Announcements
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Stay informed with the latest news and updates from your Local Government Area.
        </p>
      </header>

      <div className="space-y-6">
        {sortedAnnouncements.map((announcement: Announcement) => (
          <Card key={announcement.id} className="shadow-md hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{announcement.title}</CardTitle>
                <Badge variant={categoryBadgeVariant[announcement.category] || "default"}>
                  {categoryIcons[announcement.category]}
                  {announcement.category}
                </Badge>
              </div>
              <CardDescription className="flex items-center text-sm text-muted-foreground pt-1">
                <CalendarDays className="h-4 w-4 mr-2" />
                {new Date(announcement.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{announcement.content}</p>
            </CardContent>
          </Card>
        ))}
         {sortedAnnouncements.length === 0 && (
          <Card className="text-center p-8">
            <CardContent>
              <MegaphoneIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">No announcements at the moment.</p>
              <p className="text-sm text-muted-foreground">Please check back later for updates.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
