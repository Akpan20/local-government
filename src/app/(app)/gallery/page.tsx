import { officials, type Official } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react'; // Added import for Users icon

export const metadata = {
  title: 'Official Gallery | LGA Hub',
  description: 'Photo gallery of key officials of the Local Government Council.',
};

export default function GalleryPage() {
  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Official Gallery
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Meet the dedicated individuals serving our community.
        </p>
      </header>

      {officials.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {officials.map((official: Official) => (
            <Card key={official.id} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col">
              <CardHeader className="p-0">
                <div className="relative w-full aspect-square">
                  <Image
                    src={official.imageUrl}
                    alt={`Portrait of ${official.name}`}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={official.dataAiHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                <CardTitle className="text-lg font-semibold text-primary">{official.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{official.title}</p>
                {official.bio && (
                  <p className="mt-2 text-xs text-foreground line-clamp-3">
                    {official.bio}
                  </p>
                )}
              </CardContent>
              {/* <CardFooter>
                Optional: Add links or more info button
              </CardFooter> */}
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center p-8">
            <CardContent>
              <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">No officials listed at the moment.</p>
              <p className="text-sm text-muted-foreground">Information will be updated soon.</p>
            </CardContent>
          </Card>
      )}
    </div>
  );
}
