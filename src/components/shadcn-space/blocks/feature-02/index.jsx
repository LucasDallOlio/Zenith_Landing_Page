"use client";
import Feature from "@/components/shadcn-space/blocks/feature-02/feature";
import {
    Box,
    CirclePlay,
    CodeXml,
} from "lucide-react"

const featureData = [
    {
      icon: Box,
      title: "Stay in the zone, every single session.",
      content: "Block distractions and enter deep focus mode with structured work sessions designed to keep developers in flow state longer and more consistently.",
    },
    {
      icon: CirclePlay,
      title: "Track your focus time and progress.",
      content: "Visualize your productivity patterns with real-time session tracking, helping you understand when you focus best and where your time actually goes.",
    },
    {
      icon: CodeXml,
      title: "Built for the way developers work.",
      content: "Seamlessly integrates into your dev workflow with Pomodoro timers, task prioritization, and focus insights — so you ship more with less mental noise.",
    }
];

const Feature02 = () => {
  return (
    <>
      <Feature featureData={featureData} />
    </>
  );
};

export default Feature02;
