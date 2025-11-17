import {useState} from "react";
import {Menu, X} from "lucide-react";
import {Button} from "@/components/ui/button";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({behavior: "smooth"});
            setIsOpen(false);
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/transparent backdrop-blur-sm">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <h1 className="text-2xl font-bold text-primary">Rizkch EasyCode</h1>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <button
                            onClick={() => scrollToSection("services")}
                            className="text-foreground hover:text-primary transition-colors"
                        >
                            Layanan
                        </button>
                        <button
                            onClick={() => {
                                window.open("https://rzky-ramadhan.web.app/", "_self");
                            }}
                            className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
                        >
                            Portfolio
                        </button>
                        <button
                            onClick={() => scrollToSection("about")}
                            className="text-foreground hover:text-primary transition-colors"
                        >
                            Tentang
                        </button>
                        <button
                            onClick={() => scrollToSection("contact")}
                            className="text-foreground hover:text-primary transition-colors"
                        >
                            Kontak
                        </button>
                        <Button
                            className="bg-primary text-primary-foreground hover:bg-primary/90"
                            onClick={() =>
                                window.open(
                                    "https://wa.me/6287764356115?text=Halo+Kak%21+Saya+mau+konsultasi+tentang+website+dong%21",
                                    "_blank"
                                )
                            }
                        >
                            Konsultasi Gratis
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden py-4 space-y-4 border-t border-border">
                        <button
                            onClick={() => scrollToSection("services")}
                            className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
                        >
                            Layanan
                        </button>
                        <button
                            onClick={() => {
                                window.open("https://rzky-ramadhan.web.app/", "_blank");
                            }}
                            className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
                        >
                            Portfolio
                        </button>
                        <button
                            onClick={() => scrollToSection("about")}
                            className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
                        >
                            Tentang
                        </button>
                        <button
                            onClick={() => scrollToSection("contact")}
                            className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
                        >
                            Kontak
                        </button>
                        <Button
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                            onClick={() => window.open("https://wa.me/6287764356115", "_blank")}
                        >
                            Konsultasi Gratis
                        </Button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
