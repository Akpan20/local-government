
import { wards, type Ward, type Village } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Building2, MapPin, Users } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wards and Villages | LGA Hub',
  description: 'Explore the wards and constituent villages within our Local Government Area.',
};

export default function WardsPage() {
  return (
    <div className="space-y-8">
      <header className="text-center">
        <Building2 className="h-12 w-12 text-primary mx-auto mb-4" />
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Our Wards and Villages
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Discover the administrative divisions and communities that make up our LGA.
        </p>
      </header>

      {wards.length > 0 ? (
        <div className="space-y-6">
          <Accordion type="multiple" className="w-full">
            {wards.map((ward: Ward) => (
              <AccordionItem key={ward.id} value={ward.id}>
                <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
                  <AccordionTrigger className="p-6 w-full text-left">
                    <div className="flex items-center space-x-3">
                      <Users className="h-7 w-7 text-primary shrink-0" />
                      <div>
                        <CardTitle className="text-xl font-semibold">{ward.name}</CardTitle>
                        {ward.councillorName && (
                          <CardDescription className="text-sm text-muted-foreground">
                            Councillor: {ward.councillorName}
                          </CardDescription>
                        )}
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    {ward.villages.length > 0 ? (
                      <ul className="space-y-2 pt-2 border-t mt-2">
                        {ward.villages.map((village: Village) => (
                          <li key={village.id} className="flex items-center text-foreground">
                            <MapPin className="h-4 w-4 mr-2 text-accent shrink-0" />
                            {village.name}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground pt-2 border-t mt-2">No villages listed for this ward yet.</p>
                    )}
                  </AccordionContent>
                </Card>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ) : (
        <Card className="text-center p-8">
          <CardContent>
            <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">No ward information available yet.</p>
            <p className="text-sm text-muted-foreground">Details about wards and villages will be updated soon.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
