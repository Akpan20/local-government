import { lgaInfo } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollText } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `${lgaInfo.lgaHistoryTitle} | ${lgaInfo.name} Hub`,
  description: `Learn about the rich history of ${lgaInfo.name}.`,
};

export default function HistoryPage() {
  return (
    <div className="space-y-8">
      <header className="text-center">
        <ScrollText className="h-12 w-12 text-primary mx-auto mb-4" />
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          {lgaInfo.lgaHistoryTitle}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Discover the origins and significant milestones of {lgaInfo.name}.
        </p>
      </header>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Our Heritage</CardTitle>
          <CardDescription>A journey through time.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground">
          {lgaInfo.lgaHistory.map((paragraph, index) => (
            <p key={index} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
