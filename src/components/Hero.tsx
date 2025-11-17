import {Button} from "@/components/ui/button";
import {url} from "inspector";
import {ArrowRight, MessageCircle} from "lucide-react";
import {useEffect, useState} from "react";

const useCounterAnimation = (end: number, duration: number = 2000) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime: number | null = null;
        const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            setCount(Math.floor(progress * end));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [end, duration]);

    return count;
};

const Hero = () => {
    const projectCount = useCounterAnimation(49);
    const satisfactionRate = useCounterAnimation(99);
    const onTimeRate = useCounterAnimation(98);

    return (
        <section
            className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
            style={{backgroundImage: "url(./hero-background.png)"}}
        >
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    {/* Badge */}
                    <div className="inline-block">
                        {/* <span className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-medium">
              Landing Page
            </span> */}
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                        Jasa Pembuatan Website <span className="text-primary">Profesional</span> &{" "}
                        <span className="text-primary">Mobile-Friendly</span>
                    </h1>

                    {/* Description */}
                    <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                        Butuh website untuk bisnis kamu?{" "}
                        <span className="text-primary font-semibold">Rizkch EasyCode</span>, siap bantu buatkan website
                        company profile, landing page, hingga toko online yang optimal dan menarik pelanggan.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Button
                            size="lg"
                            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/50 transition-all group"
                            onClick={() =>
                                window.open(
                                    "https://wa.me/6287764356115?text=Halo+Kak%21+Saya+mau+konsultasi+tentang+website+dong%21",
                                    "_blank"
                                )
                            }
                        >
                            <MessageCircle className="mr-2 h-5 w-5" />
                            Konsultasi via WhatsApp
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                            onClick={() => {
                                window.open("https://rzky-ramadhan.web.app/", "_self");
                            }}
                        >
                            Lihat Portfolio
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-primary">{projectCount}+</div>
                            <div className="text-sm md:text-base text-muted-foreground">Project Selesai</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-primary">{satisfactionRate}%</div>
                            <div className="text-sm md:text-base text-muted-foreground">Client Puas</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-primary">{onTimeRate}%</div>
                            <div className="text-sm md:text-base text-muted-foreground">Tepat Waktu</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
        </section>
    );
};

export default Hero;
