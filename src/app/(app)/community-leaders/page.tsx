
import { paramountRuler, villageHeads, type ParamountRuler as ParamountRulerType, type VillageHead as VillageHeadType } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UserSquare, Users } from 'lucide-react';

export const metadata = {
  title: 'Community Leaders | LGA Hub',
  description: 'Meet the Paramount Ruler and Village Heads of our Local Government Area.',
};

export default function CommunityLeadersPage() {
  return (
    <div className="space-y-12">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Community Leaders
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Our esteemed traditional leaders guiding our communities.
        </p>
      </header>

      {/* Paramount Ruler Section */}
      <section aria-labelledby="paramount-ruler-title">
        <Card className="shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3 relative h-64 md:h-auto min-h-[300px]">
              <Image
                src={paramountRuler.imageUrl}
                alt={`Portrait of ${paramountRuler.name}`}
                layout="fill"
                objectFit="cover"
                className="rounded-t-lg md:rounded-l-lg md:rounded-tr-none"
                data-ai-hint={paramountRuler.dataAiHint}
              />
            </div>
            <div className="md:w-2/3 p-6 flex flex-col justify-center">
              <CardHeader className="p-0 mb-2">
                <div className="flex items-center mb-2">
                  <UserSquare className="h-8 w-8 text-primary mr-3 shrink-0" />
                  <CardTitle id="paramount-ruler-title" className="text-2xl font-semibold">{paramountRuler.name}</CardTitle>
                </div>
                <CardDescription className="text-lg text-accent">{paramountRuler.title}</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                {paramountRuler.bio && (
                  <p className="mt-4 text-foreground">{paramountRuler.bio}</p>
                )}
              </CardContent>
            </div>
          </div>
        </Card>
      </section>

      {/* Village Heads Section */}
      <section aria-labelledby="village-heads-title">
        <h2 id="village-heads-title" className="text-2xl font-semibold mb-6 text-foreground border-b pb-2">
          Village Heads
        </h2>
        {villageHeads.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {villageHeads.map((head: VillageHeadType) => (
              <Card key={head.id} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col">
                <CardHeader className="p-0">
                  <div className="relative w-full aspect-[4/3]"> {/* Adjusted aspect ratio for potentially wider images */}
                    <Image
                      src={head.imageUrl}
                      alt={`Portrait of ${head.name}`}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={head.dataAiHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4 flex-grow">
                  <CardTitle className="text-lg font-semibold text-primary">{head.name}</CardTitle>
                  <p className="text-sm text-accent">{head.title} of {head.villageName}</p>
                  {head.bio && (
                    <p className="mt-2 text-xs text-foreground line-clamp-4">
                      {head.bio}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center p-8">
            <CardContent>
              <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">No village heads listed at the moment.</p>
              <p className="text-sm text-muted-foreground">Information will be updated soon.</p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}

    