import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEnroll } from '@/contexts/EnrollContext';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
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
  courseTopic: z.string().min(1, { message: "Please select a topic." }),
});

export function BrochureModal() {
  const { isBrochureOpen, closeBrochureModal, selectedCourse, selectedCourseId } = useEnroll();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      courseTopic: "",
    },
  });

  // Update courseTopic when selectedCourse changes from context
  useEffect(() => {
    if (selectedCourse) {
      form.setValue('courseTopic', selectedCourse);
    } else {
      form.resetField('courseTopic');
    }
  }, [selectedCourse, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "leads"), {
        ...values,
        type: "brochure_download",
        courseId: selectedCourseId,
        submittedAt: serverTimestamp(),
      });
      
      toast.success("Details Submitted! 🎉", {
        description: "Redirecting you to the course brochure...",
      });
      
      if (window.gtag) {
        window.gtag('event', 'form_Submit', {
          form_name: 'brochure_download',
          course: values.courseTopic,
          course_id: selectedCourseId
        });
      }
      
      const brochureUrl = `/brochure/${selectedCourseId}`;
      form.reset();
      closeBrochureModal();
      navigate(brochureUrl);
    } catch (error) {
      console.error("Error submitting lead:", error);
      toast.error("Submission failed", {
        description: "Please try again or contact us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isBrochureOpen} onOpenChange={(open) => !open && closeBrochureModal()}>
      <DialogContent className="sm:max-w-[425px] bg-background border-primary/20 shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent-blue to-accent-cyan animate-pulse" />
        
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading font-bold text-primary flex items-center gap-2">
            Get the Full Brochure 📚
          </DialogTitle>
          <DialogDescription className="text-muted-foreground mt-2">
            Enter your details to download the detailed curriculum and program information.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} className="bg-muted/50 border-primary/10" />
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
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="john@example.com" {...field} className="bg-muted/50 border-primary/10" />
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
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="+91 XXXXX XXXXX" {...field} className="bg-muted/50 border-primary/10" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="courseTopic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interested Course</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-muted/50 border-primary/10">
                        <SelectValue placeholder="Select a course" />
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

            <DialogFooter className="pt-6">
              <Button 
                type="submit" 
                className="w-full h-12 text-lg font-bold shadow-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Processing..." : "View Brochure Now"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
