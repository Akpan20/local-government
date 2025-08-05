// src/app/(app)/admin/polls/create/page.tsx
"use client";

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import apiClient from '@/lib/apiClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea'; // For question
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Trash2, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface PollOptionInput {
  label: string;
}

export default function CreatePollPage() {
  const { token, isAdmin, isLoading: authLoading, user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState<PollOptionInput[]>([{ label: '' }, { label: '' }]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirect if not admin or still loading auth state
  useEffect(() => {
    if (!authLoading && !isAdmin) {
      toast({ title: 'Access Denied', description: 'You must be an admin to create polls.', variant: 'destructive' });
      router.push('/polls'); // Or to home/login
    }
  }, [authLoading, isAdmin, router, toast]);


  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index].label = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    if (options.length < 10) { // Limit number of options
      setOptions([...options, { label: '' }]);
    } else {
      toast({ title: 'Option Limit Reached', description: 'You can add a maximum of 10 options.', variant: 'default' });
    }
  };

  const removeOption = (index: number) => {
    if (options.length > 2) { // Minimum 2 options
      const newOptions = options.filter((_, i) => i !== index);
      setOptions(newOptions);
    } else {
       toast({ title: 'Minimum Options Required', description: 'A poll must have at least 2 options.', variant: 'default' });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isAdmin) {
      toast({ title: 'Unauthorized', description: 'Only admins can create polls.', variant: 'destructive' });
      return;
    }
    if (!question.trim()) {
      setError("Poll question cannot be empty.");
      toast({ title: 'Validation Error', description: 'Poll question cannot be empty.', variant: 'destructive' });
      return;
    }
    if (options.some(opt => !opt.label.trim())) {
      setError("All option labels must be filled.");
      toast({ title: 'Validation Error', description: 'All option labels must be filled.', variant: 'destructive' });
      return;
    }
    if (options.length < 2) {
      setError("A poll must have at least two options.");
      toast({ title: 'Validation Error', description: 'A poll must have at least two options.', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await apiClient('/polls', {
        method: 'POST',
        body: JSON.stringify({ question, options: options.map(o => ({label: o.label})) }),
        token,
      });
      toast({ title: 'Poll Created!', description: 'Your poll has been successfully created and will run for 7 days.' });
      router.push('/polls');
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to create poll. Please try again.';
      setError(errorMessage);
      toast({ title: 'Creation Failed', description: errorMessage, variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (authLoading) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>;
  }
  if (!isAdmin && !authLoading) {
     // This should be caught by useEffect, but as a fallback:
    return <div className="text-center p-8">Access Denied. You are not an admin.</div>
  }


  return (
    <div className="space-y-6">
       <Button variant="outline" asChild className="mb-2">
        <Link href="/polls">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Polls
        </Link>
      </Button>
      <Card className="max-w-2xl mx-auto shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Create New Poll</CardTitle>
          <CardDescription>Craft a new poll for the community. Polls will be active for 7 days.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="question" className="text-base">Poll Question</Label>
              <Textarea
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g., What should be our next community project?"
                required
                rows={3}
              />
            </div>

            <div className="space-y-3">
              <Label className="text-base">Options (Minimum 2)</Label>
              {options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    type="text"
                    value={option.label}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    required
                    className="flex-grow"
                  />
                  {options.length > 2 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeOption(index)}
                      aria-label="Remove option"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
              ))}
              {options.length < 10 && 
                <Button type="button" variant="outline" onClick={addOption} className="mt-2 text-sm">
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Option
                </Button>
              }
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}
            
            <Button type="submit" className="w-full" disabled={isSubmitting || !isAdmin}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Poll
            </Button>
          </form>
        </CardContent>
         <CardFooter>
          <p className="text-xs text-muted-foreground">
            Polls created will be active for 7 days. Ensure your question and options are clear and concise.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
