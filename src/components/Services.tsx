import { Globe, Store, Plane, Megaphone, TrendingUp, Share2 } from "lucide-react";
import { Card } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Landing Page",
      description: "Website satu halaman yang fokus pada konversi dan call-to-action yang jelas untuk bisnis Anda.",
    },
    {
      icon: Globe,
      title: "Website Tour Travel",
      description: "Website khusus untuk bisnis tour & travel dengan fitur paket wisata dan sistem booking.",
    },
    {
      icon: Globe,
      title: "Website Company Profile",
      description: "Website profesional untuk memperkenalkan perusahaan, layanan, dan portfolio bisnis Anda.",
    },
    {
      icon: Store,
      title: "Toko Online",
      description: "E-commerce lengkap dengan katalog produk, keranjang belanja, dan sistem pembayaran.",
    },
    {
      icon: TrendingUp,
      title: "Optimasi SEO",
      description: "Tingkatkan peringkat website di Google dengan optimasi SEO yang tepat sasaran.",
    },
    {
      icon: Megaphone,
      title: "Optimasi Ads",
      description: "Setup dan optimasi iklan Google Ads & Facebook Ads untuk hasil maksimal.",
    },
    {
      icon: Share2,
      title: "Social Media Management",
      description: "Kelola media sosial bisnis Anda dengan konten yang engaging dan strategi yang terukur.",
    },
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Layanan <span className="text-primary">Kami</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Berbagai solusi digital untuk membantu bisnis Anda tumbuh dan berkembang di era digital
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="p-6 bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
                >
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors">
                      <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
