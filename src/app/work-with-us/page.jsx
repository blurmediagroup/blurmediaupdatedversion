"use client";

import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";
import { InlineWidget } from "react-calendly";
import { cn } from "@/lib/utils";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CheckCircle } from "lucide-react";

export default function WorkWithUsForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    brand_name: "",
    email: "",
    phone: "",
    contentTypes: [],
    otherContentType: "",
    videoQuantity: "",
    customQuantity: "",
    budget: "",
    otherBudget: "",
    notes: "",
  });

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (isStepValid()) {
      setStep((prevStep) => prevStep + 1);
    } else {
      toast.error("Please fill out all required fields before proceeding.");
    }
  };

  const handleBack = () => {
    setStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        console.log('Form data submitted successfully');
        toast.success("Form submitted successfully!", {
          icon: <CheckCircle size={24} color="white" />,
        });
      } else {
        console.error('Failed to submit form data:', result.error);
        toast.error(result.error || "Failed to submit form. Please try again.");
      }
    } catch (error) {
      console.error('Error submitting form data:', error);
      toast.error("An error occurred. Please try again later.");
    }
  };

  const contentTypeOptions = ["Street interviews", "Skits", "Podcast Clips"];

  const videoQuantityOptions = [
    "10 videos/month",
    "15 videos/month",
    "20 videos/month",
    "30 videos/month"
  ]

  const budgetOptions = [
    "$2,000-$4,000",
    "$4,000-$6,000",
    "$6,000-$10,000",
    "$10,000-$15,000",
    "$15,000-$20,000+",
  ];

  const isStepValid = () => {
    switch (step) {
      case 1:
        return (
          formData.first_name.trim() !== "" &&
          formData.last_name.trim() !== "" &&
          formData.brand_name.trim() !== "" &&
          formData.email.trim() !== ""
        );
      case 2:
        return (
          formData.contentTypes.length > 0 ||
          formData.otherContentType.trim() !== ""
        );
      case 3:
        return (
          formData.videoQuantity !== "" &&
          (formData.videoQuantity !== "custom" ||
            formData.customQuantity.trim() !== "")
        );
      case 4:
        return (
          formData.budget !== "" &&
          (formData.budget !== "other" || formData.otherBudget.trim() !== "")
        );
      case 5:
        return true; // Notes are optional
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            key={`step${step}`}
            custom={step}
            initial="hidden"
            animate="visible"
            className="px-2"
            exit="exit"
            variants={{
              hidden: (direction) => ({
                x: direction > step ? 50 : -50,
                opacity: 0,
              }),
              visible: {
                x: 0,
                opacity: 1,
                transition: { duration: 0.3 },
              },
              exit: (direction) => ({
                x: direction > step ? -50 : 50,
                opacity: 0,
                transition: { duration: 0.3 },
              }),
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="first-name"
                    className={cn(
                      formData.first_name.trim() === "" &&
                      "after:content-['*'] after:ml-0.5 after:text-red-500"
                    )}
                  >
                    First Name
                  </Label>
                  <Input
                    id="first-name"
                    value={formData.first_name}
                    onChange={(e) =>
                      updateFormData("first_name", e.target.value)
                    }
                    placeholder="Your first name "
                    required
                    className="bg-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="last-name"
                    className={cn(
                      formData.last_name.trim() === "" &&
                      "after:content-['*'] after:ml-0.5 after:text-red-500"
                    )}
                  >
                    Last Name
                  </Label>
                  <Input
                    id="last-name"
                    value={formData.last_name}
                    onChange={(e) =>
                      updateFormData("last_name", e.target.value)
                    }
                    placeholder="Your last name "
                    required
                    className="bg-transparent"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="brand-name"
                  className={cn(
                    formData.brand_name.trim() === "" &&
                    "after:content-['*'] after:ml-0.5 after:text-red-500"
                  )}
                >
                  Brand Name
                </Label>
                <Input
                  id="brand-name"
                  value={formData.brand_name}
                  onChange={(e) => updateFormData("brand_name", e.target.value)}
                  placeholder="Your brand name"
                  required
                  className="bg-transparent"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className={cn(
                    formData.email.trim() === "" &&
                    "after:content-['*'] after:ml-0.5 after:text-red-500"
                  )}
                >
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  placeholder="Your email address"
                  required
                  className="bg-transparent"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  placeholder="Your phone number"
                  className="bg-transparent"
                />
              </div>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            key={`step${step}`}
            custom={step}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: (direction) => ({
                x: direction > step ? 50 : -50,
                opacity: 0,
              }),
              visible: {
                x: 0,
                opacity: 1,
                transition: { duration: 0.3 },
              },
              exit: (direction) => ({
                x: direction > step ? -50 : 50,
                opacity: 0,
                transition: { duration: 0.3 },
              }),
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-4">
              <Label
                className={cn(
                  formData.contentTypes.length === 0 &&
                  formData.otherContentType.trim() === "" &&
                  "after:content-['*'] after:ml-0.5 after:text-red-500"
                )}
              >
                Which type of content is your brand interested in? (Select all
                that apply)
              </Label>
              <div className="grid grid-cols-3 gap-4">
                {contentTypeOptions.map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={type}
                      checked={formData.contentTypes.includes(type)}
                      onCheckedChange={(checked) => {
                        const newTypes = checked
                          ? [...formData.contentTypes, type]
                          : formData.contentTypes.filter((t) => t !== type);
                        updateFormData("contentTypes", newTypes);
                      }}
                    />
                    <Label htmlFor={type}>{type}</Label>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <Label htmlFor="otherContentType">
                  Other (please specify):
                </Label>
                <Input
                  id="otherContentType"
                  value={formData.otherContentType}
                  onChange={(e) =>
                    updateFormData("otherContentType", e.target.value)
                  }
                  placeholder="Specify other content type"
                  className="bg-transparent"
                />
              </div>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            key={`step${step}`}
            custom={step}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: (direction) => ({
                x: direction > step ? 50 : -50,
                opacity: 0,
              }),
              visible: {
                x: 0,
                opacity: 1,
                transition: { duration: 0.3 },
              },
              exit: (direction) => ({
                x: direction > step ? -50 : 50,
                opacity: 0,
                transition: { duration: 0.3 },
              }),
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-4">
              <Label
                className={cn(
                  formData.contentTypes.length === 0 &&
                  formData.otherContentType.trim() === "" &&
                  "after:content-['*'] after:ml-0.5 after:text-red-500"
                )}
              >
                How many videos do you need every month?
              </Label>

              <RadioGroup
                value={formData.videoQuantity}
                onValueChange={(value) => updateFormData("videoQuantity", value)}
                className="space-y-2"
              >
                {videoQuantityOptions.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={option} />
                    <Label htmlFor={option}>{option}</Label>
                  </div>
                ))}
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="custom" id="custom-quantity" />
                  <Label htmlFor="custom-quantity">Custom Quantity:</Label>
                  {formData.videoQuantity === "custom" && (
                    <Input
                      value={formData.customQuantity}
                      onChange={(e) => updateFormData("customQuantity", e.target.value)}
                      placeholder="e.g. 25"
                      className="border-0 border-b border-gray-400 focus:border-black rounded-none bg-transparent w-24"
                    />
                  )}
                </div>
              </RadioGroup>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div
            key={`step${step}`}
            custom={step}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: (direction) => ({
                x: direction > step ? 50 : -50,
                opacity: 0,
              }),
              visible: {
                x: 0,
                opacity: 1,
                transition: { duration: 0.3 },
              },
              exit: (direction) => ({
                x: direction > step ? -50 : 50,
                opacity: 0,
                transition: { duration: 0.3 },
              }),
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-4">
              <label htmlFor="budget-slider" className="block font-medium">
                What is your monthly budget?
              </label>

              {/* Native HTML range input */}
              <input
                type="range"
                id="budget-slider"
                min="3000"
                max="20000"
                step="1000"
                value={formData.budget}
                onChange={(e) => updateFormData("budget", Number(e.target.value))}
                className="w-full"
              />

              <div className="text-sm text-muted-foreground">
                Selected Budget: ${formData.budget.toLocaleString()}
              </div>

              {/* Optional 'Other' field */}
              <div className="flex items-center space-x-2 pt-2">
                <label htmlFor="other-budget">Other:</label>
                <input
                  id="other-budget"
                  type="text"
                  value={formData.otherBudget}
                  onChange={(e) => updateFormData("otherBudget", e.target.value)}
                  placeholder="Enter custom budget"
                  className="bg-transparent border border-gray-300 rounded px-2 py-1"
                />
              </div>
            </div>

          </motion.div>
        );
      case 5:
        return (
          <motion.div
            key={`step${step}`}
            custom={step}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: (direction) => ({
                x: direction > step ? 50 : -50,
                opacity: 0,
              }),
              visible: {
                x: 0,
                opacity: 1,
                transition: { duration: 0.3 },
              },
              exit: (direction) => ({
                x: direction > step ? -50 : 50,
                opacity: 0,
                transition: { duration: 0.3 },
              }),
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-4">
              <Label htmlFor="notes">Other notes our team should know: </Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => updateFormData("notes", e.target.value)}
                placeholder="Tell us more about your project..."
                className="min-h-[100px] bg-transparent"
              />
            </div>
          </motion.div>
        );
      case 6:
        return (
          <motion.div
            key={`step${step}`}
            custom={step}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: (direction) => ({
                x: direction > step ? 50 : -50,
                opacity: 0,
              }),
              visible: {
                x: 0,
                opacity: 1,
                transition: { duration: 0.3 },
              },
              exit: (direction) => ({
                x: direction > step ? -50 : 50,
                opacity: 0,
                transition: { duration: 0.3 },
              }),
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-4">
              <Label>Schedule Your Call </Label>
              <InlineWidget url="https://calendly.com/blurmediagroup/new-meeting" />
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="md:mt-[150px] mt-20  flex items-center justify-center p-4 z-0 ">
      <motion.div className="absolute inset-0 bg-gradient-to-br h-6xl w-[60%] left-[20%] from-blue-300/40 to-indigo-300/40 rounded-full blur-2xl z-1" />
      <Card className="w-full max-w-4xl shadow-xl z-10 bg-white/70">
        <form onSubmit={handleSubmit} className="w-full overflow-hidden">
          <CardContent className="space-y-6 pt-6">
            <AnimatePresence mode="wait" custom={step}>
              {renderStep()}
            </AnimatePresence>
            <div className="flex justify-between mt-6">
              {step > 1 && (
                <Button
                  type="button"
                  onClick={handleBack}
                  variant="outline"
                  className="bg-[#2973B2] text-white"
                >
                  Back
                </Button>
              )}
              {step < 6 ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="bg-[#2973B2] text-white ml-auto"
                  disabled={!isStepValid()}
                >
                  Next
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="bg-[#2973B2] text-white ml-auto"
                >
                  Submit and Schedule a Call
                </Button>
              )}
            </div>
          </CardContent>
          <CardFooter className="text-center text-sm text-muted-foreground">
            <p className="w-full">
              By submitting this form, you agree to our{" "}
              <a href="/terms" className="underline hover:text-gray-900">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="/privacy" className="underline hover:text-gray-900">
                Privacy Policy
              </a>
            </p>
          </CardFooter>
        </form>
      </Card>
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        className="custom-toast-container"
      />
    </div>
  );
}
