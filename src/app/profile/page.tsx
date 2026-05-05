"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

interface Profile {
  id: number;
  name: string;
  age: number;
  course: string;
  skills: string[];
  bio: string;
  profileImageUrl: string | null;
  createdAt: string;
}

const skillColors = [
  "bg-neo-yellow text-black",
  "bg-neo-red text-white",
  "bg-neo-cyan text-black",
  "bg-neo-pink text-black",
  "bg-neo-green text-black",
  "bg-neo-orange text-black",
  "bg-neo-purple text-white",
];

function DecorativeShape({
  color,
  size,
  top,
  left,
  rotation,
  delay,
}: {
  color: string;
  size: number;
  top: string;
  left: string;
  rotation: number;
  delay: number;
}) {
  return (
    <div
      className={`absolute ${color} border-[3px] border-neo-blue animate-float`}
      style={{
        width: size,
        height: size,
        top,
        left,
        transform: `rotate(${rotation}deg)`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const raw = typeof window !== "undefined" ? sessionStorage.getItem("neostudent_profile") : null;
    if (!raw) {
      setNotFound(true);
      setIsLoading(false);
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      setProfile(parsed);
    } catch {
      setNotFound(true);
    }
    setIsLoading(false);
  }, []);

  // Loading
  if (isLoading || !profile) {
    return (
      <>
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="inline-block bg-neo-dark-card border-[4px] border-neo-blue neo-shadow p-8">
            <div className="text-4xl mb-4 animate-bounce">⏳</div>
            <p className="font-extrabold text-xl text-white">Loading your profile...</p>
          </div>
        </main>
      </>
    );
  }

  // No profile
  if (notFound) {
    return (
      <>
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="bg-neo-dark-card border-[4px] border-neo-blue neo-shadow p-8 inline-block">
            <div className="text-4xl mb-4">😕</div>
            <p className="font-extrabold text-xl mb-4 text-white">No profile data found!</p>
            <p className="font-medium text-sm mb-6 text-gray-400">
              Fill out the form first to generate your profile.
            </p>
            <button onClick={() => router.push("/")} className="neo-btn bg-neo-blue text-white px-6 py-3 text-sm">
              ← Go Home
            </button>
          </div>
        </main>
      </>
    );
  }

  const formattedDate = new Date(profile.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 pb-16">
        <div className="animate-fade-in-up">
          <div className="bg-neo-dark-card border-[5px] border-neo-blue neo-shadow-lg overflow-hidden relative">
            {/* Decorative shapes — colorful on dark */}
            <DecorativeShape color="bg-neo-yellow" size={60} top="-10px" left="85%" rotation={12} delay={0} />
            <DecorativeShape color="bg-neo-cyan" size={40} top="60%" left="-10px" rotation={-8} delay={0.5} />
            <DecorativeShape color="bg-neo-pink" size={35} top="80%" left="90%" rotation={25} delay={1} />
            <DecorativeShape color="bg-neo-green" size={50} top="10%" left="-5px" rotation={-15} delay={1.5} />

            {/* Header Banner — dark with blue */}
            <div className="bg-neo-blue-dark border-b-[5px] border-neo-blue px-8 py-6 flex flex-col sm:flex-row items-center gap-6 relative z-10">
              {/* Avatar */}
              <div className="shrink-0">
                {profile.profileImageUrl ? (
                  <div className="w-24 h-24 md:w-28 md:h-28 border-[4px] border-neo-blue neo-shadow-sm overflow-hidden bg-neo-dark-input">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={profile.profileImageUrl}
                      alt={profile.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                        target.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-neo-blue font-extrabold text-3xl text-white">${profile.name.charAt(0).toUpperCase()}</div>`;
                      }}
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 md:w-28 md:h-28 border-[4px] border-neo-blue neo-shadow-sm bg-neo-blue flex items-center justify-center">
                    <span className="text-4xl md:text-5xl font-extrabold text-white">
                      {profile.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>

              {/* Name & Info */}
              <div className="flex-1 min-w-0 text-center sm:text-left">
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-none text-white">
                  {profile.name}
                </h1>
                <div className="flex flex-wrap items-center gap-3 mt-3 justify-center sm:justify-start">
                  <span className="bg-neo-blue px-3 py-1 text-sm font-bold uppercase tracking-wide border-[2px] border-neo-blue-light text-white">
                    {profile.course}
                  </span>
                  <span className="bg-neo-dark-input px-3 py-1 text-sm font-bold border-[3px] border-neo-blue text-neo-blue-light">
                    🎂 {profile.age} years old
                  </span>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-8 relative z-10 space-y-8">
              {/* Bio */}
              <div>
                <h2 className="font-extrabold text-xl uppercase tracking-wide mb-3 flex items-center gap-2 text-white">
                  <span className="bg-neo-cyan text-black border-[2px] border-neo-blue w-8 h-8 flex items-center justify-center text-sm">📖</span>
                  About Me
                </h2>
                <div className="bg-neo-dark-input border-[3px] border-neo-blue p-5 neo-shadow-sm">
                  <p className="text-base leading-relaxed font-medium text-gray-300">{profile.bio}</p>
                </div>
              </div>

              {/* Skills — colorful tags */}
              <div>
                <h2 className="font-extrabold text-xl uppercase tracking-wide mb-3 flex items-center gap-2 text-white">
                  <span className="bg-neo-yellow text-black border-[2px] border-neo-blue w-8 h-8 flex items-center justify-center text-sm">⚡</span>
                  Skills
                </h2>
                <div className="flex flex-wrap gap-3">
                  {profile.skills.map((skill, index) => (
                    <span
                      key={index}
                      className={`${skillColors[index % skillColors.length]} border-[3px] border-neo-blue px-4 py-2 font-bold text-sm inline-block hover-wiggle`}
                      style={{ boxShadow: "3px 3px 0px 0px #3B82F6" }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Meta */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-neo-dark-input border-[3px] border-neo-blue p-4" style={{ boxShadow: "3px 3px 0px 0px #3B82F6" }}>
                  <span className="text-xs font-bold uppercase tracking-widest block mb-1 text-neo-blue-light">Profile ID</span>
                  <span className="font-extrabold text-lg text-white">#{profile.id}</span>
                </div>
                <div className="bg-neo-dark-input border-[3px] border-neo-blue p-4" style={{ boxShadow: "3px 3px 0px 0px #3B82F6" }}>
                  <span className="text-xs font-bold uppercase tracking-widest block mb-1 text-neo-blue-light">Created</span>
                  <span className="font-extrabold text-lg text-white">{formattedDate}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 pt-4 border-t-[3px] border-neo-blue">
                <button
                  onClick={() => {
                    sessionStorage.removeItem("neostudent_profile");
                    router.push("/");
                  }}
                  className="neo-btn bg-neo-blue text-white px-6 py-3 text-sm"
                >
                  🏠 Create Another
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert("Profile URL copied! 🔗");
                  }}
                  className="neo-btn bg-neo-cyan text-black px-6 py-3 text-sm"
                >
                  🔗 Copy Link
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Success banner */}
        <div className="mt-10 text-center">
          <div className="inline-block bg-neo-green border-[3px] border-neo-blue px-6 py-3 -rotate-1 text-black font-extrabold" style={{ boxShadow: "4px 4px 0px 0px #3B82F6" }}>
            🎉 Profile generated successfully!
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-neo-black py-6 border-t-[4px] border-neo-blue">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-bold text-sm text-gray-400">NeoStudent © 2024 — Built with ❤️ and thick borders</p>
          <div className="flex gap-2">
            <div className="w-8 h-8 bg-neo-blue border-[2px] border-neo-blue-light" />
            <div className="w-8 h-8 bg-neo-red border-[2px] border-neo-red" />
            <div className="w-8 h-8 bg-neo-cyan border-[2px] border-neo-cyan" />
          </div>
        </div>
      </footer>
    </>
  );
}
