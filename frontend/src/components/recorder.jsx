import { useEffect, useRef, useState } from "react";

export default function Recorder({ autoStart, questionCode, onSaved }) {
  const mediaRecorder = useRef(null);
  const chunks = useRef([]);
  const timerRef = useRef(null);

  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioURL, setAudioURL] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  /* AUTO START */
  useEffect(() => {
    if (autoStart) startRecording();
    return stopRecording;
    // eslint-disable-next-line
  }, [autoStart]);

  /* START RECORDING */
  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    mediaRecorder.current = new MediaRecorder(stream);
    chunks.current = [];

    mediaRecorder.current.ondataavailable = e => {
      chunks.current.push(e.data);
    };

    mediaRecorder.current.onstop = () => {
      const blob = new Blob(chunks.current, { type: "audio/webm" });
      setAudioBlob(blob);
      setAudioURL(URL.createObjectURL(blob));
    };

    mediaRecorder.current.start();
    setRecording(true);

    timerRef.current = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
  };

  /* STOP RECORDING */
  const stopRecording = () => {
    if (mediaRecorder.current && recording) {
      mediaRecorder.current.stop();
      setRecording(false);
      clearInterval(timerRef.current);
    }
  };

  /* SUBMIT TO BACKEND */
  const submitRecording = async () => {
    if (!audioBlob || !questionCode) return;

    setSubmitting(true);

    const formData = new FormData();
    formData.append("question_code", questionCode);
    formData.append("audio", audioBlob);

    await fetch("http://127.0.0.1:8000/api/read-aloud-answer", {
      method: "POST",
      body: formData,
    });

    setSubmitting(false);
    setSeconds(0);

    if (onSaved) onSaved(); // refresh frontend list
  };

  const formatTime = s => `00:${String(s).padStart(2, "0")}`;

  return (
    <div className="mt-6 border-2 border-dashed border-blue-400 rounded-xl p-4">

      {/* TIMER */}
      <div className="flex justify-between text-sm text-gray-600 mb-2">
        <span>{formatTime(seconds)}</span>
        <span>00:40</span>
      </div>

      {/* PROGRESS LINE */}
      <div className="h-[2px] bg-blue-600 w-full mb-3" />

      {/* RECORDING STATUS */}
      {recording && (
        <div className="text-center text-red-500 text-sm font-medium">
          🔴 Recording...
        </div>
      )}

      {/* STOP BUTTON */}
      {recording && (
        <div className="flex justify-center mt-4">
          <button
            onClick={stopRecording}
            className="px-6 py-2 bg-red-600 text-white rounded-lg"
          >
            Stop Recording
          </button>
        </div>
      )}

      {/* PLAYBACK */}
      {/* PLAYBACK */}
{audioURL && (
  <>
    <audio controls src={audioURL} className="mt-4 w-full" />

    <div className="flex justify-center gap-4 mt-4">
      <button
        disabled={submitting}
        onClick={submitRecording}
        className="px-6 py-2 bg-green-600 text-white rounded-lg"
      >
        {submitting ? "Saving..." : "Submit Answer"}
      </button>

      <button
        onClick={() => {
          setAudioBlob(null);
          setAudioURL(null);
          setSeconds(0);
          startRecording();
        }}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg"
      >
        Record Again
      </button>
    </div>
  </>
)}

    </div>
  );
}
