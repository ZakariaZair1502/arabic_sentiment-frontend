import { Comment } from "@/pages/Index";
import CommentCard from "./CommentCard";
import { Card } from "@/components/ui/card";
import { Smile, Frown } from "lucide-react";

interface ResultsDisplayProps {
  comments: Comment[];
}

const ResultsDisplay = ({ comments }: ResultsDisplayProps) => {
  const positiveCount = comments.filter(c => c.sentiment === "positive").length;
  const negativeCount = comments.filter(c => c.sentiment === "negative").length;
  const positivePercentage = Math.round((positiveCount / comments.length) * 100);

  return (
    <div className="mt-12 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">Analysis Results</h2>
        <p className="text-muted-foreground">Found {comments.length} comments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-card shadow-[var(--shadow-card)] border-border">
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-foreground">{comments.length}</div>
            <div className="text-sm text-muted-foreground">Total Comments</div>
          </div>
        </Card>

        <Card className="p-6 bg-[hsl(var(--positive-bg))] shadow-[var(--shadow-card)] border-[hsl(var(--positive-light))]">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2">
              <Smile className="w-6 h-6 text-[hsl(var(--positive))]" />
              <div className="text-3xl font-bold text-[hsl(var(--positive))]">{positiveCount}</div>
            </div>
            <div className="text-sm text-[hsl(var(--positive))] font-medium">Positive ({positivePercentage}%)</div>
          </div>
        </Card>

        <Card className="p-6 bg-[hsl(var(--negative-bg))] shadow-[var(--shadow-card)] border-[hsl(var(--negative-light))]">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2">
              <Frown className="w-6 h-6 text-[hsl(var(--negative))]" />
              <div className="text-3xl font-bold text-[hsl(var(--negative))]">{negativeCount}</div>
            </div>
            <div className="text-sm text-[hsl(var(--negative))] font-medium">Negative ({100 - positivePercentage}%)</div>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground">Analyzed Comments</h3>
        <div className="grid gap-4">
          {comments.map((comment, index) => (
            <CommentCard 
              key={comment.id} 
              comment={comment} 
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
