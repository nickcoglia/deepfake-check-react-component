import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Real or generated?</h1>
      <p>What deepfakes are, how to spot them, and a detector you can try on any image.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Detectors give probabilities, not certainty.</small></p>
    </main>
  );
}
