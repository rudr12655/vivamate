"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const subjectOptions: Record<string, string[]> = {
  "9": ["Science", "Computer"],
  "10": ["Science", "Computer"],
  "11": ["Physics", "Chemistry", "Biology", "Computer Science"],
  "12": ["Physics", "Chemistry", "Biology", "Computer Science"],
};

const chapterOptions: Record<string, Record<string, string[]>> = {
  "9": {
    Science: [
      "Matter in Our Surroundings",
      "Atoms and Molecules",
      "The Fundamental Unit of Life",
      "Tissues",
      "Motion",
      "Force and Laws of Motion",
    ],
    Computer: [
      "Computer Basics",
      "Internet and Web",
      "Programming Basics",
    ],
  },

  "10": {
    Science: [
      "Electricity",
      "Light",
      "Life Processes",
      "Acids, Bases and Salts",
      "Chemical Reactions",
    ],
    Computer: [
      "Computer Basics",
      "Internet and Web",
      "Programming Basics",
    ],
  },

  "11": {
    Physics: [
      "Units and Measurements",
      "Motion in a Straight Line",
      "Laws of Motion",
      "Work, Energy and Power",
      "Gravitation",
      "Thermodynamics",
    ],
    Chemistry: [
      "Some Basic Concepts of Chemistry",
      "Structure of Atom",
      "Classification of Elements",
      "Chemical Bonding",
      "States of Matter",
      "Thermodynamics",
    ],
    Biology: [
      "The Living World",
      "Biological Classification",
      "Plant Kingdom",
      "Animal Kingdom",
      "Cell: The Unit of Life",
      "Biomolecules",
    ],
    "Computer Science": [
      "Computer System Overview",
      "Python Basics",
      "Flow of Control",
      "Functions",
      "Data Structures",
    ],
  },

  "12": {
    Physics: [
      "Electric Charges and Fields",
      "Current Electricity",
      "Ray Optics",
      "Wave Optics",
      "Semiconductors",
    ],
    Chemistry: [
      "Solutions",
      "Electrochemistry",
      "Chemical Kinetics",
      "Coordination Compounds",
      "Organic Chemistry Basics",
    ],
    Biology: [
      "Reproduction",
      "Genetics",
      "Human Health and Disease",
      "Biotechnology",
      "Ecology",
    ],
    "Computer Science": [
      "Python Revision",
      "Functions",
      "File Handling",
      "SQL",
      "Computer Networks",
    ],
  },
};

export default function SetupPage() {
  const router = useRouter();

  const [classLevel, setClassLevel] = useState("10");
  const [subject, setSubject] = useState("Science");
  const [chapter, setChapter] = useState("Electricity");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questionCount, setQuestionCount] = useState("3");

  function handleClassChange(selectedClass: string) {
    const firstSubject = subjectOptions[selectedClass][0];
    const firstChapter = chapterOptions[selectedClass][firstSubject][0];

    setClassLevel(selectedClass);
    setSubject(firstSubject);
    setChapter(firstChapter);
  }

  function handleSubjectChange(selectedSubject: string) {
    const firstChapter = chapterOptions[classLevel][selectedSubject][0];

    setSubject(selectedSubject);
    setChapter(firstChapter);
  }

  function handleStartPractice(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams({
      classLevel,
      subject,
      chapter,
      difficulty,
      count: questionCount,
    });

    router.push(`/practice?${params.toString()}`);
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">VivaMate</p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Set up your practice
          </h1>

          <p className="mt-3 text-slate-600">
            Choose your class, subject, chapter, and difficulty level.
          </p>
        </div>

        <form
          onSubmit={handleStartPractice}
          className="rounded-2xl bg-white p-6 shadow-sm"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">Class</label>

              <select
                value={classLevel}
                onChange={(event) => handleClassChange(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Subject</label>

              <select
                value={subject}
                onChange={(event) => handleSubjectChange(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                {subjectOptions[classLevel].map((subjectName) => (
                  <option key={subjectName} value={subjectName}>
                    {subjectName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Chapter</label>

              <select
                value={chapter}
                onChange={(event) => setChapter(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                {chapterOptions[classLevel][subject].map((chapterName) => (
                  <option key={chapterName} value={chapterName}>
                    {chapterName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Difficulty
              </label>

              <select
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Board Level">Board Level</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Number of questions
              </label>

              <select
                value={questionCount}
                onChange={(event) => setQuestionCount(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="3">3 Questions</option>
                <option value="5">5 Questions</option>
                <option value="10">10 Questions</option>
              </select>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
            VivaMate currently focuses on Science, Computer, and practical-based
            subjects where viva-style questions are more useful.
          </div>

          <button
            type="submit"
            className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Start Practice
          </button>
        </form>
      </section>
    </main>
  );
}