import { ArrowRight, TrendingUp, Users, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Home = () => {
  const services = [
    {
      icon: TrendingUp,
      title: "Growth Strategy",
      description:
        "I partner with founders to create tailored growth strategies that expand visibility and brand influence online. My approach blends organic marketing, audience positioning, and strategic execution — ensuring your brand grows in a way that’s sustainable, scalable, and impactful.",
    },
    {
      icon: Users,
      title: "Social Media Management",
      description:
        "I create content and strategies that grow your brand organically, building a real audience that engages and converts.",
    },
    {
      icon: BarChart3,
      title: "Community Management",
      description:
        "I nurture online communities through authentic conversations and engagement - not a community with ghost members",
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center bg-gradient-subtle overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("/assets/hero-bg.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-4 px-4 py-2 bg-accent/20 backdrop-blur-sm rounded-full border border-accent/30 animate-fade-in">
              <span className="text-accent text-sm font-medium tracking-wide">
                AVAILABLE FOR NEW PROJECTS
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in leading-tight text-white">
              Hi, I'm{" "}
              <span className="inline-block relative">
                <span className="text-accent relative z-10">Abraham Adeleke</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-accent/30 -z-0"></span>
              </span>
            </h1>
            <div className="space-y-4 mb-8">
              <p className="text-xl sm:text-2xl md:text-3xl font-semibold animate-slide-up text-white/95">
                Growth Strategist | Social Media Manager
              </p>
              <p
                className="text-xl sm:text-2xl md:text-3xl font-semibold animate-slide-up text-white/95"
                style={{ animationDelay: "0.1s" }}
              >
                Community Builder
              </p>
            </div>
            <p
              className="text-base sm:text-lg md:text-xl mb-10 max-w-2xl animate-slide-up text-white/90 leading-relaxed"
              style={{ animationDelay: "0.2s" }}
            >
              Helping founders and brands transform from being overlooked to becoming
              unforgettable through organic growth strategies.
            </p>
            <div
              className="flex flex-wrap gap-4 animate-slide-up"
              style={{ animationDelay: "0.3s" }}
            >
              <Link to="/contact">
                <Button
                  variant="hero"
                  size="lg"
                  className="text-base sm:text-lg px-8 py-6 shadow-2xl"
                >
                  Work With Me
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/projects">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-base sm:text-lg px-8 py-6 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  View Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-background relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            <div>
              <div className="inline-block mb-4 px-3 py-1 bg-primary/10 rounded-full">
                <span className="text-primary text-sm font-medium">SERVICES</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                How I Can Help You Grow
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Everything I do is rooted in organic growth because the strongest brands are
                built on real people, not fake numbers.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-l-4 border-t-4 border-accent rounded-tl-3xl"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-4 border-b-4 border-primary rounded-br-3xl"></div>
              <div className="bg-gradient-subtle p-8 rounded-2xl border border-border">
                <div className="text-4xl font-bold text-primary mb-2">100+</div>
                <p className="text-muted-foreground">
                  Followers gained organically in 6 days
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden transition-smooth hover:shadow-elegant border-border bg-card animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-16 translate-x-16 transition-transform group-hover:scale-150"></div>
                <CardContent className="p-8 relative">
                  <div className="mb-6 inline-block">
                    <div className="p-4 rounded-2xl bg-primary/10 transition-all group-hover:bg-primary/20 group-hover:scale-110">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-card-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/projects">
              <Button
                variant="default"
                size="lg"
                className="text-base px-10 py-6 shadow-elegant group"
              >
                View My Work
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-gradient-subtle relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-card/50 backdrop-blur-sm rounded-3xl border-2 border-primary/20 p-8 sm:p-12 lg:p-16 text-center shadow-2xl">
            <div className="inline-block mb-6 px-4 py-2 bg-accent/20 rounded-full">
              <span className="text-accent text-sm font-bold tracking-wide">
                LET'S WORK TOGETHER
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Ready to Transform
              <br />
              Your Brand?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Let's work together to turn your brand into something unforgettable through
              proven organic growth strategies.
            </p>
            <Link to="/contact">
              <Button
                variant="cta"
                size="lg"
                className="text-base sm:text-lg px-6 sm:px-12 py-4 sm:py-7 shadow-elegant group w-full sm:w-auto"
              >
                Start Your Growth Journey
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
