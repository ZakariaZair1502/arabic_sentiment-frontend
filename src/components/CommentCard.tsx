import { Comment } from "@/pages/Index";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp, ThumbsDown } from "lucide-react";

interface CommentCardProps {
  comment: Comment;
  index: number;
}

const CommentCard = ({ comment, index }: CommentCardProps) => {
  const isPositive = comment.sentiment === "positive";
  const delay = index * 100;

  return (
    <Card 
      className="p-6 shadow-[var(--shadow-card)] border-border hover:shadow-[var(--shadow-elevated)] transition-all duration-300 animate-in fade-in slide-in-from-bottom-2"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="flex-1 space-y-3">
          <p className="text-foreground text-lg leading-relaxed" dir="rtl">
            {comment.text}
          </p>
          
          <div className="flex items-center space-x-3">
            <Badge 
              variant={isPositive ? "default" : "destructive"}
              className={isPositive 
                ? "bg-[hsl(var(--positive))] hover:bg-[hsl(var(--positive-light))] text-white" 
                : "bg-[hsl(var(--negative))] hover:bg-[hsl(var(--negative-light))] text-white"
              }
            >
              {isPositive ? (
                <>
                  <ThumbsUp className="w-3 h-3 mr-1" />
                  Positive
                </>
              ) : (
                <>
                  <ThumbsDown className="w-3 h-3 mr-1" />
                  Negative
                </>
              )}
            </Badge>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Confidence:</span>
              <div className="flex items-center space-x-1">
                <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${
                      isPositive ? "bg-[hsl(var(--positive))]" : "bg-[hsl(var(--negative))]"
                    }`}
                    style={{ 
                      width: `${comment.confidence * 100}%`,
                      transitionDelay: `${delay + 300}ms`
                    }}
                  />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {Math.round(comment.confidence * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default CommentCard;
