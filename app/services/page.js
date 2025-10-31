'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Monitor, Code2, ShoppingCart, TrendingUp, Smartphone, Database, Cloud, Lock, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Monitor,
      title: "Professional Web Design",
      description: "Create stunning, user-friendly websites that captivate your audience and represent your brand perfectly.",
      features: [
        "Modern, responsive design",
        "User experience optimization",
        "Brand identity integration",
        "Mobile-first approach",
        "SEO-friendly structure"
      ]
    },
    {
      icon: Code2,
      title: "Web App Development",
      description: "Build powerful, scalable web applications tailored to your business requirements using cutting-edge technology.",
      features: [
        "Custom functionality",
        "Database integration",
        "API development",
        "Performance optimization",
        "Scalable architecture"
      ]
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce Solutions",
      description: "Launch your online store with feature-rich e-commerce platforms that drive sales and grow your business.",
      features: [
        "Product catalog management",
        "Secure payment integration",
        "Order management system",
        "Inventory tracking",
        "Customer account features"
      ]
    },
    {
      icon: TrendingUp,
      title: "Digital Transformation",
      description: "Transform your offline business into a thriving online presence with our comprehensive digital solutions.",
      features: [
        "Business process automation",
        "Online presence strategy",
        "Digital marketing integration",
        "Analytics and reporting",
        "Training and support"
      ]
    },
    {
      icon: Smartphone,
      title: "Responsive Development",
      description: "Ensure your website works flawlessly across all devices - desktop, tablet, and mobile.",
      features: [
        "Mobile-optimized design",
        "Cross-browser compatibility",
        "Touch-friendly interfaces",
        "Fast loading times",
        "Progressive web app features"
      ]
    },
    {
      icon: Database,
      title: "Database Solutions",
      description: "Design and implement robust database systems to manage your business data efficiently and securely.",
      features: [
        "Database design & architecture",
        "Data migration services",
        "Performance optimization",
        "Backup and recovery",
        "Security implementation"
      ]
    },
    {
      icon: Cloud,
      title: "Cloud Integration",
      description: "Leverage cloud technologies to make your applications more scalable, reliable, and cost-effective.",
      features: [
        "Cloud hosting setup",
        "Scalability solutions",
        "Cost optimization",
        "High availability",
        "Disaster recovery"
      ]
    },
    {
      icon: Lock,
      title: "Security & Maintenance",
      description: "Keep your website secure and running smoothly with our ongoing maintenance and security services.",
      features: [
        "Regular security updates",
        "Performance monitoring",
        "Bug fixes and patches",
        "Backup management",
        "24/7 technical support"
      ]
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-heading">Our Services</h1>
            <p className="text-xl text-blue-100">
              Comprehensive digital solutions designed to help your business thrive in the online world
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl">
                  <CardContent className="p-8">
                    <div className="flex items-start mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-2 font-heading text-primary">{service.title}</h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle2 className="h-5 w-5 text-secondary mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-primary font-heading">Our Development Process</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                  1
                </div>
                <h3 className="font-semibold mb-2 font-heading">Discovery</h3>
                <p className="text-sm text-muted-foreground">We understand your business, goals, and requirements</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                  2
                </div>
                <h3 className="font-semibold mb-2 font-heading">Design</h3>
                <p className="text-sm text-muted-foreground">Create wireframes and designs for your approval</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                  3
                </div>
                <h3 className="font-semibold mb-2 font-heading">Development</h3>
                <p className="text-sm text-muted-foreground">Build your solution using best practices</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                  4
                </div>
                <h3 className="font-semibold mb-2 font-heading">Launch</h3>
                <p className="text-sm text-muted-foreground">Deploy and provide ongoing support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Let's discuss your project and how we can help bring your vision to life
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-blue-50 text-lg px-8 py-6 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
              Contact Us Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
