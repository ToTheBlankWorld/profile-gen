"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

interface FormErrors {
  name?: string;
  age?: string;
  course?: string;
  skills?: string;
  bio?: string;
}

export default function HomePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "",
    skills: "",
    bio: "",
    profileImageUrl: "",
  });

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required!";
    else if (formData.name.trim().length < 2) newErrors.name = "At least 2 characters.";

    const ageNum = parseInt(formData.age);
    if (!formData.age) newErrors.age = "Age is required!";
    else if (isNaN(ageNum) || ageNum < 1 || ageNum > 150) newErrors.age = "Enter a valid age (1-150).";

    if (!formData.course.trim()) newErrors.course = "Course is required!";
    if (!formData.skills.trim()) newErrors.skills = "Add at least one skill!";
    if (!formData.bio.trim()) newErrors.bio = "Tell us about yourself!";
    else if (formData.bio.trim().length < 10) newErrors.bio = "At least 10 characters.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError(null);
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          age: parseInt(formData.age),
          course: formData.course.trim(),
          skills: formData.skills.trim(),
          bio: formData.bio.trim(),
          profileImageUrl: formData.profileImageUrl.trim() || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError(data.error || "Something went wrong!");
        setIsSubmitting(false);
        return;
      }

      sessionStorage.setItem("neostudent_profile", JSON.stringify(data.profile));
      router.push("/profile");
    } catch {
      setApiError("Network error. Please try again.");
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 pb-16">
        {/* Hero Section — black base, blue accents */}
        <section className="mb-10">
          <div className="relative bg-neo-dark-card border-[4px] border-neo-blue neo-shadow-lg p-8 md:p-12 overflow-hidden">
            {/* Decorative shapes — colorful on dark bg */}
            <div className="absolute top-4 right-4 w-16 h-16 bg-neo-red border-[3px] border-neo-blue rotate-12 animate-float" />
            <div className="absolute bottom-6 right-24 w-10 h-10 bg-neo-cyan border-[3px] border-neo-blue -rotate-6 animate-float" style={{ animationDelay: "1s" }} />
            <div className="absolute top-8 right-48 w-8 h-8 bg-neo-pink border-[3px] border-neo-blue rotate-45 animate-float" style={{ animationDelay: "2s" }} />
            <div className="absolute bottom-4 left-1/2 w-12 h-12 bg-neo-green border-[3px] border-neo-blue -rotate-12 animate-float" style={{ animationDelay: "0.5s" }} />

            <div className="relative z-10">
              <div className="inline-block bg-neo-blue px-3 py-1 text-xs font-bold uppercase tracking-widest mb-4 text-white">
                🎓 Student Profile Generator
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-none mb-4 text-white">
                Build Your<br />
                <span className="bg-neo-blue border-[3px] border-neo-blue-light px-3 inline-block mt-2 -rotate-1">
                  NeoProfile
                </span>
              </h1>
              <p className="text-lg md:text-xl font-semibold max-w-lg mt-4 text-gray-300">
                Enter your details below and generate a stunning student profile card with bold neobrutalism vibes. ✨
              </p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              <div className="bg-neo-dark-card border-[4px] border-neo-blue neo-shadow p-6 md:p-8 space-y-6">
                <h2 className="text-2xl font-extrabold border-b-[4px] border-neo-blue pb-3 text-white">
                  📝 Your Details
                </h2>

                {apiError && (
                  <div className="bg-neo-red border-[3px] border-neo-blue p-4 font-bold text-sm text-white">
                    ❌ {apiError}
                  </div>
                )}

                {/* Name */}
                <div>
                  <label className="block font-bold text-sm uppercase tracking-wide mb-2 text-gray-300">
                    Full Name <span className="text-neo-red">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="e.g. Alex Johnson"
                    className={`w-full px-4 py-3 text-base neo-input ${errors.name ? "!border-neo-red" : ""}`}
                  />
                  {errors.name && <p className="text-neo-red font-bold text-sm mt-1">{errors.name}</p>}
                </div>

                {/* Age & Course */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-bold text-sm uppercase tracking-wide mb-2 text-gray-300">
                      Age <span className="text-neo-red">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleChange("age", e.target.value)}
                      placeholder="e.g. 21"
                      min="1"
                      max="150"
                      className={`w-full px-4 py-3 text-base neo-input ${errors.age ? "!border-neo-red" : ""}`}
                    />
                    {errors.age && <p className="text-neo-red font-bold text-sm mt-1">{errors.age}</p>}
                  </div>
                  <div>
                    <label className="block font-bold text-sm uppercase tracking-wide mb-2 text-gray-300">
                      Course <span className="text-neo-red">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.course}
                      onChange={(e) => handleChange("course", e.target.value)}
                      placeholder="e.g. Computer Science"
                      className={`w-full px-4 py-3 text-base neo-input ${errors.course ? "!border-neo-red" : ""}`}
                    />
                    {errors.course && <p className="text-neo-red font-bold text-sm mt-1">{errors.course}</p>}
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <label className="block font-bold text-sm uppercase tracking-wide mb-2 text-gray-300">
                    Skills <span className="text-neo-red">*</span>
                    <span className="text-xs font-normal normal-case text-gray-500 ml-2">(comma separated)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.skills}
                    onChange={(e) => handleChange("skills", e.target.value)}
                    placeholder="e.g. React, Python, UI Design, Node.js"
                    className={`w-full px-4 py-3 text-base neo-input ${errors.skills ? "!border-neo-red" : ""}`}
                  />
                  {errors.skills && <p className="text-neo-red font-bold text-sm mt-1">{errors.skills}</p>}
                </div>

                {/* Bio */}
                <div>
                  <label className="block font-bold text-sm uppercase tracking-wide mb-2 text-gray-300">
                    Short Bio <span className="text-neo-red">*</span>
                  </label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => handleChange("bio", e.target.value)}
                    placeholder="Tell us about yourself — your passions, goals, and what makes you unique..."
                    rows={4}
                    className={`w-full px-4 py-3 text-base neo-input resize-none ${errors.bio ? "!border-neo-red" : ""}`}
                  />
                  {errors.bio && <p className="text-neo-red font-bold text-sm mt-1">{errors.bio}</p>}
                </div>

                {/* Profile Image URL */}
                <div>
                  <label className="block font-bold text-sm uppercase tracking-wide mb-2 text-gray-300">
                    Profile Image URL
                    <span className="text-xs font-normal normal-case text-gray-500 ml-2">(optional)</span>
                  </label>
                  <input
                    type="url"
                    value={formData.profileImageUrl}
                    onChange={(e) => handleChange("profileImageUrl", e.target.value)}
                    placeholder="https://example.com/your-photo.jpg"
                    className="w-full px-4 py-3 text-base neo-input"
                  />
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 text-lg font-extrabold uppercase tracking-wider neo-btn ${
                      isSubmitting ? "bg-gray-700 cursor-not-allowed text-gray-400" : "bg-neo-blue hover:bg-neo-blue-light text-white"
                    }`}
                  >
                    {isSubmitting ? "⏳ Generating..." : "🚀 Generate Profile"}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Sidebar — dark cards with colorful accents */}
          <div className="space-y-6">
            <div className="bg-neo-dark-card border-[4px] border-neo-cyan p-6" style={{ boxShadow: "5px 5px 0px 0px #06B6D4" }}>
              <h3 className="font-extrabold text-lg mb-3 text-neo-cyan">💡 Pro Tips</h3>
              <ul className="space-y-3 text-sm font-medium text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="bg-neo-yellow text-black border-[2px] border-neo-blue px-1.5 py-0.5 text-xs font-bold shrink-0">1</span>
                  Use a clear photo for your profile
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-neo-yellow text-black border-[2px] border-neo-blue px-1.5 py-0.5 text-xs font-bold shrink-0">2</span>
                  List 4-6 skills for the best display
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-neo-yellow text-black border-[2px] border-neo-blue px-1.5 py-0.5 text-xs font-bold shrink-0">3</span>
                  Keep your bio concise but personality-rich
                </li>
              </ul>
            </div>

            <div className="bg-neo-dark-card border-[4px] border-neo-pink p-6" style={{ boxShadow: "5px 5px 0px 0px #FF90B3" }}>
              <h3 className="font-extrabold text-lg mb-3 text-neo-pink">🎨 Design Style</h3>
              <p className="text-sm font-medium leading-relaxed text-gray-300">
                Your profile will be rendered in a bold <strong className="text-white">neobrutalism</strong> style — thick borders, hard shadows, bright colors on a dark canvas. 🙌
              </p>
            </div>

            <div className="bg-neo-dark-card border-[4px] border-neo-green p-6" style={{ boxShadow: "5px 5px 0px 0px #22C55E" }}>
              <h3 className="font-extrabold text-lg mb-3 text-neo-green">⚡ Powered By</h3>
              <div className="flex flex-wrap gap-2">
                {["Next.js", "React", "Tailwind"].map((tech) => (
                  <span key={tech} className="bg-neo-dark-input border-[2px] border-neo-blue px-2 py-1 text-xs font-bold text-neo-blue-light">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer — black with blue accent */}
      <footer className="bg-neo-black py-6 border-t-[4px] border-neo-blue">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-bold text-sm text-gray-400">
            NeoStudent © 2024 — Built with ❤️ and thick borders
          </p>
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
