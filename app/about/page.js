'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Users, Award, Lightbulb, Heart } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We stay ahead of the curve with the latest technologies and best practices."
    },
    {
      icon: Heart,
      title: "Client-Focused",
      description: "Your success is our success. We prioritize your needs and goals."
    },
    {
      icon: Award,
      title: "Quality",
      description: "We deliver excellence in every project, no matter the size."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with you throughout the entire development process."
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-heading">About Shreeja Digital Technology</h1>
            <p className="text-xl text-blue-100">
              We are a dedicated team of professionals passionate about helping businesses succeed in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="border-2 border-primary/20 hover:border-primary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-4 font-heading text-primary">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To empower businesses by providing innovative, custom digital solutions that transform their offline operations into thriving online presences. We are committed to delivering exceptional quality, fostering long-term partnerships, and helping our clients achieve sustainable growth in the digital landscape.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/20 hover:border-secondary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-secondary" />
                </div>
                <h2 className="text-2xl font-bold mb-4 font-heading text-secondary">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To become the leading digital transformation partner for businesses across industries, recognized for our expertise, innovation, and unwavering commitment to client success. We envision a future where every business, regardless of size, can harness the power of digital technology to reach their full potential.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-primary font-heading">Our Story</h2>
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Shreeja Digital Technology was founded with a simple yet powerful vision: to help businesses transition from traditional offline operations to successful online ventures. We recognized that many businesses were struggling to establish their digital presence, and we knew we could help.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Over the years, we've grown from a small startup to a trusted partner for businesses across various industries. Our team of skilled developers, designers, and digital strategists has successfully delivered over 100 projects, helping our clients increase their reach, streamline their operations, and boost their revenue.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Today, we continue to innovate and adapt to the ever-changing digital landscape, always putting our clients' needs first. Our expertise spans web design, web application development, e-commerce solutions, and comprehensive digital transformation services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 font-heading">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center font-heading">Why Choose Us?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-xl font-semibold mb-3 font-heading">Experienced Team</h3>
                <p className="text-blue-100">
                  Our team consists of skilled professionals with years of experience in web development, design, and digital strategy.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-xl font-semibold mb-3 font-heading">Custom Solutions</h3>
                <p className="text-blue-100">
                  We don't believe in one-size-fits-all. Every solution is tailored to your specific business needs and goals.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-xl font-semibold mb-3 font-heading">Ongoing Support</h3>
                <p className="text-blue-100">
                  We're here for you even after project completion, providing maintenance, updates, and support whenever you need it.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-xl font-semibold mb-3 font-heading">Proven Track Record</h3>
                <p className="text-blue-100">
                  With over 100 successful projects and 50+ satisfied clients, we have a proven track record of delivering results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
