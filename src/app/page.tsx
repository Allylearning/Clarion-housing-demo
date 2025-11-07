"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import {
  getCourseData,
  type CourseData,
  type Question,
} from "@/lib/course-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Lightbulb,
  FileText,
  CheckCircle2,
  XCircle,
  Building,
  Users,
  Database,
  ShieldCheck,
  Plus,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Confetti } from "@/components/Confetti";

export default function Home() {
  const [courseData, setCourseData] = useState<CourseData | null>(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [feedback, setFeedback] = useState<{
    [key: number]: "correct" | "incorrect" | null;
  }>({});
  const [isCaseStudyModalOpen, setCaseStudyModalOpen] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<number>>(
    new Set()
  );

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getCourseData();
        setCourseData(data);
        const initialFeedback = data.questions.reduce((acc, q) => {
          acc[q.id] = null;
          return acc;
        }, {} as { [key: number]: null });
        setFeedback(initialFeedback);
      } catch (error) {
        console.error("Failed to load course data", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const heroImage = PlaceHolderImages.find(
    (img) => img.id === "hero-data-integrity"
  );

  const hotspotImage = PlaceHolderImages.find(
    (img) => img.id === "hotspot-diagram"
  );

  const handleCheckAnswer = (question: Question) => {
    const selectedAnswer = answers[question.id];
    if (!selectedAnswer) return;

    setAnsweredQuestions((prev) => new Set(prev).add(question.id));

    if (selectedAnswer === question.correctAnswer) {
      setFeedback((prev) => ({ ...prev, [question.id]: "correct" }));
    } else {
      setFeedback((prev) => ({ ...prev, [question.id]: "incorrect" }));
    }
  };

  const progress = useMemo(() => {
    if (!courseData) return 0;
    return (answeredQuestions.size / courseData.questions.length) * 100;
  }, [answeredQuestions, courseData]);

  const isCompleted = useMemo(() => {
    if (!courseData) return false;
    return answeredQuestions.size === courseData.questions.length;
  }, [answeredQuestions, courseData]);

  if (loading || !courseData) {
    return null; // The loading.tsx file will be displayed
  }

  const titleParts = courseData.title.split("for");

  return (
    <>
      <div className="sticky top-16 z-30">
        <Progress value={progress} className="h-2 w-full rounded-none" />
      </div>
      <main className="flex-grow">
        {heroImage && (
          <div className="relative w-full h-80 md:h-[450px] shadow-lg">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
            <div className="absolute inset-0 bg-primary/40" />
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-4 md:px-6">
                <h1 className="text-4xl md:text-6xl font-bold text-white text-left shadow-md max-w-3xl">
                  {courseData.heroBanner
                    .split(".")
                    .map((part, index, array) =>
                      index === array.length - 1 ? (
                        part
                      ) : (
                        <span key={index}>
                          {part}.<br />
                        </span>
                      )
                    )}
                </h1>
              </div>
            </div>
          </div>
        )}
        <div className="container mx-auto px-4 md:px-6 py-8 lg:py-12">
          <Card className="max-w-4xl mx-auto border-none shadow-xl rounded-2xl -mt-24 lg:-mt-32 relative z-10 bg-white">
            <CardHeader>
              <CardTitle className="text-3xl md:text-4xl font-bold text-primary">
                <span className="text-accent">{titleParts[0]}</span>for
                {titleParts[1]}
              </CardTitle>
              <CardDescription className="pt-2 text-lg text-black">
                {courseData.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-10">
              <div className="flex flex-wrap gap-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="rounded-full shadow-md hover:shadow-lg transition-shadow group"
                    >
                      <Lightbulb className="mr-2 h-4 w-4 text-accent group-hover:text-white" />
                      {courseData.popover.title}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 rounded-xl shadow-lg">
                    <p className="text-sm">{courseData.popover.content}</p>
                  </PopoverContent>
                </Popover>

                <Dialog
                  open={isCaseStudyModalOpen}
                  onOpenChange={setCaseStudyModalOpen}
                >
                  <DialogTrigger asChild>
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full shadow-md hover:shadow-lg transition-shadow">
                      <FileText className="mr-2 h-4 w-4" />
                      {courseData.caseStudy.modalTitle}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md rounded-2xl">
                    <DialogHeader>
                      <DialogTitle className="text-primary">
                        {courseData.caseStudy.title}
                      </DialogTitle>
                    </DialogHeader>
                    <p className="text-black">
                      {courseData.caseStudy.content}
                    </p>
                    <DialogClose asChild>
                      <Button
                        type="button"
                        variant="secondary"
                        className="rounded-full mt-4"
                      >
                        Close
                      </Button>
                    </DialogClose>
                  </DialogContent>
                </Dialog>
              </div>

              <Separator />

              {hotspotImage && (
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-primary">
                    Explore the Data Ecosystem
                  </h3>
                  <div className="relative w-full rounded-2xl overflow-hidden shadow-lg aspect-video">
                    <Image
                      src={hotspotImage.imageUrl}
                      alt={hotspotImage.description}
                      fill
                      className="object-cover"
                      data-ai-hint={hotspotImage.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/10" />
                    {courseData.hotspots.map((hotspot) => (
                      <Popover key={hotspot.id}>
                        <PopoverTrigger asChild>
                          <button
                            className="absolute w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                            style={{
                              top: hotspot.position.top,
                              left: hotspot.position.left,
                            }}
                          >
                            <Plus className="h-5 w-5 text-primary animate-pulse" />
                          </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-64 rounded-xl shadow-lg">
                          <h4 className="font-bold text-primary mb-2">
                            {hotspot.title}
                          </h4>
                          <p className="text-sm text-black/80">
                            {hotspot.content}
                          </p>
                        </PopoverContent>
                      </Popover>
                    ))}
                  </div>
                </div>
              )}

              <Separator />

              <div>
                <h3 className="text-2xl font-bold text-primary mb-4">
                  The Core Pillars of Data Integrity
                </h3>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="font-semibold text-lg hover:no-underline">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-3 rounded-full">
                          <Users className="h-6 w-6 text-primary" />
                        </div>
                        Tenant & Household Data
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pl-16 text-black/80">
                      Ensuring names, contact details, and household
                      compositions are up-to-date is fundamental. This data
                      allows for clear communication, fair tenancy management,
                      and the correct provision of services.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger className="font-semibold text-lg hover:no-underline">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-3 rounded-full">
                          <Database className="h-6 w-6 text-primary" />
                        </div>
                        Property Information
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pl-16 text-black/80">
                      From asset details like EPC ratings and boiler service
                      dates to the specifics of stock condition surveys,
                      accurate property data is essential for planned
                      maintenance, investment decisions, and regulatory
                      compliance.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger className="font-semibold text-lg hover:no-underline">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-3 rounded-full">
                          <ShieldCheck className="h-6 w-6 text-primary" />
                        </div>
                        Compliance and Safety Records
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pl-16 text-black/80">
                      This covers statutory requirements like gas safety, fire
                      risk assessments, and electrical checks. Flawless records
                      in this area are non-negotiable for ensuring resident
                      safety and meeting legal obligations.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              <Separator />

              <div className="p-6 bg-gray-50 rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Building className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary">
                    The Golden Thread
                  </h3>
                </div>
                <p className="text-black/80">
                  In the wake of the Grenfell Tower tragedy, the concept of a
                  'Golden Thread' of building information has become a critical
                  requirement. It means having a complete, accurate, and
                  up-to-date digital record of a building's entire
                  lifecycle—from design and construction to occupation and
                  maintenance. For housing professionals, this isn't just about
                  compliance; it's about{" "}
                  <strong className="text-primary">resident safety</strong>.
                  Maintaining this thread ensures that you always have reliable
                  information about a property's materials, safety systems, and
                  maintenance history, which is essential for{" "}
                  <strong className="text-primary">risk management</strong> and
                  informed decision-making.
                </p>
              </div>

              <Separator />

              <div className="space-y-10">
                <h3 className="text-2xl font-bold text-primary">
                  Check your understanding
                </h3>
                {courseData.questions.map((q, index) => (
                  <div key={q.id}>
                    <p className="font-bold mb-4 text-black">
                      Question {index + 1}: {q.questionText}
                    </p>
                    <RadioGroup
                      value={answers[q.id]}
                      onValueChange={(value) =>
                        setAnswers((prev) => ({ ...prev, [q.id]: value }))
                      }
                      disabled={!!feedback[q.id]}
                      className="space-y-2"
                    >
                      {q.options.map((option) => (
                        <div
                          key={option}
                          className="flex items-center space-x-2"
                        >
                          <RadioGroupItem
                            value={option}
                            id={`${q.id}-${option}`}
                          />
                          <Label
                            htmlFor={`${q.id}-${option}`}
                            className="text-black"
                          >
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                    <Button
                      onClick={() => handleCheckAnswer(q)}
                      disabled={!answers[q.id] || !!feedback[q.id]}
                      className="mt-4 rounded-full shadow-md hover:shadow-lg transition-shadow"
                    >
                      Check Answer
                    </Button>
                    {feedback[q.id] && (
                      <div
                        className={`mt-4 flex items-center gap-2 text-sm p-3 rounded-lg ${
                          feedback[q.id] === "correct"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {feedback[q.id] === "correct" ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          <XCircle className="h-5 w-5" />
                        )}
                        <p>{q.feedback[feedback[q.id]!]}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {isCompleted && (
                <div className="mt-10 p-6 rounded-2xl bg-primary text-primary-foreground text-center space-y-4 shadow-2xl relative overflow-hidden">
                  <Confetti />
                  <Image
                    src="/Me-learning-white.svg"
                    alt="Me Learning Logo"
                    width={150}
                    height={42}
                    className="mx-auto"
                  />
                  <h3 className="text-2xl font-bold mt-4">
                    Thank you for looking at our demo
                  </h3>
                  <p className="text-primary-foreground/80">
                    {courseData.completionMessage}
                  </p>
                  <div className="flex justify-center gap-4 pt-4">
                    <a href="mailto:eva.payton-white@melearning.co.uk">
                      <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full">
                        Get in touch
                      </Button>
                    </a>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer text={courseData.footerText} />
    </>
  );
}
