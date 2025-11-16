import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Check} from "lucide-react";

const Pricing = () => {
    const pricingPlans = [
        {
            name: "Basic",
            price: "2.500.000",
            description: "Cocok untuk personal brand atau UMKM",
            features: [
                "Landing Page Design",
                "Responsive Mobile & Desktop",
                "Free Domain Setup Firebase Domain",
                "Free Hosting For A Year",
                "5 Section Content",
                "Free 1x Revision",
                "15 Days Maintenance Guarantee",
                "Video Panduan Akses Website",
                "Priority Support 24/7"
            ],
            popular: false
        },
        {
            name: "Professional",
            price: "5.000.000",
            description: "Pilihan terbaik untuk bisnis berkembang",
            features: [
                "All In The Basic, Plus: ",
                "Multi-Page Website",
                "Responsive Mobile & Desktop",
                "Free Domain .com / .id",
                "Free Hosting 1 Tahun",
                "Free SSL Certificate",
                "10+ Section Content",
                "Contact Form + WhatsApp Integration",
                "SEO Optimization",
                "Admin Panel Basic",
                "3x Revision",
                "Free Maintenance For 4 Months",
                "Priority Support 24/7"
            ],
            popular: true
        },
        {
            name: "Premium",
            price: "10.000.000",
            description: "Solusi lengkap untuk bisnis profesional",
            features: [
                "Advanced Multi-Page Website",
                "Custom Design & Features",
                "Free Domain Premium",
                "Premium Free Hosting For A Year",
                "Free SSL Certificate",
                "Unlimited Sections",
                "Advanced Contact & CRM Integration",
                "Full SEO Optimization",
                "Advanced Admin Panel",
                "E-commerce Integration",
                "Payment Gateway Integration",
                "Email Marketing Setup",
                "10x Revision",
                "Free Maintenance For 6 Months",
                "Priority Support 24/7"
            ],
            popular: false
        }
    ];

    return (
        <section id="pricing" className="py-20 px-4 bg-gradient-to-b from-background to-card">
            <div className="container mx-auto max-w-7xl">
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Paket <span className="text-primary">Harga</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Pilih paket yang sesuai dengan kebutuhan bisnis Anda. Semua paket sudah termasuk konsultasi
                        gratis!
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {pricingPlans.map((plan, index) => (
                        <Card
                            key={index}
                            className={`relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                                plan.popular ? "border-primary border-2 shadow-[var(--shadow-glow)]" : ""
                            }`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-bold rounded-bl-lg">
                                    TERPOPULER
                                </div>
                            )}

                            <CardHeader className="text-center pb-8 pt-8">
                                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                                <CardDescription className="text-sm mb-4">{plan.description}</CardDescription>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold text-primary">Rp {plan.price}</span>
                                    <span className="text-muted-foreground block text-sm mt-1">per project</span>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-3">
                                {plan.features.map((feature, featureIndex) => (
                                    <div key={featureIndex} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-sm text-foreground">{feature}</span>
                                    </div>
                                ))}
                            </CardContent>

                            <CardFooter className="pt-6">
                                <Button
                                    className="w-full"
                                    variant={plan.popular ? "default" : "outline"}
                                    size="lg"
                                    onClick={() =>
                                        window.open(
                                            "https://wa.me/6281234567890?text=Halo, saya tertarik dengan paket " +
                                                plan.name,
                                            "_blank"
                                        )
                                    }
                                >
                                    Pilih Paket {plan.name}
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <p className="text-muted-foreground mb-4">
                        Butuh paket custom? Hubungi kami untuk konsultasi gratis!
                    </p>
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={() =>
                            window.open(
                                "https://wa.me/6281234567890?text=Halo, saya ingin konsultasi untuk paket custom",
                                "_blank"
                            )
                        }
                    >
                        Konsultasi Custom Paket
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
