import { Button } from "@/components/ui/button";
import { MessageCircle, Mail, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Siap Mulai <span className="text-primary">Project Anda?</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran terbaik untuk website bisnis Anda
            </p>
          </div>

          {/* Contact Card */}
          <div className="bg-gradient-to-br from-card via-card to-primary/5 border border-border rounded-2xl p-8 md:p-12">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-bold">
                  Mari Diskusikan <span className="text-primary">Project Anda</span>
                </h3>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  Konsultasikan kebutuhan website Anda dengan kami. Gratis dan tanpa komitmen!
                </p>
              </div>

              {/* Contact Methods */}
              <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className="flex flex-col items-center gap-2 p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">WhatsApp</span>
                  <span className="text-sm font-medium">+62 877-6435-6115</span>
                </div>

                <div className="flex flex-col items-center gap-2 p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">Email</span>
                  <span className="text-sm font-medium">muhammad.rizki.ramadhan272@gmail.com</span>
                </div>

                <div className="flex flex-col items-center gap-2 p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">Phone</span>
                  <span className="text-sm font-medium">+62 877-6435-6115</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/50 transition-all px-8"
                  onClick={() => window.open("https://wa.me/6287764356115?text=Halo! Saya tertarik untuk konsultasi membuat website", "_blank")}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Mulai Konsultasi Gratis
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
