import { TrendingUp, Users, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Testimonials = () => {
  const stats = [
    {
      icon: TrendingUp,
      number: "300%+",
      label: "Average Growth Rate",
      description: "Across all client campaigns",
    },
    {
      icon: Users,
      number: "50K+",
      label: "Community Members",
      description: "Built across platforms",
    },
    {
      icon: Calendar,
      number: "2+ Years",
      label: "Average Retention",
      description: "Client partnership duration",
    },
  ];

  const caseStudy = {
    title: "Featured Success Story",
    client: "Anonymous Founder",
    challenge: "Starting from zero social media presence",
    solution:
      "Implemented organic growth strategy focused on authentic content and community engagement",
    results: [
      { metric: "Followers", before: "8", after: "100+", timeframe: "6 days" },
      {
        metric: "Engagement Rate",
        before: "0%",
        after: "45%",
        timeframe: "1 week",
      },
      { metric: "Qualified Leads", before: "0", after: "25", timeframe: "2 weeks" },
    ],
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-gradient-subtle relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-accent/10 rounded-full">
            <span className="text-accent text-sm font-bold tracking-wide">
              FEATURED CASE STUDY
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Growth That Speaks for Itself
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real results achieved through authenticity, consistency, and strategy.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-20 bg-background relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative text-center p-8 bg-card rounded-2xl border border-border transition-all group-hover:border-primary/30">
                  <div className="inline-flex mb-4 p-4 rounded-2xl bg-primary/10 transition-all group-hover:bg-primary/20 group-hover:scale-110">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-4xl font-bold text-foreground mb-2">{stat.number}</div>
                  <div className="text-lg font-semibold text-foreground mb-2">
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-elegant border-border bg-card animate-fade-in">
            <CardContent className="p-6 sm:p-8">
              <div className="text-center mb-6 sm:mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-card-foreground mb-2">
                  {caseStudy.title}
                </h2>
                <p className="text-primary font-semibold text-sm sm:text-base">
                  {caseStudy.client}
                </p>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-card-foreground mb-2">
                    Challenge:
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {caseStudy.challenge}
                  </p>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-card-foreground mb-2">
                    Solution:
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {caseStudy.solution}
                  </p>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-card-foreground mb-3 sm:mb-4">
                    Results:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    {caseStudy.results.map((result, index) => (
                      <div
                        key={index}
                        className="text-center p-3 sm:p-4 bg-accent/50 rounded-lg transition-smooth hover:bg-accent/70"
                      >
                        <div className="text-xs sm:text-sm font-medium text-foreground mb-2">
                          {result.metric}
                        </div>
                        <div className="flex items-center justify-center space-x-1 sm:space-x-2 mb-1">
                          <span className="text-xs sm:text-sm text-muted-foreground">
                            {result.before}
                          </span>
                          <span className="text-primary text-sm sm:text-base">→</span>
                          <span className="text-sm sm:text-base text-primary font-bold">
                            {result.after}
                          </span>
                        </div>
                        <div className="text-[10px] sm:text-xs text-muted-foreground">
                          in {result.timeframe}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
