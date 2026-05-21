import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEnroll } from '@/contexts/EnrollContext';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { X } from 'lucide-react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { courses } from '@/data/courses';

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits." }),
  courseName: z.string().min(1, { message: "Please select a course." }),
});

export function EnrollModal() {
  const { isOpen, closeModal, selectedCourse } = useEnroll();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      courseName: "",
    },
  });

  // Update courseName when selectedCourse changes from context
  useEffect(() => {
    if (selectedCourse) {
      form.setValue('courseName', selectedCourse);
    } else {
      form.resetField('courseName');
    }
  }, [selectedCourse, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "enrollments"), {
        ...values,
        submittedAt: serverTimestamp(),
        source: selectedCourse ? "course_page" : "navbar",
      });
      
      toast.success("Welcome to the Team! 🎉", {
        description: "Your journey starts now! Our experts will contact you shortly.",
      });
      
      if (window.gtag) {
        window.gtag('event', 'form_Submit', {
          form_name: 'course_enrollment',
          course: values.courseName,
          source: selectedCourse ? "course_page" : "navbar"
        });
      }
      
      form.reset();
      closeModal();
    } catch (error) {
      console.error("Error submitting enrollment:", error);
      toast.error("Oops! Something went wrong... 😅", {
        description: "Even the best systems have hiccups. Please try again or reach out directly!",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent className="sm:max-w-[380px] p-5 bg-background border-primary/20 shadow-2xl overflow-hidden [&>button:last-child]:hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse" />
        
        <DialogClose className="absolute right-4 top-4 rounded-full bg-muted/50 p-2 text-muted-foreground transition-all duration-300 hover:bg-destructive hover:text-destructive-foreground hover:rotate-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogClose>

        <DialogHeader>
          <DialogTitle className="text-2xl font-heading font-bold text-primary flex items-center gap-2">
            Ready to Start career in IT? 🚀
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm leading-tight mt-1">
            Join the next generation of tech leaders! Tell us a bit about yourself to secure your spot.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 pt-2">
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
              name="courseName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <span>Pick Your Passion</span>
                    <span className="text-xs opacity-50">🎓</span>
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-muted/50 border-primary/10 focus:border-primary transition-all duration-300">
                        <SelectValue placeholder="Which future are you building?" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.title}>
                          {course.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="pt-4">
              <Button 
                type="submit" 
                className="w-full h-10 text-base font-bold text-primary-foreground shadow-xl shadow-primary/30 transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] hover:shadow-primary/40"
                style={{ background: 'var(--gradient-primary)' }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Launching...
                  </span>
                ) : (
                  "Start My Journey! ✨"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
