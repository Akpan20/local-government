import { lgaInfo } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin as MapPinIcon, Clock } from 'lucide-react';
import Image from 'next/image';
import type { Metadata } from 'next';
import { GoogleMapDisplay } from '@/components/map/google-map-display';

export const metadata: Metadata = {
  title: `Welcome to ${lgaInfo.name} | Home`,
  description: `Your central point for information and services from ${lgaInfo.name}. ${lgaInfo.overview}`,
};

export default function HomePage() {
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <div className="space-y-8">
      <section aria-labelledby="lga-overview-title">
        <Card className="shadow-lg">
          <div className="md:flex">
            <div className="md:w-1/2 relative h-64 md:h-auto">
              <Image
                src="https://picsum.photos/seed/ibiono-lga-hall/800/600"
                alt={`${lgaInfo.name} Secretariat`}
                layout="fill"
                objectFit="cover"
                className="rounded-t-lg md:rounded-l-lg md:rounded-tr-none"
                data-ai-hint="government building africa"
              />
            </div>
            <div className="md:w-1/2 p-6 flex flex-col justify-center">
              <h1 id="lga-overview-title" className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Welcome to {lgaInfo.name} Hub
              </h1>
              <p className="mt-4 text-lg text-foreground">
                Your central point for information and services from {lgaInfo.name}.
              </p>
              <p className="mt-6 text-muted-foreground">
                {lgaInfo.overview}
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section aria-labelledby="chairman-info-title">
        <Card>
          <CardHeader>
            <CardTitle id="chairman-info-title" className="text-2xl">Meet the Chairman</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-md shrink-0">
              <Image
                src="https://picsum.photos/seed/chairman-umo-portrait/200/200"
                alt={`Portrait of ${lgaInfo.chairmanName}`}
                layout="fill"
                objectFit="cover"
                data-ai-hint="official portrait man african"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary">{lgaInfo.chairmanName}</h3>
              <p className="mt-2 text-muted-foreground">
                Leading our community towards a brighter future with dedication and vision.
                 The Chairman is committed to fostering an inclusive environment where every voice is heard and every citizen has the opportunity to thrive.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="contact-info-title">
        <Card>
          <CardHeader>
            <CardTitle id="contact-info-title" className="text-2xl">Contact Information</CardTitle>
            <CardDescription>Get in touch with the {lgaInfo.name} office.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start space-x-3 p-3 bg-secondary/30 rounded-md">
              <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Email</h4>
                <a href={`mailto:${lgaInfo.contactEmail}`} className="text-accent hover:underline">
                  {lgaInfo.contactEmail}
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-secondary/30 rounded-md">
              <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Phone</h4>
                <a href={`tel:${lgaInfo.contactPhone}`} className="text-accent hover:underline">
                  {lgaInfo.contactPhone}
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-secondary/30 rounded-md sm:col-span-2">
              <MapPinIcon className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Address</h4>
                <p className="text-muted-foreground">{lgaInfo.address}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-secondary/30 rounded-md sm:col-span-2">
              <Clock className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Office Hours</h4>
                <p className="text-muted-foreground">{lgaInfo.officeHours}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
      
      <section aria-labelledby="location-map-title">
        <GoogleMapDisplay
            apiKey={googleMapsApiKey}
            center={lgaInfo.coordinates}
            markerPosition={lgaInfo.coordinates}
            title={`Location of ${lgaInfo.name} Secretariat`}
        />
         <p className="mt-2 text-xs text-muted-foreground text-center">
            Note: Map shows approximate location for {lgaInfo.name}.
          </p>
      </section>
    </div>
  );
}
