
// src/app/(app)/report-incident/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import apiClient from '@/lib/apiClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, FileText, AlertOctagon, Send, LogIn } from 'lucide-react';
import Link from 'next/link';


// Define report types for the dropdown statically
// These values must match the `ReportType` enum in `prisma/schema.prisma`
const reportTypes = [
  { value: "POTHOLE", label: "Pothole" },
  { value: "STREET_LIGHT_BROKEN", label: "Street Light Broken" },
  { value: "WASTE_MANAGEMENT_ISSUE", label: "Waste Management Issue" },
  { value: "PUBLIC_SAFETY_CONCERN", label: "Public Safety Concern" },
  { value: "NOISE_COMPLAINT", label: "Noise Complaint" },
  { value: "WATER_LEAK", label: "Water Leak" },
  { value: "PARK_MAINTENANCE", label: "Park Maintenance" },
  { value: "OTHER", label: "Other" },
];


export default function ReportIncidentPage() {
  const { user, token, isLoading: authLoading } = useAuth(); 
  const router = useRouter();
  const { toast } = useToast();

  const [reportType, setReportType] = useState<string>('');
  const [description, setDescription] = useState('');
  const [locationText, setLocationText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: 'Authentication Required',
        description: 'You need to be logged in to report an incident.',
        variant: 'destructive',
      });
      router.push('/login?redirect=/report-incident');
    }
  }, [authLoading, user, router, toast]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!user) {
        toast({ title: "Authentication Required", description: "Please log in to submit a report.", variant: "destructive" });
        router.push('/login?redirect=/report-incident');
        return;
    }

    if (!reportType) {
      setFormError("Please select a report type.");
      toast({ title: "Validation Error", description: "Please select a report type.", variant: "destructive" });
      return;
    }
    if (!description.trim() || description.length < 10) {
      setFormError("Description must be at least 10 characters long.");
      toast({ title: "Validation Error", description: "Description must be at least 10 characters long.", variant: "destructive" });
      return;
    }
     if (!locationText.trim() || locationText.length < 5) {
      setFormError("Location description must be at least 5 characters long.");
      toast({ title: "Validation Error", description: "Location description must be at least 5 characters long.", variant: "destructive" });
      return;
    }


    setIsSubmitting(true);

    try {
      await apiClient('/citizen-reports', {
        method: 'POST',
        body: JSON.stringify({ 
            reportType: reportType, 
            description, 
            locationText 
        }),
        token, 
      });
      toast({ 
        title: 'Report Submitted!', 
        description: 'Thank you for helping improve our community. Your report has been received.' 
      });
      // Reset form or redirect
      setReportType('');
      setDescription('');
      setLocationText('');
      // router.push('/'); // Optionally redirect
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to submit report. Please try again.';
      setFormError(errorMessage);
      toast({ title: 'Submission Failed', description: errorMessage, variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (authLoading) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>;
  }

  if (!user && !authLoading) {
     // This should be caught by useEffect, but as a fallback for rendering:
    return (
        <div className="space-y-8 text-center">
            <AlertOctagon className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Report an Incident
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
            Please log in to report an incident and help us improve our community.
            </p>
            <Button asChild size="lg" className="mt-6">
                <Link href="/login?redirect=/report-incident">
                    <LogIn className="mr-2 h-5 w-5" /> Login to Report
                </Link>
            </Button>
      </div>
    );
  }


  return (
    <div className="space-y-8">
      <header className="text-center">
        <AlertOctagon className="h-12 w-12 text-primary mx-auto mb-4" />
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Report an Incident
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Help us identify and address issues in our community.
        </p>
      </header>
      
      <Card className="max-w-2xl mx-auto shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Submit a Report</CardTitle>
          <CardDescription>
            Use this form to report non-emergency issues such as potholes, broken streetlights, waste management concerns, etc. 
            For emergencies, please dial the appropriate emergency services.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="reportType" className="text-base">Type of Incident</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger id="reportType" className="w-full">
                  <SelectValue placeholder="Select incident type" />
                </SelectTrigger>
                <SelectContent>
                  {reportTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-base">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide a detailed description of the incident..."
                required
                rows={5}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="locationText" className="text-base">Location</Label>
              <Input
                id="locationText"
                value={locationText}
                onChange={(e) => setLocationText(e.target.value)}
                placeholder="e.g., Near the main market, opposite the primary school on XYZ street."
                required
              />
               <p className="text-xs text-muted-foreground">
                Please be as specific as possible with the location.
              </p>
            </div>
            
            {/* Placeholder for future image upload or map integration */}
            {/* 
            <div className="space-y-2">
              <Label htmlFor="image" className="text-base">Upload Photo (Optional)</Label>
              <Input id="image" type="file" />
            </div> 
            */}

            {formError && <p className="text-sm text-destructive">{formError}</p>}
            
            <Button type="submit" className="w-full" disabled={isSubmitting || !user}>
              {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
              Submit Report
            </Button>
          </form>
        </CardContent>
         <CardFooter>
          <p className="text-xs text-muted-foreground">
            Your report will be reviewed by the relevant department. Thank you for your contribution.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

