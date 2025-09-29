"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Handshake, Building, Mail, Phone, Globe, FileText } from "lucide-react";

const partnerFormSchema = z.object({
  partnerType: z.enum(["technological", "marketing", "investing", "other"], {
    required_error: "Please select a partner type.",
  }),
  companyName: z.string().min(1, "Company name is required."),
  contactPerson: z.string().min(1, "Contact person's name is required."),
  email: z.string().email("Invalid email address."),
  phoneNumber: z.string().min(10, "Phone number is required and must be at least 10 digits."),
  websiteUrl: z.string().url("Invalid URL format.").optional().or(z.literal('')),
  proposalDescription: z.string().min(20, "Please provide a detailed proposal (at least 20 characters)."),
  specificInterest: z.string().optional(), // Conditional field for specific interests
});

type PartnerFormValues = z.infer<typeof partnerFormSchema>;

export function PartnerForm() {
  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerFormSchema),
    defaultValues: {
      partnerType: undefined,
      companyName: "",
      contactPerson: "",
      email: "",
      phoneNumber: "",
      websiteUrl: "",
      proposalDescription: "",
      specificInterest: "",
    },
  });

  const partnerType = form.watch("partnerType");

  const onSubmit = async (data: PartnerFormValues) => {
    try {
      const response = await fetch('/api/partner-inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success("Your partnership application has been submitted successfully!");
        form.reset();
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || "Failed to submit partnership application. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting partnership form:", error);
      toast.error("An unexpected error occurred. Please try again later.");
    }
  };

  const inputClasses = "mt-2 bg-fairgo-dark-background border-fairgo-blue/30 text-white shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)] focus:ring-fairgo-neon focus:border-fairgo-neon";
  const labelClasses = "text-gray-300";

  return (
    <section className="w-full py-20 md:py-32 bg-fairgo-dark-background text-white px-4 md:px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-fairgo-blue mb-6 drop-shadow-lg">
          Partner with FairGo
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-16">
          Join us in shaping the future of mobility. We are looking for partners in various domains.
        </p>

        <div className="max-w-3xl mx-auto p-8 rounded-3xl
                        shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                        bg-fairgo-dark-background">
          <h3 className="text-2xl font-bold text-fairgo-neon mb-8">Partnership Application Form</h3>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="partnerType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClasses}>
                      <Handshake className="inline-block h-5 w-5 mr-2 text-fairgo-neon" />
                      Type of Partnership
                    </FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className={inputClasses}>
                          <SelectValue placeholder="Select a partnership type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-fairgo-dark-background border-fairgo-blue/30 text-white">
                        <SelectItem value="technological">Technological Partner</SelectItem>
                        <SelectItem value="marketing">Marketing Partner</SelectItem>
                        <SelectItem value="investing">Investing Partner</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClasses}>
                      <Building className="inline-block h-5 w-5 mr-2 text-fairgo-neon" />
                      Company Name
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Your Company Name" {...field} className={inputClasses} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="contactPerson"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClasses}>
                      <Handshake className="inline-block h-5 w-5 mr-2 text-fairgo-neon" />
                      Contact Person
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Full Name" {...field} className={inputClasses} />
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
                    <FormLabel className={labelClasses}>
                      <Mail className="inline-block h-5 w-5 mr-2 text-fairgo-neon" />
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="your@email.com" {...field} className={inputClasses} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClasses}>
                      <Phone className="inline-block h-5 w-5 mr-2 text-fairgo-neon" />
                      Phone Number
                    </FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="+91 12345 67890" {...field} className={inputClasses} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="websiteUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClasses}>
                      <Globe className="inline-block h-5 w-5 mr-2 text-fairgo-neon" />
                      Website/Portfolio URL (Optional)
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="https://www.yourcompany.com" {...field} className={inputClasses} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="proposalDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClasses}>
                      <FileText className="inline-block h-5 w-5 mr-2 text-fairgo-neon" />
                      Brief Description of Partnership Proposal
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your proposal in detail..."
                        rows={5}
                        {...field}
                        className={inputClasses}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {partnerType === "technological" && (
                <FormField
                  control={form.control}
                  name="specificInterest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClasses}>Specific Technological Interests</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., AI Integration, API Development, Data Analytics, Infrastructure..."
                          rows={3}
                          {...field}
                          className={inputClasses}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              {partnerType === "marketing" && (
                <FormField
                  control={form.control}
                  name="specificInterest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClasses}>Specific Marketing Interests</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Brand Partnerships, Influencer Marketing, Digital Campaigns, Event Sponsorship..."
                          rows={3}
                          {...field}
                          className={inputClasses}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              {partnerType === "investing" && (
                <FormField
                  control={form.control}
                  name="specificInterest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClasses}>Specific Investing Interests</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Seed Round, Series A, Strategic Investment, Venture Capital..."
                          rows={3}
                          {...field}
                          className={inputClasses}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              {partnerType === "other" && (
                <FormField
                  control={form.control}
                  name="specificInterest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClasses}>Other Specific Interests</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Please specify your area of interest..."
                          rows={3}
                          {...field}
                          className={inputClasses}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <Button
                type="submit"
                className={cn(
                  "w-full rounded-full px-8 py-3 text-lg font-semibold",
                  "bg-fairgo-neon hover:bg-fairgo-blue text-fairgo-dark-background shadow-lg shadow-fairgo-neon/40 hover:shadow-fairgo-blue/60",
                  "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
                )}
              >
                Submit Application
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}