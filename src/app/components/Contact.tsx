import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Mail, Linkedin, Github } from "lucide-react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { SectionHeading } from "./SectionHeading";

export const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [phoneValue, setPhoneValue] = useState('');

    useEffect(() => {
        emailjs.init('K6NFg2y9k9_cWUlvy'); // Replace with your actual public key
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);
        const name = (formData.get('name') as string) || '';
        const email = (formData.get('email') as string) || '';
        const phone = phoneValue;
        const subject = (formData.get('subject') as string) || '';
        const message = (formData.get('message') as string) || '';

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\d{10}$/;

        if (!name.trim()) {
            toast.error('Please enter your name.');
            return;
        }

        if (!emailRegex.test(email)) {
            toast.error('Please enter a valid email address.');
            return;
        }

        if (!phoneRegex.test(phone)) {
            toast.error('Please enter a valid phone number.');
            return;
        }

        if (!subject.trim()) {
            toast.error('Please enter a subject.');
            return;
        }

        if (message.trim().length < 10) {
            toast.error('Please enter a message at least 10 characters long.');
            return;
        }

        setIsSubmitting(true);

        const data = { name, email, phone, subject, message };

        try {
            await emailjs.send('service_9o5spct', 'template_rrbuowa', data, 'K6NFg2y9k9_cWUlvy');
            toast.success('Message sent successfully! I will get back to you soon.');
            form.reset();
            setPhoneValue('');
        } catch (error) {
            console.error('EmailJS error:', error);
            toast.error('Failed to send message. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16">
                    <div>
                        <SectionHeading
                            title="Let's Connect"
                            subtitle="I am open to professional opportunities and collaborations. Feel free to reach out."
                        />
                        <p className="text-zinc-400 text-lg mb-12">
                            Interested in discussing a project or a professional opportunity?
                            Reach out via the form or my social channels.
                        </p>
                        <div className="space-y-6">
                            {[
                                { icon: <Mail className="text-blue-500" />, label: 'Email', value: 'sonerriya@gmail.com' },
                                { icon: <Linkedin className="text-blue-500" />, label: 'LinkedIn', value: 'linkedin.com/in/riya-soner' },
                                { icon: <Github className="text-blue-500" />, label: 'GitHub', value: 'github.com/riyasoner' },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4 group cursor-pointer">
                                    <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg group-hover:border-blue-500/50 transition-colors">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">{item.label}</p>
                                        <p className="text-zinc-100 font-medium group-hover:text-blue-400 transition-colors">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Name</label>
                                    <input required type="text" name="name" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-blue-500 transition-colors" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Email</label>
                                    <input required type="email" name="email" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-blue-500 transition-colors" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Phone</label>
                                <input
                                    required
                                    type="text"
                                    name="phone"
                                    value={phoneValue}
                                    onChange={(e) => setPhoneValue(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-blue-500 transition-colors"
                                    placeholder="Enter 10 digit number"
                                />              </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Subject</label>
                                <input required type="text" name="subject" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-blue-500 transition-colors" placeholder="Project Inquiry" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Message</label>
                                <textarea required rows={4} name="message" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-blue-500 transition-colors" placeholder="Tell me about your project..." />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-400 text-white font-bold rounded-lg transition-all active:scale-[0.98]"
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
