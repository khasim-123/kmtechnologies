import { Smartphone, ShieldCheck, Rocket, GraduationCap, FileText, Mic, Video, Code2, Users, Briefcase, MapPin, Layers, MessageCircle, Phone, Calculator, BookOpen } from "lucide-react";
import type { HeroFloat } from "../components/fx/PageHero";
import appPhoto from "../assets/photos/mobile-app-in-hand.webp";
import projectPhoto from "../assets/photos/students-prototype-demo.webp";
import classPhoto from "../assets/photos/mentor-guiding-students.webp";
import teamPhoto from "../assets/photos/team-whiteboard.webp";
import supportPhoto from "../assets/photos/support-headset.webp";
import officePhoto from "../assets/photos/developers-office.webp";
import codingPhoto from "../assets/photos/student-coding-laptop.webp";

interface HeroMedia { image: string; imagePosition: string; imageAlt: string; floats: HeroFloat[] }

/**
 * Hero photo and floating cards for each inner page (Unsplash License stock photos, see ASSET_SOURCES.md).
 * Kept in one place so every page hero looks consistent.
 */
export const HERO_MEDIA = {
  apps: {
    image: appPhoto, imagePosition: "50% 45%", imageAlt: "A hand holding a phone showing a dashboard app",
    floats: [
      { icon: Smartphone, title: "Android + iOS", sub: "Web, mobile and admin panel" },
      { icon: ShieldCheck, title: "Tested before launch", sub: "QA on real devices" },
      { icon: Rocket, title: "Store publishing", sub: "We handle the release" },
    ],
  },
  projects: {
    image: projectPhoto, imagePosition: "38% 22%", imageAlt: "Students demonstrating their project prototypes",
    floats: [
      { icon: GraduationCap, title: "B.Tech · M.Tech · MCA · BCA", sub: "Guided start to finish" },
      { icon: FileText, title: "Report + PPT", sub: "Ready for review" },
      { icon: Mic, title: "Mock viva", sub: "Before the real one" },
    ],
  },
  mentoring: {
    image: classPhoto, imagePosition: "72% 30%", imageAlt: "A teacher guiding students at computers in a lab",
    floats: [
      { icon: Video, title: "Live 1:1 sessions", sub: "Online or in person" },
      { icon: Code2, title: "Real code reviews", sub: "On your own projects" },
    ],
  },
  courses: {
    image: codingPhoto, imagePosition: "55% 45%", imageAlt: "A student writing code on a laptop",
    floats: [
      { icon: Users, title: "Small batches", sub: "Personal attention" },
      { icon: Briefcase, title: "Career coaching", sub: "Resume and interviews" },
      { icon: BookOpen, title: "Project-based", sub: "Build real apps" },
    ],
  },
  about: {
    image: teamPhoto, imagePosition: "45% 50%", imageAlt: "A team planning work at a whiteboard",
    floats: [
      { icon: MapPin, title: "Based in Hyderabad", sub: "Working with clients anywhere" },
      { icon: Layers, title: "Build · Mentor · Deliver", sub: "One senior team" },
    ],
  },
  contact: {
    image: supportPhoto, imagePosition: "60% 50%", imageAlt: "A headset next to a laptop",
    floats: [
      { icon: MessageCircle, title: "Free consultation", sub: "Honest advice, no obligation" },
      { icon: Phone, title: "Call or WhatsApp", sub: "+91 78158 55787" },
    ],
  },
  pricing: {
    image: officePhoto, imagePosition: "50% 50%", imageAlt: "A software team working at their desks",
    floats: [{ icon: Calculator, title: "Clear quotes", sub: "After a free consultation" }],
  },
  students: {
    image: codingPhoto, imagePosition: "60% 50%", imageAlt: "A student writing code on a laptop",
    floats: [{ icon: Code2, title: "Project-based", sub: "Build real apps" }],
  },
} satisfies Record<string, HeroMedia>;
