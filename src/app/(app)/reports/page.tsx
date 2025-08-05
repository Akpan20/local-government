// src/app/(app)/reports/page.tsx
"use client"

import type { Poll } from '@/lib/data'; 
import { PollReportCard } from '@/components/reports/poll-report-card';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { BarChart3, AlertTriangle, Loader2 } from 'lucide-react';
import apiClient from '@/lib/apiClient';
import { useAuth } from '@/hooks/useAuth';

interface ReportPoll extends Poll {
  isActive: boolean; 
}

export default function ReportsPage() {
  const [polls, setPolls] = useState<ReportPoll[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { token } = useAuth(); 

  const fetchPollReports = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const fetchedPolls = await apiClient<ReportPoll[]>('/polls/reports', { token }); 
      setPolls(fetchedPolls);
    } catch (err) {
      setError((err as Error).message || 'Failed to fetch poll reports.');
      console.error("Error fetching poll reports:", err);
    } finally {
      setIsLoading(false);
    }
  }, [token]);


  useEffect(() => {
    fetchPollReports();
  }, [fetchPollReports]);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <header className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Reports & Analytics
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Gathering insights from community activities and engagement...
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
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Reports & Analytics</h1>
        <p className="text-lg text-destructive">{error}</p>
      </div>
    );
  }
  
  const pollsWithVotes = polls.filter(poll => (poll.totalVotes || 0) > 0 || poll.options.some(opt => opt.votes > 0));

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Reports & Analytics
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Insights from community activities and citizen engagement.
        </p>
      </header>

      <section aria-labelledby="poll-analytics-title">
        <h2 id="poll-analytics-title" className="text-2xl font-semibold mb-4 text-foreground border-b pb-2">
          Poll Analytics
        </h2>
        {pollsWithVotes.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            {pollsWithVotes.map(poll => (
              <PollReportCard key={poll.id} poll={poll} />
            ))}
          </div>
        ) : (
          <Card className="text-center p-8 shadow-md">
            <CardContent>
              <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">No poll data available for reporting yet.</p>
              <p className="text-sm text-muted-foreground">Once citizens participate in polls, analytics will appear here.</p>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Placeholder for other types of reports */}
      <section aria-labelledby="service-engagement-title" className="mt-12">
         <h2 id="service-engagement-title" className="text-2xl font-semibold mb-4 text-foreground border-b pb-2">
          Service Engagement (Coming Soon)
        </h2>
        <Card className="text-center p-8 shadow-md">
            <CardContent>
              <AlertTriangle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">Service engagement analytics are under development.</p>
              <p className="text-sm text-muted-foreground">Check back later for insights on service usage.</p>
            </CardContent>
          </Card>
      </section>
    </div>
  );
}
