
import { touristAttractions, type TouristAttraction, lgaInfo } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Camera, MapPin, Annoyed } from 'lucide-react'; // Annoyed for placeholder Ad

export const metadata = {
  title: 'Tourist Attractions | LGA Hub',
  description: 'Discover the beautiful and captivating tourist attractions in our Local Government Area.',
};

export default function TouristAttractionsPage() {
  return (
    <div className="space-y-12">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Explore Our Attractions
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Discover the natural beauty, cultural heritage, and unique landmarks our LGA has to offer.
        </p>
      </header>

      {/* Tourist Attractions Gallery Section */}
      <section aria-labelledby="attractions-gallery-title">
        <h2 id="attractions-gallery-title" className="sr-only">Attractions Gallery</h2>
        {touristAttractions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {touristAttractions.map((attraction: TouristAttraction) => (
              <Card key={attraction.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col group">
                <CardHeader className="p-0">
                  <div className="relative w-full aspect-video">
                    <Image
                      src={attraction.imageUrl}
                      alt={attraction.name}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={attraction.dataAiHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center mb-2">
                    {attraction.icon ? (
                        <attraction.icon className="h-6 w-6 text-primary mr-2 shrink-0" />
                    ) : (
                        <Camera className="h-6 w-6 text-primary mr-2 shrink-0" />
                    )}
                    <CardTitle className="text-xl font-semibold">{attraction.name}</CardTitle>
                  </div>
                  <CardDescription className="text-sm text-muted-foreground mb-1 flex items-center">
                    <MapPin className="h-4 w-4 mr-1.5 shrink-0" />
                    {attraction.location}
                  </CardDescription>
                  <p className="text-foreground text-sm mt-2 flex-grow">{attraction.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center p-10">
            <CardContent>
              <Camera className="h-20 w-20 text-muted-foreground mx-auto mb-6" />
              <p className="text-2xl text-muted-foreground">No tourist attractions listed yet.</p>
              <p className="text-md text-muted-foreground">
                We are working on showcasing our local gems. Please check back soon!
              </p>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Advertisements Section */}
      <section aria-labelledby="advertisements-title" className="mt-16 pt-8 border-t">
        <h2 id="advertisements-title" className="text-2xl font-semibold mb-6 text-center text-foreground">
          Sponsored Content & Local Businesses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Placeholder Advertisements */}
          {[1, 2, 3].map((ad) => (
            <Card key={`ad-${ad}`} className="shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="relative w-full aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                  <Image 
                    src={`https://picsum.photos/seed/ad${ad}/400/225`} 
                    alt={`Advertisement ${ad}`} 
                    layout="fill"
                    objectFit="cover"
                    className="rounded-t-lg"
                    data-ai-hint="local business promotion" 
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg font-semibold text-primary">Local Business Ad {ad}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Discover amazing local services and products! This is a placeholder for an advertisement.
                </p>
                <p className="text-xs text-accent mt-2 hover:underline cursor-pointer">
                  Learn More &rarr;
                </p>
              </CardContent>
            </Card>
          ))}
           <Card className="md:col-span-2 lg:col-span-3 text-center p-6 bg-secondary/30 rounded-lg">
            <CardContent className="flex flex-col items-center justify-center">
              <Annoyed className="h-10 w-10 text-primary mb-3" /> {/* Or a more relevant ad icon */}
              <h3 className="text-lg font-semibold text-foreground">Advertise With Us!</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Interested in showcasing your business to our community? Reach out to learn about advertising opportunities.
              </p>
              <p className="text-sm text-accent mt-2">
                Contact: <a href={`mailto:${lgaInfo.contactEmail}?subject=Advertising Inquiry`} className="hover:underline">{lgaInfo.contactEmail}</a>
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

