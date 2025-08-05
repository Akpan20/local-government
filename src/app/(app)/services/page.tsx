import { services, type Service } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

export const metadata = {
  title: 'Services | LGA Hub',
  description: 'Directory of services offered by the Local Government Area.',
};

export default function ServicesPage() {
  const categories = Array.from(new Set(services.map(service => service.category)));

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Our Services
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Find information about the various services provided by the LGA to support our community.
        </p>
      </header>

      {categories.map(category => (
        <section key={category} aria-labelledby={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
          <h2 id={`category-${category.toLowerCase().replace(/\s+/g, '-')}`} className="text-2xl font-semibold mb-4 text-foreground border-b pb-2">
            {category}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.filter(service => service.category === category).map((service: Service) => (
              <Card key={service.id} className="flex flex-col shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <service.icon className="h-8 w-8 text-primary" />
                    <CardTitle className="text-xl">{service.name}</CardTitle>
                  </div>
                  <CardDescription className="text-sm min-h-[3em]">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  {/* Additional content can go here if needed */}
                </CardContent>
                <CardFooter>
                  {service.link ? (
                    <Button asChild className="w-full bg-accent hover:bg-accent/90">
                      <Link href={service.link}>
                        Learn More <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  ) : service.contact ? (
                    <Button variant="outline" className="w-full" asChild>
                       <a href={`mailto:${service.contact}`}>Contact Us</a>
                    </Button>
                  ) : (
                    <Button disabled className="w-full">Details Unavailable</Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
