'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      title: "E-Commerce Fashion Store",
      description: "A modern e-commerce platform for a fashion retailer with product catalog, shopping cart, and secure checkout.",
      category: "E-Commerce",
      technologies: ["Next.js", "MongoDB", "Stripe", "Tailwind CSS"],
      color: "from-blue-500 to-purple-500"
    },
    {
      title: "Restaurant Booking System",
      description: "Online reservation system with table management, menu display, and customer reviews.",
      category: "Web Application",
      technologies: ["React", "Node.js", "PostgreSQL", "Express"],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Corporate Business Website",
      description: "Professional corporate website with service showcase, team profiles, and contact forms.",
      category: "Web Design",
      technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
      color: "from-green-500 to-teal-500"
    },
    {
      title: "Real Estate Portal",
      description: "Property listing platform with advanced search, filters, and virtual tours.",
      category: "Web Application",
      technologies: ["React", "Firebase", "Google Maps API", "Material UI"],
      color: "from-pink-500 to-rose-500"
    },
    {
      title: "Healthcare Appointment System",
      description: "Online appointment booking system for healthcare providers with patient management.",
      category: "Web Application",
      technologies: ["Next.js", "MongoDB", "Socket.io", "Chart.js"],
      color: "from-cyan-500 to-blue-500"
    },
    {
      title: "Educational Learning Platform",
      description: "E-learning platform with course management, video streaming, and progress tracking.",
      category: "Web Application",
      technologies: ["React", "Node.js", "AWS", "Redis"],
      color: "from-indigo-500 to-purple-500"
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-heading">Our Portfolio</h1>
            <p className="text-xl text-blue-100">
              Explore some of the successful projects we've delivered for our clients across various industries
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl overflow-hidden group">
                {/* Project Image Placeholder */}
                <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                  <div className="relative z-10 text-white">
                    <div className="w-16 h-16 border-4 border-white rounded-lg rotate-12 group-hover:rotate-0 transition-transform duration-300"></div>
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="h-5 w-5 text-white" />
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="mb-3">
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                      {project.category}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold mb-2 font-heading">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-primary font-heading">Our Impact</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-heading">100+</div>
                <div className="text-sm md:text-base text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-secondary mb-2 font-heading">50+</div>
                <div className="text-sm md:text-base text-muted-foreground">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-heading">15+</div>
                <div className="text-sm md:text-base text-muted-foreground">Industries Served</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-secondary mb-2 font-heading">98%</div>
                <div className="text-sm md:text-base text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">Want to See Your Project Here?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Let's work together to create something amazing for your business
          </p>
          <a href="/contact">
            <button className="bg-white text-primary hover:bg-blue-50 text-lg px-8 py-4 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 font-semibold">
              Start Your Project
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
