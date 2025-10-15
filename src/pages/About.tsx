import { CheckCircle, Target, Users, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Organic Growth Focus",
      description:
        "I believe the strongest brands are built on real people, not fake numbers. Every strategy is designed for sustainable, authentic growth.",
    },
    {
      icon: Users,
      title: "Community First",
      description:
        "Building genuine connections and engaged communities that convert followers into loyal customers and brand advocates.",
    },
    {
      icon: TrendingUp,
      title: "Data-Driven Results",
      description:
        "Every campaign is backed by data and metrics. I track what matters and optimize for real business outcomes.",
    },
  ];

  const achievements = [
    "Helped founders grow from 8 to 100+ followers in 6 days organically",
    "Managed social media for multiple successful startups",
    "Built engaged communities across various platforms",
    "Developed growth strategies that scale with businesses",
  ];

  return (
    <div className="pt-16">
      {/* ================= Hero Section ================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-subtle">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          {/* ✅ Hero Image now served from public/assets */}
          <img
            src="/assets/abrahamPhoto.jpeg"
            alt="Abraham Adeleke"
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover shadow-lg mb-6 sm:mb-8 border-4 border-primary/20"
          />

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 animate-fade-in">
            About Abraham Adeleke
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground mb-8 sm:mb-12 max-w-2xl">
            I’m Abraham Adeleke, a growth strategist, social media manager, and
            community builder. I specialize in helping founders and brands
            transform from being overlooked to becoming unforgettable.
            <br />
            <br />
            My work goes beyond just posting content — I design strategies that
            connect with people, foster loyal communities, and position brands
            where their audience can’t ignore them. For me, social media isn’t
            just about numbers; it’s about visibility that drives real
            opportunities.
            <br />
            <br />
            What drives me is seeing a project go from “no one knows us” to
            “everyone is talking about us.” That transformation is why I do what
            I do. Everything I do is rooted in organic growth because the
            strongest brands are built on real people, not fake numbers.
          </p>
        </div>
      </section>

      {/* ================= Biography Section ================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">
                My Story
              </h2>
            </div>

            <div className="bg-card p-6 sm:p-8 rounded-lg shadow-elegant border border-border animate-fade-in">
              <p className="text-base sm:text-lg text-card-foreground leading-relaxed mb-4 sm:mb-6">
                I'm Abraham Adeleke, a growth strategist, social media manager,
                and community builder. I specialize in helping founders and
                brands transform from being overlooked to becoming
                unforgettable.
              </p>

              <p className="text-base sm:text-lg text-card-foreground leading-relaxed mb-4 sm:mb-6">
                Everything I do is rooted in organic growth because the
                strongest brands are built on real people, not fake numbers. In
                today's digital landscape, authenticity isn't just a buzzword —
                it's the foundation of sustainable business growth.
              </p>

              <p className="text-base sm:text-lg text-card-foreground leading-relaxed">
                Through strategic content creation, community building, and
                data-driven optimization, I help businesses build genuine
                connections with their audience that translate into real
                business results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Values Section ================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
              My Approach
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              These core principles guide every strategy I develop and campaign
              I execute.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="transition-smooth hover:shadow-elegant hover:-translate-y-2 border-border bg-card animate-fade-in"
              >
                <CardContent className="p-6 sm:p-8 text-center">
                  <div className="mb-4 sm:mb-6 flex justify-center">
                    <div className="p-3 sm:p-4 rounded-full bg-primary/10 transition-smooth hover:bg-primary/20">
                      <value.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-card-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Achievements Section ================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">
              Key Achievements
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground px-4">
              Some highlights from my journey helping brands grow authentically.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-4 rounded-lg bg-card border border-border transition-smooth hover:shadow-elegant animate-fade-in"
              >
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-0.5 sm:mt-1" />
                <p className="text-sm sm:text-base text-foreground leading-relaxed">
                  {achievement}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

