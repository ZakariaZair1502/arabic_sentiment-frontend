import { Brain, MessageSquare, TrendingUp } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[hsl(217,91%,97%)] to-background py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center space-x-2 bg-primary/10 px-4 py-2 rounded-full">
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Sentiment Analysis</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
            Arabic Facebook Comments
            <br />
            <span className="bg-gradient-to-r from-primary to-[hsl(217,91%,75%)] bg-clip-text text-transparent">
              Sentiment Analyzer
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Automatically extract and classify Facebook comments in Arabic as positive or negative 
            using advanced natural language processing techniques.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 pt-8">
            <div className="flex items-center space-x-3 bg-card px-6 py-4 rounded-xl shadow-[var(--shadow-card)]">
              <MessageSquare className="w-6 h-6 text-primary" />
              <div className="text-left">
                <div className="text-2xl font-bold text-foreground">Arabic NLP</div>
                <div className="text-sm text-muted-foreground">Native Support</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 bg-card px-6 py-4 rounded-xl shadow-[var(--shadow-card)]">
              <TrendingUp className="w-6 h-6 text-primary" />
              <div className="text-left">
                <div className="text-2xl font-bold text-foreground">High Accuracy</div>
                <div className="text-sm text-muted-foreground">90%+ Precision</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[hsl(217,91%,75%)]/20 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;
