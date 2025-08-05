
"use client"

import type { Poll } from "@/lib/data"; // Ensure Poll type includes isActive
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from "recharts";
import { TrendingUp, UserCircle, CalendarDays } from "lucide-react";
import { formatDistanceToNow, parseISO } from 'date-fns';


interface PollReportCardProps {
  poll: Poll & { isActive: boolean }; // Ensure isActive is part of the prop type
}

const chartConfig = {
  votes: {
    label: "Votes",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function PollReportCard({ poll }: PollReportCardProps) {
  const chartData = poll.options.map(option => ({
    name: option.label,
    votes: option.votes,
  }));

  const totalVotes = poll.totalVotes || poll.options.reduce((sum, opt) => sum + opt.votes, 0);
  const endsAtDate = parseISO(poll.endsAt);

  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-lg">{poll.question}</CardTitle>
        <CardDescription className="text-xs text-muted-foreground flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pt-1">
            <span className="flex items-center">
                <UserCircle className="h-3.5 w-3.5 mr-1.5" />
                Poll by: {poll.author?.name || 'LGA Admin'}
            </span>
            <span className="flex items-center">
                <CalendarDays className="h-3.5 w-3.5 mr-1.5" />
                {poll.isActive ? `Active - Ends ${formatDistanceToNow(endsAtDate, { addSuffix: true })}` : `Ended ${formatDistanceToNow(endsAtDate, { addSuffix: true })}`}
            </span>
        </CardDescription>
         <CardDescription className="pt-1">
           Results based on {totalVotes} total votes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <RechartsBarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{
              left: 10, 
              right: 40, 
            }}
          >
            <CartesianGrid horizontal={false} />
            <XAxis type="number" dataKey="votes" hide/>
            <YAxis
              dataKey="name"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.length > 25 ? `${value.substring(0,25)}...` : value} 
              width={150} 
            />
            <Tooltip
              cursor={{ fill: "hsl(var(--muted))" }}
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />
            <Bar dataKey="votes" fill="var(--color-votes)" radius={4}>
               <LabelList
                dataKey="votes"
                position="right"
                offset={8}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </RechartsBarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Total Votes: {totalVotes}
          <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          {!poll.isActive && "This poll is now closed."}
          {poll.isActive && "This poll is currently active."}
        </div>
      </CardFooter>
    </Card>
  );
}
