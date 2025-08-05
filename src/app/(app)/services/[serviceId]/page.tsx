import { services, type Service } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Mail, Phone } from 'lucide-react';
import { notFound } from 'next/navigation';

interface ServiceDetailPageProps {
  params: {
    serviceId: string;
  };
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const service = services.find(s => s.id === params.serviceId || s.name.toLowerCase().replace(/\s+/g, '-') === params.serviceId);
  if (!service) {
    return {
      title: 'Service Not Found | LGA Hub',
    };
  }
  return {
    title: `${service.name} | Services | LGA Hub`,
    description: service.description,
  };
}

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const service = services.find(s => s.id === params.serviceId || s.name.toLowerCase().replace(/\s+/g, '-') === params.serviceId);

  if (!service) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <Button variant="outline" asChild className="mb-6">
        <Link href="/services">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
        </Link>
      </Button>

      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-4 mb-2">
            <service.icon className="h-10 w-10 text-primary" />
            <CardTitle className="text-3xl font-bold">{service.name}</CardTitle>
          </div>
          <CardDescription className="text-lg">{service.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground">
            Detailed information about the {service.name} service will be provided here. 
            This may include application procedures, eligibility criteria, frequently asked questions, downloadable forms, and specific departmental contacts.
          </p>
          
          {/* Placeholder for more specific content */}
          <div className="p-4 border rounded-md bg-secondary/30">
            <h3 className="font-semibold text-lg mb-2">Further Details</h3>
            <p className="text-muted-foreground">
              Currently, this page serves as a placeholder. As the LGA Hub develops, each service will have its own dedicated page with comprehensive information. 
              For now, please refer to the contact information or links provided on the main services directory.
            </p>
          </div>

          {service.contact && (
            <div className="flex items-center space-x-2">
              <Mail className="h-5 w-5 text-primary" />
              <span className="font-semibold">Contact:</span>
              <a href={`mailto:${service.contact}`} className="text-accent hover:underline">
                {service.contact}
              </a>
            </div>
          )}
          
          {/* Example of a specific contact phone number if available for a service */}
          {service.name === "Community Health Clinic" && (
             <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-primary" />
                <span className="font-semibold">Clinic Hotline:</span>
                <a href="tel:555-000-1111" className="text-accent hover:underline">
                    (555) 000-1111
                </a>
            </div>
          )}


          {service.link && service.link.startsWith('http') && (
            <Button asChild className="bg-accent hover:bg-accent/90">
              <a href={service.link} target="_blank" rel="noopener noreferrer">
                Visit External Resource <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export async function generateStaticParams() {
  return services.map(service => ({
    serviceId: service.name.toLowerCase().replace(/\s+/g, '-'), // Using slugified name as ID
  }));
}
