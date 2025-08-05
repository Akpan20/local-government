// src/components/polls/poll-card.tsx
"use client";

import type { Poll, PollOption } from '@/lib/data'; // Use updated Poll interface
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { BarChart, CheckCircle, AlertTriangle, UserCircle, CalendarDays, LogIn } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';
import Link from 'next/link';


interface PollCardProps {
  poll: Poll; 
  onVote: (pollId: string, optionValue: string) => void;
  isAuthenticated: boolean; // To know if user is logged in
}

export function PollCard({ poll, onVote, isAuthenticated }: PollCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | undefined>(undefined);
  const [showResults, setShowResults] = useState<boolean>(!poll.isActive); // Show results if poll is inactive
  const [hasVotedInSession, setHasVotedInSession] = useState<boolean>(false);
  const { toast } = useToast();

  useEffect(() => {
    // Poll object from props is the source of truth for isActive
    setShowResults(!poll.isActive);

    if (typeof window !== 'undefined') {
        const votedInPoll = localStorage.getItem(`voted_poll_${poll.id}`);
        // If user has already voted in this poll (either via API confirmation or session storage)
        if (votedInPoll || poll.userVotedOption) {
            setHasVotedInSession(true);
            setShowResults(true); 
        } else {
            setHasVotedInSession(false);
            setShowResults(!poll.isActive); // Reset based on actual poll status if not voted
        }
    }
  }, [poll]);


  const handleVote = () => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "You need to be logged in to cast vote.",
        variant: "destructive",
      });
      // Optionally, you could redirect here or show a login modal
      // For now, button will be disabled or show a login link
      return;
    }

    if (selectedOption && poll.isActive) { // Only allow voting if poll is active
      onVote(poll.id, selectedOption);
      if (typeof window !== 'undefined') {
        localStorage.setItem(`voted_poll_${poll.id}`, 'true');
      }
      setHasVotedInSession(true);
      setShowResults(true); 
    } else if (!selectedOption) {
       toast({
        title: "No Option Selected",
        description: "Please select an option before voting.",
        variant: "destructive",
      });
    } else if (!poll.isActive) {
        toast({
            title: "Poll Closed",
            description: "This poll is no longer active.",
            variant: "default"
        })
    }
  };

  const totalVotesForDisplay = poll.totalVotes || poll.options.reduce((sum, opt) => sum + opt.votes, 0);
  const endsAtDate = parseISO(poll.endsAt);
  const timeRemaining = poll.isActive ? `${formatDistanceToNow(endsAtDate, { addSuffix: true })}` : 'Ended';
  
  const userHasActuallyVoted = poll.userVotedOption || hasVotedInSession;


  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg">{poll.question}</CardTitle>
         <CardDescription className="text-xs text-muted-foreground flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pt-1">
            <span className="flex items-center">
                <UserCircle className="h-3.5 w-3.5 mr-1.5" />
                Poll by: {poll.author?.name || 'LGA Admin'}
            </span>
            <span className="flex items-center">
                <CalendarDays className="h-3.5 w-3.5 mr-1.5" />
                {poll.isActive ? `Ends ${timeRemaining}` : `Ended ${formatDistanceToNow(endsAtDate, { addSuffix: true })}`}
            </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {showResults || userHasActuallyVoted || !poll.isActive ? (
          <div className="space-y-3">
            {poll.options.map((option) => {
              const percentage = totalVotesForDisplay > 0 ? (option.votes / totalVotesForDisplay) * 100 : 0;
              // Determine if this option was the one voted by the user
              const isUserSelectedVote = poll.userVotedOption === option.value || (hasVotedInSession && selectedOption === option.value);
              return (
                <div key={option.value}>
                  <div className="flex justify-between mb-1 text-sm">
                    <span className={isUserSelectedVote ? "font-bold text-primary" : ""}>{option.label} {isUserSelectedVote && <CheckCircle className="inline h-4 w-4 ml-1 text-primary" />}</span>
                    <span className="font-medium">{option.votes} votes ({percentage.toFixed(1)}%)</span>
                  </div>
                  <Progress value={percentage} aria-label={`${option.label}: ${percentage.toFixed(1)}%`} className={isUserSelectedVote ? "[&>div]:bg-primary" : ""} />
                </div>
              );
            })}
            {totalVotesForDisplay > 0 && <p className="text-sm text-muted-foreground mt-4">Total Votes: {totalVotesForDisplay}</p>}
            {totalVotesForDisplay === 0 && <p className="text-sm text-muted-foreground mt-4">No votes yet.</p>}
          </div>
        ) : (
          // Voting UI: only if poll is active and user hasn't voted
          <RadioGroup value={selectedOption} onValueChange={setSelectedOption} className="space-y-2" disabled={!poll.isActive || userHasActuallyVoted || !isAuthenticated}>
            {poll.options.map((option) => (
              <div key={option.value} className={`flex items-center space-x-2 p-2 rounded-md ${poll.isActive && !userHasActuallyVoted && isAuthenticated ? "hover:bg-secondary/50 transition-colors cursor-pointer" : "opacity-70 cursor-not-allowed"}`}>
                <RadioGroupItem value={option.value} id={`${poll.id}-${option.value}`} disabled={!poll.isActive || userHasActuallyVoted || !isAuthenticated} />
                <Label htmlFor={`${poll.id}-${option.value}`} className={`${poll.isActive && !userHasActuallyVoted && isAuthenticated ? "cursor-pointer" : "cursor-not-allowed"} flex-1`}>
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        )}
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-4">
        {poll.isActive && !userHasActuallyVoted && isAuthenticated && (
          <Button 
            onClick={handleVote} 
            disabled={!selectedOption || userHasActuallyVoted || !poll.isActive} 
            className="w-full sm:w-auto bg-accent hover:bg-accent/90"
            aria-label={`Submit vote for ${poll.question}`}
            >
            Submit Vote
          </Button>
        )}
         {poll.isActive && !userHasActuallyVoted && !isAuthenticated && (
           <Button asChild className="w-full sm:w-auto">
             <Link href="/login?redirect=/polls">
               <LogIn className="mr-2 h-4 w-4" /> Login to Vote
             </Link>
           </Button>
         )}
        {userHasActuallyVoted && poll.isActive && ( 
           <div className="flex items-center text-green-600">
            <CheckCircle className="h-5 w-5 mr-2" />
            <span>Voted! Thank you.</span>
          </div>
        )}
         {!poll.isActive && (
             <div className="flex items-center text-muted-foreground">
                <AlertTriangle className="h-5 w-5 mr-2" />
                <span>Poll is closed.</span>
            </div>
         )}
        { (totalVotesForDisplay > 0 || !poll.isActive || userHasActuallyVoted) && (
          <Button
            variant="outline"
            onClick={() => setShowResults(!showResults)}
            // Disable if already showing results when poll is active & voted, or if poll is closed and results are shown
            disabled={ (userHasActuallyVoted && showResults && poll.isActive) || (!poll.isActive && showResults) } 
            className="w-full sm:w-auto"
            aria-label={showResults ? `Hide results for ${poll.question}` : `View results for ${poll.question}`}
          >
            <BarChart className="h-4 w-4 mr-2" />
            {showResults ? 'Hide Results' : 'View Results'}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

