import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

export function Contact() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-2">Contact Us Today</h2>
          <p className="text-accent font-medium text-xl">Se Habla Español!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-muted-foreground italic mb-8 text-sm">* Indicates required field</p>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary">Name *</label>
                  <Input placeholder="First" className="bg-secondary/50 border-transparent focus:bg-white transition-colors h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary">&nbsp;</label>
                  <Input placeholder="Last" className="bg-secondary/50 border-transparent focus:bg-white transition-colors h-12" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-primary">Email *</label>
                <Input type="email" className="bg-secondary/50 border-transparent focus:bg-white transition-colors h-12" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-primary">Comment *</label>
                <Textarea className="bg-secondary/50 border-transparent focus:bg-white transition-colors min-h-[150px] resize-none p-4" />
              </div>

              <div className="pt-4">
                <Button className="w-full h-14 bg-primary text-white text-lg font-bold rounded-xl hover:bg-primary/90 shadow-lg shadow-primary/20">
                  SEND MESSAGE
                </Button>
              </div>
            </form>
          </motion.div>

          {/* Right Column: Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <div className="flex flex-col gap-4">
                <Button className="w-full md:w-auto h-14 bg-accent text-white font-bold text-lg rounded-full shadow-lg shadow-accent/20 hover:bg-accent/90">
                  CALL US NOW
                </Button>
                <Button variant="outline" className="w-full md:w-auto h-14 border-2 border-primary/20 text-primary font-bold text-lg rounded-full hover:bg-secondary">
                  DIRECTIONS
                </Button>
              </div>

              <div className="space-y-4 text-primary/80 pt-6">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-1 text-accent" />
                  <div>
                    <p className="font-medium">(213) 386-6560</p>
                    <p className="text-sm text-muted-foreground">Toll-Free: 1-844 910-1112</p>
                    <p className="text-sm text-muted-foreground">Fax: (213) 386-0574</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 mt-1 text-accent" />
                  <p className="font-medium">vzahala@vzinsurance.com</p>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-1 text-accent" />
                  <div>
                    <p className="font-medium">Mailing Address:</p>
                    <p className="text-muted-foreground">1001 S Vermont Ave., Suite 212</p>
                    <p className="text-muted-foreground">Los Angeles, CA 90006</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="font-bold text-primary mb-2">Agency Hours:</h4>
                <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <div>Monday - Friday</div>
                  <div>9:00am - 6:00pm</div>
                  <div>Saturday</div>
                  <div>9:00am - 4:00pm</div>
                  <div>Sunday</div>
                  <div>Closed</div>
                </div>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="w-full h-[300px] rounded-2xl overflow-hidden shadow-lg border border-border bg-secondary relative">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d107292.05943825945!2d-96.89626490000001!3d32.7766642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e9938dbfdf2b3%3A0x66184293f7737e41!2sDallas%2C%20TX!5e0!3m2!1sen!2sus!4v1709238473849!5m2!1sen!2sus"
                ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
