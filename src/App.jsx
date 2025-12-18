import { KeyboardControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { Suspense, useMemo, useState } from "react";
import { Experience } from "./components/Experience";

export const Controls = {
  forward: "forward",
  back: "back",
  left: "left",
  right: "right",
  jump: "jump",
};

function App() {
  const [currentTurns, setCurrentTurns] = useState(0);
  const [bestTurns, setBestTurns] = useState(0);
  const [showWelcome, setShowWelcome] = useState(true);

  const map = useMemo(
    () => [
      { name: Controls.forward, keys: ["ArrowUp", "KeyW"] },
      { name: Controls.back, keys: ["ArrowDown", "KeyS"] },
      { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
      { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
      { name: Controls.jump, keys: ["Space"] },
    ],
    []
  );

  return (
    <KeyboardControls map={map}>
      <div
        style={{
          width: "100vw",
          height: "100vh",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            padding: "8px 12px",
            background: "rgba(0, 0, 0, 0.6)",
            color: "white",
            fontFamily: "sans-serif",
            fontSize: 14,
            borderRadius: 4,
            zIndex: 10,
          }}
        >
          <div>Обороты: {currentTurns}</div>
          <div>Рекорд: {bestTurns}</div>
        </div>

        {showWelcome && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0, 0, 0, 0.65)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 20,
            }}
          >
            <div
              style={{
                maxWidth: 420,
                background: "white",
                borderRadius: 8,
                padding: "20px 24px",
                boxShadow:
                  "0 10px 30px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.05)",
                fontFamily: "sans-serif",
                color: "#111827",
              }}
            >
              <h2
                style={{
                  margin: "0 0 8px",
                  fontSize: 20,
                  fontWeight: 600,
                }}
              >
                Добро пожаловать!
              </h2>
              <p style={{ margin: "0 0 8px", fontSize: 14, lineHeight: 1.5 }}>
                Управляй синим кубиком и не дай ему упасть с зелёной платформы.
              </p>
              <p style={{ margin: "0 0 8px", fontSize: 14, lineHeight: 1.5 }}>
                При клике по кубику запускается вращающийся рычаг. Задача —
                продержаться как можно дольше и набрать больше оборотов до
                падения.
              </p>
              <p style={{ margin: "0 0 12px", fontSize: 13, lineHeight: 1.5 }}>
                Управление: WASD или стрелки — движение, пробел — прыжок.
              </p>
              <button
                type="button"
                onClick={() => setShowWelcome(false)}
                style={{
                  marginTop: 4,
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: "none",
                  background:
                    "linear-gradient(135deg, #4f46e5, #6366f1, #ec4899)",
                  color: "white",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Играть
              </button>
            </div>
          </div>
        )}

        <Canvas shadows camera={{ position: [10, 10, 10], fov: 30 }}>
          <color attach="background" args={["#ececec"]} />
          <Suspense>
            <Physics debug>
              <Experience
                onTurnChange={setCurrentTurns}
                onGameEnd={(turns) =>
                  setBestTurns((prev) => (turns > prev ? turns : prev))
                }
                onGameReset={() => setCurrentTurns(0)}
              />
            </Physics>
          </Suspense>
        </Canvas>
      </div>
    </KeyboardControls>
  );
}

export default App;