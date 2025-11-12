import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea"; // Keeping Textarea for multi-line inputs if desired, or can switch to Input for single line.
import { Input } from "@/components/ui/input"; // Assuming you have a standard Input component
import { Card } from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";

interface AnalysisInputProps {
  onAnalyze: (postId: string, accessToken: string) => void; // Modified to accept postId directly
  isAnalyzing: boolean;
}

const AnalysisInput = ({ onAnalyze, isAnalyzing }: AnalysisInputProps) => {
  const [postId, setPostId] = useState(""); // State for Post ID
  const [accessToken, setAccessToken] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (postId.trim() && accessToken.trim()) { // Both are now required
      onAnalyze(postId.trim(), accessToken.trim());
    }
  };

  return (
    <Card className="p-6 md:p-8 shadow-[var(--shadow-elevated)] border-border">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="postId" className="block text-sm font-medium text-foreground mb-2">
            Facebook Post ID
          </label>
          <Input // Using Input component for single-line ID
            id="postId"
            placeholder="e.g., 349274028262787_122097446342343392 or 1234567890"
            value={postId}
            onChange={(e) => setPostId(e.target.value)}
            className="bg-background border-border text-foreground placeholder:text-muted-foreground"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Provide the numerical Facebook Post ID (e.g., `page_id_post_id` format).
            Get this ID from the {" "}
            <a href="https://developers.facebook.com/tools/explorer/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Facebook Graph API Explorer</a>.
          </p>
        </div>
        
        <div>
          <label htmlFor="accessToken" className="block text-sm font-medium text-foreground mb-2">
            Facebook Page Access Token
          </label>
          <Textarea // Keeping Textarea for potentially long access tokens
            id="accessToken"
            placeholder="Paste your Facebook Access Token here..."
            value={accessToken}
            onChange={(e) => setAccessToken(e.target.value)}
            className="min-h-[80px] resize-none bg-background border-border text-foreground placeholder:text-muted-foreground"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Get your Access Token from the {" "}
            <a href="https://developers.facebook.com/tools/explorer/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Facebook Graph API Explorer</a>.
            Ensure it has necessary permissions (e.g., `pages_read_engagement` for public page posts).
          </p>
        </div>

        <Button
          type="submit"
          disabled={isAnalyzing || !postId.trim() || !accessToken.trim()} // Both are now required
          className="w-full bg-gradient-to-r from-primary to-[hsl(217,91%,75%)] hover:opacity-90 transition-opacity"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Analyze Sentiment
            </>
          )}
        </Button>
      </form>
    </Card>
  );
};

export default AnalysisInput;
