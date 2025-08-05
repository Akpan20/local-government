// src/app/(app)/polls/page.tsx
"use client";

import type { Poll } from '@/lib/data'; 
import { PollCard } from '@/components/polls/poll-card';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Vote as VoteIcon, Loader2, PlusCircle } from 'lucide-react';
import apiClient from '@/lib/apiClient';
import { useAuth } from '@/hooks/useAuth'; 
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

// Updated Poll type to match the backend response structure (includes isActive, author, etc.)
interface DisplayPoll extends Poll {
  isActive: boolean; // This will come from the backend
}


export default function PollsPage() {
  const [polls, setPolls] = useState<DisplayPoll[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { token, user, isAdmin } = useAuth(); 
  const { toast } = useToast();

  const fetchPolls = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Pass token if user is logged in, for backend to potentially determine user's vote status
      const fetchedPolls = await apiClient<DisplayPoll[]>('/polls', { token }); 
      setPolls(fetchedPolls);
    } catch (err) {
      setError((err as Error).message || 'Failed to fetch polls.');
      console.error("Error fetching polls:", err);
    } finally {
      setIsLoading(false);
    }
  }, [token]); // Add token to dependency array

  useEffect(() => {
    fetchPolls();
  }, [fetchPolls]);

  const handleVote = async (pollId: string, optionValue: string) => {
    if (!user || !token) {
        toast({
            title: "Authentication Required",
            description: "You must be logged in to vote.",
            variant: "destructive",
        });
        // router.push('/login?redirect=/polls'); // Consider redirecting
        return;
    }
    try {
      await apiClient(`/polls/${pollId}/vote`, {
        method: 'POST',
        body: JSON.stringify({ optionValue }),
        token, 
      });
      
      fetchPolls(); 

      toast({
        title: "Vote Submitted!",
        description: "Thank you for your participation.",
      });
    } catch (err) {
      toast({
        title: "Vote Failed",
        description: (err as Error).message || "Could not submit your vote. Please try again.",
        variant: "destructive",
      });
      console.error("Error submitting vote:", err);
    }
  };
  
  const activePolls = polls.filter(poll => poll.isActive);
  const pastPolls = polls.filter(poll => !poll.isActive);

  if (isLoading) {
    return (
      <div className="space-y-8">
         <header className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Citizen Polls
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Share your opinion on important community matters.
          </p>
        </header>
        <div className="flex justify-center items-center py-10">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Citizen Polls</h1>
        <p className="text-lg text-destructive">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Citizen Polls
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Share your opinion on important community matters. Your voice helps shape our future.
        </p>
      </header>

      {isAdmin && user && (
        <div className="text-center mb-6">
          <Button asChild size="lg">
            <Link href="/admin/polls/create">
              <PlusCircle className="mr-2 h-5 w-5" /> Create New Poll
            </Link>
          </Button>
        </div>
      )}

      {activePolls.length > 0 && (
        <section aria-labelledby="active-polls-title">
          <h2 id="active-polls-title" className="text-2xl font-semibold mb-4 text-foreground border-b pb-2">Active Polls</h2>
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            {activePolls.map(poll => (
              <PollCard key={poll.id} poll={poll} onVote={handleVote} isAuthenticated={!!user}/>
            ))}
          </div>
        </section>
      )}

      {pastPolls.length > 0 && (
        <section aria-labelledby="past-polls-title">
          <h2 id="past-polls-title" className="text-2xl font-semibold mb-4 text-foreground border-b pb-2 mt-8">Past Polls</h2>
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            {pastPolls.map(poll => (
              <PollCard key={poll.id} poll={poll} onVote={handleVote} isAuthenticated={!!user} />
            ))}
          </div>
        </section>
      )}

      {polls.length === 0 && !isLoading && (
        <Card className="text-center p-8">
            <CardContent>
              <VoteIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">No polls available at the moment.</p>
              <p className="text-sm text-muted-foreground">Please check back soon to participate.</p>
            </CardContent>
          </Card>
      )}
    </div>
  );
}

