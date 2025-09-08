"use client";

import { visualizeDataEffectively } from "@/ai/flows/visualize-data-effectively";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Lightbulb, Loader2 } from "lucide-react";
import { useState, useTransition, type FormEvent } from "react";

type Suggestion = {
  visualizationSuggestions: string[];
  reasoning: string;
};

export function DataVizSuggester() {
  const [isPending, startTransition] = useTransition();
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const { toast } = useToast();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as {
      dataDescription: string;
      dataType: string;
      dataContext: string;
    };

    if (!data.dataDescription || !data.dataType || !data.dataContext) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please fill out all fields to get a suggestion.",
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await visualizeDataEffectively(data);
        setSuggestion(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not get visualization suggestion.",
        });
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Lightbulb />
          AI Data Visualization Suggester
        </CardTitle>
        <CardDescription>
          Describe your data, and our AI will suggest the best way to visualize
          it.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="data-description">Data Description</Label>
            <Textarea
              id="data-description"
              name="dataDescription"
              placeholder="e.g., Monthly sales figures for different product categories."
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="data-type">Data Type</Label>
              <Select name="dataType" required>
                <SelectTrigger id="data-type">
                  <SelectValue placeholder="Select data type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="numerical">Numerical</SelectItem>
                  <SelectItem value="categorical">Categorical</SelectItem>
                  <SelectItem value="time series">Time Series</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="data-context">Data Context/Goal</Label>
              <Input
                id="data-context"
                name="dataContext"
                placeholder="e.g., To identify the top-selling category."
                required
              />
            </div>
          </div>
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Get Suggestions
          </Button>
        </form>

        {isPending && (
          <div className="mt-6 space-y-4">
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-muted rounded w-1/4"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
            </div>
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-muted rounded w-1/4"></div>
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-2/3"></div>
            </div>
          </div>
        )}

        {suggestion && !isPending && (
          <div className="mt-6 space-y-4 rounded-lg border bg-card p-4">
            <div>
              <h4 className="font-semibold">Suggestions:</h4>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                {suggestion.visualizationSuggestions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Reasoning:</h4>
              <p className="text-sm mt-2 text-muted-foreground">
                {suggestion.reasoning}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
