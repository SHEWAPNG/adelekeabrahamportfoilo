import { CheckCircle, TrendingUp, Users, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

const Projects = () => {
  const projects = [
    {
      title: "Onswift",
      icon: TrendingUp,
      image: "/assets/onswift.jpeg", // ✅ Now pulled from /public/assets
      description:
        "Building a freelance marketplace where hirers can get competent freelancers in minutes. I grew the account from 8-100 in 6 days.",
      highlights: ["I grew the account from 8-100 in 6 days"],
    },
    {
      title: "T3Kit",
      icon: Target,
      image: "/assets/t3kit.jpeg", // ✅ Now pulled from /public/assets
      description:
        "A Web3 solution for newbies and those lost in the space to actually learn and have a direction.",
      highlights: [
        "Moderated a Web3 space as community manager",
        "Created technical content strategy",
      ],
    },
    {
      title: "WÚRÀNÀ",
      icon: Users,
      image: "/assets/wurana.jpeg", // ✅ Now pulled from /public/assets
      description:
        "A solution created for artisans, integrating Web3 into their workflow.",
      highlights: [
        "Here, as a community manager I brought a community back to life!",
        "The community has been dead for a while and I brought it back to life through my community management strategies.",
      ],
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-gradient-subtle relative overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full">
            <span className="text-primary text-sm font-bold tracking-wide">
              PORTFOLIO
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in leading-tight">
            My Projects &<br /> Growth Results
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real results from real campaigns. Here's how I've helped brands grow
            organically.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-20">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Project Visual */}
              <div
                className={`${
                  index % 2 === 1 ? "lg:col-start-2" : ""
                } relative group`}
              >
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Card className="relative overflow-hidden border-2 border-border bg-card shadow-elegant">
                  <div className="relative h-80 overflow-hidden rounded-3xl">
                    <a
                      href={project.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full h-full"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="object-cover w-full h-full opacity-90 group-hover:scale-105 transition-transform cursor-pointer rounded-3xl"
                      />
                    </a>
                    <div className="absolute top-4 right-4 px-4 py-2 bg-accent/90 backdrop-blur-sm rounded-full">
                      <span className="text-sm font-bold text-background">
                        {project.title}
                      </span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Project Content */}
              <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                <div className="inline-block mb-4 px-3 py-1 bg-primary/10 rounded-full">
                  <span className="text-primary text-xs font-bold tracking-wide">
                    PROJECT {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                  {project.title}
                </h3>
                <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="space-y-4 mb-8">
                  {project.highlights.map((highlight, hIndex) => (
                    <div
                      key={hIndex}
                      className="flex items-start space-x-3 group/item"
                    >
                      <div className="flex-shrink-0 mt-1 p-1 bg-primary/10 rounded-full group-hover/item:bg-primary/20 transition-colors">
                        <CheckCircle className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-sm sm:text-base text-foreground leading-relaxed">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  <div className="px-4 py-2 bg-primary/5 rounded-full border border-primary/20">
                    <span className="text-sm font-medium text-primary">
                      Organic Growth
                    </span>
                  </div>
                  <div className="px-4 py-2 bg-accent/5 rounded-full border border-accent/20">
                    <span className="text-sm font-medium text-accent">
                      Community Building
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
