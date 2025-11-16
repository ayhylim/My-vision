import { CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const features = [
    "Desainnya modern & mobile-friendly",
    "Siap untuk iklan & SEO",
    "Disesuaikan dengan kebutuhan bisnis kamu",
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Tentang <span className="text-primary">Rizkch EasyCode</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                <span className="text-primary font-semibold">Rizkch EasyCode</span> adalah layanan{" "}
                <span className="italic">jasa pembuatan website freelance</span> yang dikelola oleh saya, Yoga — seorang web developer freelance yang berfokus membantu UMKM, pemilik travel, dan bisnis lokal membangun kehadiran online yang profesional.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Dengan pengalaman menangani berbagai jenis website seperti company profile, landing page, website travel, dan toko online, saya siap membantu kamu memiliki website yang:
              </p>
              
              <div className="space-y-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Why Choose Cards */}
            <div className="space-y-4">
              <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
                <h3 className="text-xl font-bold mb-3 text-primary">Free Copywriting</h3>
                <p className="text-muted-foreground">
                  Desain menarik saja tidak cukup. Kami bantu siapkan copywriting yang meyakinkan dan mampu meningkatkan konversi.
                </p>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
                <h3 className="text-xl font-bold mb-3 text-primary">Kualitas Terjamin</h3>
                <p className="text-muted-foreground">
                  Website kamu akan dirancang dengan standar profesional: cepat, mobile-friendly, dan SEO-ready.
                </p>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
                <h3 className="text-xl font-bold mb-3 text-primary">Tinggal Terima Beres</h3>
                <p className="text-muted-foreground">
                  Tidak perlu pusing dengan teknis. Kamu cukup sampaikan kebutuhan, dan kami yang eksekusi sampai selesai.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
