import { useState } from "react";
import Hero from "@/components/Hero";
import AnalysisInput from "@/components/AnalysisInput";
import ResultsDisplay from "@/components/ResultsDisplay";

export type Comment = {
  id: string;
  text: string;
  sentiment: "positive" | "negative";
  confidence: number;
};

const Index = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Modified handleAnalyze to accept postId directly
  const handleAnalyze = async (postId: string, accessToken: string) => {
    setIsAnalyzing(true);
    setError(null);
    setComments([]);

    try {
      const response = await fetch(import.meta.env.VITE_API_URL + "/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Send postId and accessToken in the request body
        body: JSON.stringify({ post_id: postId, accessToken: accessToken }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to analyze sentiment.");
      }

      const data: Comment[] = await response.json();
      setComments(data);
    } catch (err: any) {
      console.error("Analysis error:", err);
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <AnalysisInput onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        {error && (
          <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}
        {comments.length > 0 && <ResultsDisplay comments={comments} />}
      </main>
    </div>
  );
};

export default Index;
