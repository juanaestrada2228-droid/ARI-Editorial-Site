import { Facebook, Linkedin, Twitter, Instagram } from "lucide-react";
import logo from "@assets/Untitled_design_(31)_1767312182433.png";

import Untitled__1920_x_800_px___1_ from "@assets/Untitled (1920 x 800 px) (1).png";

import Untitled__1920_x_800_px___2_ from "@assets/Untitled (1920 x 800 px) (2).png";

export function Footer() {
  return (
    <footer className="text-primary-foreground py-20 bg-[#0d2042]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-primary-foreground/10 pb-16">
          <div className="md:col-span-1">
             <div className="mb-6">
                <img src={Untitled__1920_x_800_px___2_} alt="ARI Insurance Services LLC" className="h-16 w-auto brightness-0 invert" />
              </div>
              <p className="text-primary-foreground/60 leading-relaxed text-sm">
                Providing premium insurance solutions for families and businesses in Dallas, Texas. Trust, integrity, and personalized care.
              </p>
          </div>

          <div>
            <h4 className="font-bold mb-6">Products</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li><a href="#" className="hover:text-white transition-colors">Home Insurance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Auto Insurance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Life Insurance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Renters Insurance</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
             <h4 className="font-bold mb-6">Connect</h4>
             <div className="flex gap-4">
               <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors">
                 <Linkedin className="w-5 h-5" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors">
                 <Twitter className="w-5 h-5" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors">
                 <Instagram className="w-5 h-5" />
               </a>
             </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/40">
          <p>&copy; {new Date().getFullYear()} ARI Insurance Services LLC. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Business License number: 0D04056</p>
        </div>
      </div>
    </footer>
  );
}
