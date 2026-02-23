import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Linkedin, Github, Send, Loader2 } from 'lucide-react';
import { SiLinkedin, SiGithub } from 'react-icons/si';
import { useSubmitContactForm } from '@/hooks/useQueries';
import { toast } from 'sonner';

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const submitContactForm = useSubmitContactForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await submitContactForm.mutateAsync({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });

      toast.success('Message sent successfully! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again or email me directly.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-20 bg-section-bg transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-section-title mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-1 to-accent-2 mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-card rounded-3xl p-8 shadow-xl border border-card-border">
                <h3 className="text-2xl font-bold text-card-foreground mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <a
                    href="mailto:preethis15112004@gmail.com"
                    className="flex items-center gap-4 text-muted-foreground hover:text-accent-1 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-contact-email-start to-contact-email-end rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-semibold">preethis15112004@gmail.com</p>
                    </div>
                  </a>

                  <a
                    href="https://linkedin.com/in/preethi-s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-muted-foreground hover:text-accent-1 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-contact-linkedin-start to-contact-linkedin-end rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <SiLinkedin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">LinkedIn</p>
                      <p className="font-semibold">Connect with me</p>
                    </div>
                  </a>

                  <a
                    href="https://github.com/preethi-s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-muted-foreground hover:text-accent-1 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-contact-github-start to-contact-github-end rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <SiGithub className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">GitHub</p>
                      <p className="font-semibold">View my code</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card rounded-3xl p-8 shadow-xl border border-card-border">
              <h3 className="text-2xl font-bold text-card-foreground mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    rows={5}
                    required
                    className="rounded-xl resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitContactForm.isPending}
                  className="w-full bg-gradient-to-r from-accent-1 to-accent-2 text-white hover:opacity-90 rounded-xl py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {submitContactForm.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
