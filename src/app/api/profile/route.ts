import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, age, course, skills, bio, profileImageUrl } = body;

    // Validation
    if (!name || !age || !course || !skills || !bio) {
      return NextResponse.json(
        { error: "Name, age, course, skills, and bio are required fields." },
        { status: 400 }
      );
    }

    if (typeof age !== "number" || age < 1 || age > 150) {
      return NextResponse.json(
        { error: "Age must be a valid number between 1 and 150." },
        { status: 400 }
      );
    }

    // Process and return structured profile
    const skillsList = skills
      .split(",")
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 0);

    const profile = {
      id: Date.now(),
      name: name.trim(),
      age,
      course: course.trim(),
      skills: skillsList,
      bio: bio.trim(),
      profileImageUrl: profileImageUrl?.trim() || null,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, profile }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
