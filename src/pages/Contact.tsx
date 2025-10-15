import { useState, useRef } from "react";
import { Send, MessageCircle, Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import emailjs from "emailjs-com";

const Contact = () => {
  // ✅ Updated keys to match input names
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: ""
  });

  // ✅ Typed useRef
  const form = useRef<HTMLFormElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // ✅ Typed handleSubmit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!form.current) return;

    emailjs.sendForm(
      "service_zd0hfcm",    // your EmailJS Service ID
      "template_eoxgeza",   // your EmailJS Template ID
      form.current,         
      "EQ9AAOo9tOM5aGEGg"  // your Public Key
    )
      .then((result) => {
        console.log("Message sent successfully:", result.text);
        toast({
          title: "Message sent successfully!",
          description: "Thank you for reaching out. I'll get back to you within 24 hours.",
        });
        setFormData({ from_name: "", from_email: "", message: "" });
      })
      .catch((error) => {
        console.error("Error sending message:", error.text);
        toast({
          title: "Message failed!",
          description: "Please try again later or contact me directly.",
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const socialLinks = [
    {
      name: "Telegram",
      icon: MessageCircle,
      url: "https://t.me/+lL1ooMNpv81hNWFk",
      description: "Join my community"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/abraham-adeleke-b59b4036b/overlay/about-this-profile/",
      description: "Professional network"
    },
  ];

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "adelekeabrahamamw8087@gmail.com",
      description: "For project inquiries"
    },
    {
      icon: Phone,
      title: "Response Time",
      value: "Within 24 hours",
      description: "I'll get back to you quickly"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-gradient-subtle relative overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-accent/10 rounded-full">
            <span className="text-accent text-sm font-bold tracking-wide">GET IN TOUCH</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in leading-tight">
            Let's Work<br />Together
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Ready to transform your brand from overlooked to unforgettable? Let's discuss your growth strategy.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Contact Info & Social */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact Information */}
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-foreground mb-6">Direct Contact</h2>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="group relative">
                      <div className="absolute -inset-2 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative flex items-start space-x-4 p-5 rounded-xl bg-card border border-border transition-all group-hover:border-primary/30">
                        <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <info.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-foreground mb-1">{info.title}</div>
                          <div className="text-primary font-medium mb-1">{info.value}</div>
                          <div className="text-sm text-muted-foreground">{info.description}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <h3 className="text-xl font-bold text-foreground mb-6">Connect Socially</h3>
                <div className="space-y-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center space-x-4 p-4 rounded-xl border-2 border-border hover:border-primary/30 bg-card hover:shadow-lg transition-all"
                    >
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <social.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-foreground">{social.name}</div>
                        <div className="text-sm text-muted-foreground">{social.description}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Response Card */}
              <Card className="border-2 border-accent/30 bg-gradient-to-br from-accent/5 to-primary/5 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="p-2 rounded-lg bg-accent/20">
                      <Send className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">24-Hour Response</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    I respond to all inquiries within 24 hours. For urgent projects, reach out via Telegram for faster communication.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <Card className="shadow-2xl border-2 border-border bg-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <CardHeader className="pb-6 space-y-2">
                  <div className="inline-block w-fit px-3 py-1 bg-primary/10 rounded-full mb-2">
                    <span className="text-primary text-xs font-bold">SEND MESSAGE</span>
                  </div>
                  <CardTitle className="text-3xl font-bold text-card-foreground">Start a Conversation</CardTitle>
                  <p className="text-base text-muted-foreground">
                    Tell me about your project and goals. I'll get back to you with a personalized growth strategy.
                  </p>
                </CardHeader>
                <CardContent>
                  <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="from_name" className="text-base font-semibold">Your Name</Label>
                      <Input
                        id="from_name"
                        name="from_name"
                        value={formData.from_name}
                        onChange={handleChange}
                        placeholder="Abraham Adeleke"
                        className="h-12 text-base"
                        required
                      />

                      <Label htmlFor="from_email" className="text-base font-semibold">Email Address</Label>
                      <Input
                        id="from_email"
                        name="from_email"
                        type="email"
                        value={formData.from_email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="h-12 text-base"
                        required
                      />
                    </div>

                    <Label htmlFor="message" className="text-base font-semibold">Your Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your brand, your goals, and what success looks like for you..."
                      rows={7}
                      className="text-base resize-none"
                      required
                    />

                    <Button
                      type="submit"
                      variant="cta"
                      size="lg"
                      className="w-full h-14 text-lg group"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                      <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* Ready to Start Growing CTA */}
      <section className="py-20 sm:py-24 lg:py-32 bg-gradient-subtle relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="bg-card/50 backdrop-blur-sm rounded-3xl border-2 border-primary/20 p-10 sm:p-14 shadow-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Ready to Start Growing?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Every successful brand started with a single conversation. Let's make yours the next success story.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://t.me/+lL1ooMNpv81hNWFk" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="hero" size="lg" className="w-full sm:w-auto text-lg px-10 py-7 group">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Join Telegram
                </Button>
              </a>
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-10 py-7 border-2 hover:border-primary/50">
                Schedule Call
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
