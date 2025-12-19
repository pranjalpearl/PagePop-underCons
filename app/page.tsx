"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function UnderConstruction() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!email) return;

  try {
    const res = await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (res.ok) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail("");
      }, 3000);
    }
  } catch (error) {
    console.error("Error sending email");
  }
};


  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-background px-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float-slow" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl w-full mx-auto text-center space-y-8">
        {/* Logo/Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-20 h-20 bg-primary rounded-xl flex items-center justify-center transform rotate-6 transition-transform hover:rotate-12">
              <svg className="w-12 h-12 text-primary-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Main heading */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
            The Page Pop
            <br />
            <span className="text-muted-foreground">Is Coming Soon</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {
              "We're working hard to bring you an exceptional experience. Stay tuned for our launch!"
            }
          </p>
        </div>

        {/* Email notification signup */}
        <div className="max-w-md mx-auto">
          <p className="text-sm text-muted-foreground mb-4">
            Get notified when we launch
          </p>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1"
            />
            <Button type="submit" size="lg" className="px-8">
              Notify Me
            </Button>
          </form>
          {isSubmitted && (
            <p className="text-sm text-primary mt-3 animate-fade-in">
              {"✓ Thanks! We'll notify you when we launch."}
            </p>
          )}
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-4 pt-8">
          {/* Phone */}
          <p
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-accent transition-colors cursor-pointer"
            role="button"
            aria-label="Call us"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.56 1 1 0 01-.25 1.01z" />
            </svg>
            <span className="text-sm font-medium">+91-9864430084</span>
          </p>

          {/* Email */}
          <p
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-accent transition-colors cursor-pointer"
            role="button"
            aria-label="Email us"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            <span className="text-sm font-medium">info@thepagepop.com</span>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-sm text-muted-foreground">
          {" "}
          © 2025 Page Pop LLP. All Rights Reserved
        </p>
      </div>
    </div>
  );
}
