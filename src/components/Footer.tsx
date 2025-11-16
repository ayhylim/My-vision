import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary">Yogz Creative</h3>
              <p className="text-sm text-muted-foreground">
                Jasa pembuatan website profesional untuk UMKM dan bisnis lokal.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold mb-4">Layanan</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-primary cursor-pointer transition-colors">Landing Page</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Website Travel</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Company Profile</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Toko Online</li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-primary cursor-pointer transition-colors">Tentang Kami</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Portfolio</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Blog</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Kontak</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-4">Hubungi Kami</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>+62 878-7269-8234</li>
                <li>contact@yogzcreative.com</li>
                <li className="pt-4 flex gap-3">
                  <a href="#" className="hover:text-primary transition-colors">
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a href="#" className="hover:text-primary transition-colors">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="#" className="hover:text-primary transition-colors">
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a href="#" className="hover:text-primary transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© {currentYear} Yogz Creative. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
