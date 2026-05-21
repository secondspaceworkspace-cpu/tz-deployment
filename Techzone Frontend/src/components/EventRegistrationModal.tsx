import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEventRegistration } from '@/contexts/EventRegistrationContext';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'sonner';
import { Link2, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits." }),
  qualification: z.string().min(2, { message: "Please enter your qualification." }),
  message: z.string().optional(),
  eventTitle: z.string(),
});

export function EventRegistrationModal() {
  const { isOpen, closeEventModal, selectedEvent } = useEventRegistration();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      qualification: "",
      message: "",
      eventTitle: "",
    },
  });

  useEffect(() => {
    if (selectedEvent) {
      form.setValue('eventTitle', selectedEvent.title);
    }
  }, [selectedEvent, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      // 1. Store in 'leads' collection
      const leadRef = await addDoc(collection(db, "leads"), {
        ...values,
        eventId: selectedEvent?.id,
        eventDate: selectedEvent?.date,
        eventTime: selectedEvent?.time,
        eventLocation: selectedEvent?.location,
        type: "event_registration",
        status: "new",
        submittedAt: serverTimestamp(),
        source: "dynamic_event_form",
      });

      // 2. Trigger automatic confirmation email (via Firebase "Trigger Email" extension pattern)
      // This pattern creates a doc in a 'mail' collection which the extension listens to.
      if (values.email) {
        await addDoc(collection(db, "mail"), {
          to: values.email,
          message: {
            subject: `Registration Confirmed: ${selectedEvent?.title}`,
            html: `
              <div style="font-family: sans-serif; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; overflow: hidden;">
                <div style="background: linear-gradient(135deg, #025091 0%, #00d2ff 100%); padding: 30px; text-align: center;">
                  <h1 style="color: white; margin: 0;">Registration Confirmed!</h1>
                </div>
                <div style="padding: 30px; line-height: 1.6;">
                  <p>Hi <strong>${values.fullName}</strong>,</p>
                  <p>Thank you for registering for our upcoming event. We are excited to have you join us!</p>
                  
                  <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h2 style="margin-top: 0; font-size: 18px; color: #025091;">Event Details:</h2>
                    <p style="margin: 5px 0;"><strong>Event:</strong> ${selectedEvent?.title}</p>
                    <p style="margin: 5px 0;"><strong>Date:</strong> ${selectedEvent?.date}</p>
                    <p style="margin: 5px 0;"><strong>Time:</strong> ${selectedEvent?.time}</p>
                    <p style="margin: 5px 0;"><strong>Location:</strong> ${selectedEvent?.location}</p>
                  </div>
                  
                  <p>Our team will reach out to you shortly with joining instructions and further details.</p>
                  <p>If you have any questions, feel free to reply to this email or contact us directly at +91 6304872757.</p>
                  
                  <p style="margin-top: 30px;">Best regards,<br><strong>TechZone Academy Team</strong></p>
                </div>
                <div style="background: #f1f1f1; padding: 20px; text-align: center; font-size: 12px; color: #777;">
                  &copy; ${new Date().getFullYear()} TechZone Academy. All rights reserved.
                </div>
              </div>
            `,
          },
        });
      }

      toast.success("Spot Reserved! 🎯", {
        description: "We've received your registration. A confirmation email has been sent to your inbox. See you at the event",
      });

      if (window.gtag) {
        window.gtag('event', 'form_Submit', {
          form_name: 'event_registration',
          event_title: values.eventTitle,
          event_id: selectedEvent?.id
        });
      }

      form.reset();
      closeEventModal();
    } catch (error) {
      console.error("Error submitting event registration:", error);
      toast.error("Submission Error", {
        description: "Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeEventModal()}>
      <DialogContent className="sm:max-w-[425px] bg-background border-primary/20 shadow-2xl p-0 overflow-hidden max-h-[90vh] [&>button:last-child]:hidden">
        {/* Sticky Close Button */}
        <button
          onClick={() => closeEventModal()}
          className="absolute right-4 top-4 z-[100] flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-primary/20 text-primary shadow-lg hover:bg-primary hover:text-white transition-all duration-300"
        >
          <X size={18} />
        </button>

        {/* Sticky Top Banner */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse z-[100]" />

        {/* Scrollable Content Container */}
        <div className="overflow-y-auto p-6 pt-4 max-h-[90vh]">
          <DialogHeader className="pt-2">
            {selectedEvent?.image && (
              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-4 border border-primary/10 shadow-inner">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
            )}
            <DialogTitle className="text-2xl font-heading font-bold text-primary flex items-center gap-2 leading-tight">
              Join the Event! 🚀
            </DialogTitle>
            <div className="text-muted-foreground text-sm leading-tight mt-1">
              <div className="flex flex-col gap-1">
                <span className="text-foreground font-bold text-base leading-snug">{selectedEvent?.title}</span>
                <div className="flex flex-wrap gap-x-3 gap-y-1 opacity-70 text-[10px] font-semibold mt-1">
                  <span className="flex items-center gap-1">📅 {selectedEvent?.date}</span>
                  <span className="flex items-center gap-1">⏰ {selectedEvent?.time}</span>
                  <span className="flex items-center gap-1">📍 {selectedEvent?.location}</span>
                </div>
                <style>{`
                  @media (max-width: 768px) {
                    .share-link-mobile-fix {
                      color: #ffffff !important;
                      background-color: #025091 !important;
                      border-color: #025091 !important;
                      padding-left: 1.25rem !important;
                      padding-right: 1.25rem !important;
                      border-radius: 12px !important;
                    }
                  }
                `}</style>
                <button
                  type="button"
                  id="share-event-link"
                  onClick={() => {
                    const url = `${window.location.origin}${window.location.pathname}?event=${selectedEvent?.id}`;
                    navigator.clipboard.writeText(url);
                    toast.success("Link Copied! 🔗", { description: "Share this link for direct registration." });
                  }}
                  className="share-link-mobile-fix mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-[10px] text-primary hover:bg-primary hover:text-white transition-all duration-300 border border-primary/20 hover:border-primary font-bold shadow-sm hover:shadow-primary/20 group w-fit"
                >
                  <Link2 size={12} className="group-hover:rotate-45 transition-transform duration-300" />
                  Share Direct Registration Link
                </button>
              </div>
            </div>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <span>Full Name</span>
                      <span className="text-xs opacity-50">👤</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Your amazing name" {...field} className="bg-muted/50 border-primary/10 focus:border-primary transition-all duration-300 focus:scale-[1.01]" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <span>Email Address</span>
                      <span className="text-xs opacity-50">📧</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="hello@yourworld.com" {...field} className="bg-muted/50 border-primary/10 focus:border-primary transition-all duration-300 focus:scale-[1.01]" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <span>Phone Number</span>
                      <span className="text-xs opacity-50">📱</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Let's connect!" {...field} className="bg-muted/50 border-primary/10 focus:border-primary transition-all duration-300 focus:scale-[1.01]" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="qualification"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <span>Qualification / Role</span>
                      <span className="text-xs opacity-50">🎓</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="What's your background?" {...field} className="bg-muted/50 border-primary/10 focus:border-primary transition-all duration-300 focus:scale-[1.01]" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <span>Any Questions? (Optional)</span>
                      <span className="text-xs opacity-50">💬</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="I'd like to know..." {...field} className="bg-muted/50 border-primary/10 focus:border-primary transition-all duration-300 focus:scale-[1.01]" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter className="pt-6">
                <Button
                  type="submit"
                  className="w-full h-12 text-lg font-bold text-primary-foreground shadow-xl shadow-primary/30 transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] hover:shadow-primary/40"
                  style={{ background: 'var(--gradient-primary)' }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Registering...
                    </span>
                  ) : (
                    "Confirm My Spot! 🚀"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
