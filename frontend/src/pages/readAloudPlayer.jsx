import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Recorder from "../components/recorder";

export default function ReadAloudPlayer() {
  const { id } = useParams();

  const [question, setQuestion] = useState(null);
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState([]);

  /* ---------- FETCH QUESTION ---------- */
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/read-alouds/${id}`)
      .then(res => res.json())
      .then(setQuestion);
  }, [id]);

  /* ---------- FETCH PREVIOUS ANSWERS ---------- */
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/read-aloud-answer/${id}`)
      .then(res => res.json())
      .then(setAnswers);
  }, [id]);

  if (!question) return null;

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-8">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Read Aloud</h2>
          <span className="text-sm text-gray-500">
            {question.question_code} · {question.difficulty}
          </span>
        </div>

        {/* QUESTION CARD */}
        <div className="relative bg-white rounded-2xl shadow-md overflow-hidden">

          {/* PARAGRAPH */}
          <div className="px-10 py-10 min-h-[260px]">
            <p className="text-[18px] leading-[1.9] text-gray-800">
              {question.content}
            </p>
          </div>

          {/* LIGHT BLUR + PLAY */}
          {!started && (
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] flex flex-col items-center justify-center">
              <button
                onClick={() => setStarted(true)}
                className="w-16 h-16 rounded-full bg-blue-600 text-white text-3xl shadow-lg hover:scale-105 transition"
              >
                ▶
              </button>

              <p className="mt-3 text-gray-700 font-medium">
                Click to Start
              </p>

              <p className="text-sm text-gray-500">
                Skip preparation time
              </p>
            </div>
          )}
        </div>

        {/* 🎤 RECORDER */}
        {started && (
          <Recorder
            autoStart
            questionCode={question.question_code}
            onSaved={() => {
              // refresh answers after save
              fetch(`http://127.0.0.1:8000/api/read-aloud-answer/${id}`)
                .then(res => res.json())
                .then(setAnswers);
            }}
          />
        )}

        {/* 🎧 PREVIOUS ATTEMPTS */}
        {answers.length > 0 && (
          <div className="mt-10 bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">Previous Attempts</h3>

            {answers.map(a => (
              <audio
                key={a.id}
                controls
                src={`http://127.0.0.1:8000/storage/${a.audio_path}`}
                className="mb-3 w-full"
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
