import { Instagram, Facebook, Twitter } from "lucide-react";
import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP);

const Footer = () => {
    const h1Ref = useRef(null);
    const footerRef = useRef(null);
    const topGridRef = useRef(null);
    const bottomBarRef = useRef(null);
    const socialRef = useRef(null);

    useGSAP(() => {
        // Split the heading into lines
        const split = new SplitText(h1Ref.current, {
            type: "lines",
            linesClass: "lines++",
            mask:"lines"
        });


        gsap.fromTo(
            split.lines,
            {
                filter: "blur(20px)",
                opacity: 0,
                y: 100,
            },
            {
                filter: "blur(0px)",
                opacity: 1,
                y: 0,
                duration: 1.5,
                ease: "power3.out",
            }
        );
        // Animate top grid (brand + links)
        gsap.from(topGridRef.current, {
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",

        });

        // ✅ Animate bottom footer bar
        gsap.from(bottomBarRef.current, {
            opacity: 0,
            y: 40,
            duration: 1.2,
            delay: 0.3,
            ease: "power3.out",
            scrollTrigger: {
                trigger: footerRef.current,
                start: "top 85%",
                toggleActions: "play none none reverse",
            },
        });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: footerRef.current,
                start: "top 85%",
            },
        });

        tl.from(socialRef.current, {
            opacity: 0,
            y: 30,
            scale: 0.9,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.2,
        });

        return () => {
            split.revert();
        };
    }, []);

    return (
        <footer
            ref={footerRef}
            className="bg-[#191919] text-white rounded-2xl m-8 md:m-16 lg:m-[64px] p-12 md:p-20 lg:p-[100px]">
            {/* Top Grid */}
            <div ref={topGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-semibold mb-3">Styler.</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        A dynamic agency dedicated to bringing your ideas to life. <br />
                        Where creativity meets purpose.
                    </p>

                    <ul className="flex gap-4 mt-6" ref={socialRef}>
                        <li className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition">
                            <Instagram className="w-5 h-5" />
                        </li>
                        <li className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition">
                            <Twitter className="w-5 h-5" />
                        </li>
                        <li className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition">
                            <Facebook className="w-5 h-5" />
                        </li>
                    </ul>
                </div>

                {/* Explore */}
                <div>
                    <p className="font-semibold
                     text-gray-400 text-lg mb-4">Explore</p>
                    <ul className="space-y-2  text-sm [perspective:800px]">
                        <li><a href="#" className="flip-item">Home</a></li>
                        <li><a href="#" className="flip-item">About</a></li>
                        <li><a href="#" className="flip-item">Works</a></li>
                        <li><a href="#" className="flip-item">Services</a></li>
                        <li><a href="#" className="flip-item">Blogs</a></li>
                    </ul>
                </div>

                {/* More */}
                <div>
                    <p className="font-semibold text-lg mb-4 text-gray-400">More</p>
                    <ul className="space-y-2  text-sm [perspective:800px]">
                        <li><a href="#" className="flip-item">Contact</a></li>
                        <li><a href="#" className="flip-item">Style Guide</a></li>
                        <li><a href="#" className="flip-item">Changelog</a></li>
                        <li><a href="#" className="flip-item">Licences</a></li>
                        <li><a href="#" className="flip-item">Instructions</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <p className="font-semibold
                     text-gray-400
                     text-lg mb-4">Contacts</p>
                    <ul className="space-y-2  text-sm">
                        <li>XYZ Times Sq, New York</li>
                        <li>United States</li>
                        <li>hello@styler.com</li>
                        <li>+1 023-456-789</li>
                    </ul>
                </div>
            </div>

            {/* Tagline */}
            <div className="mt-20">
                <h1 ref={h1Ref} className="text-[60px] md:text-[100px] lg:text-[140px] font-medium leading-none">
                    Design is Our Passion.
                </h1>
            </div>

            {/* Bottom bar */}
            <div ref={bottomBarRef} className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-[#aaaaaa] text-sm md:text-base gap-y-4">
                <div className="flex items-center justify-center gap-x-6">
                    <p>
                        Built by <span className="text-white">Yves Adrales</span>
                    </p>
                    <p>
                        Powered by <span className="text-white">Webflow</span>
                    </p>
                </div>
                <p>© 2025 Styler. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
