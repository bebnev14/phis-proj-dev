import React, { useRef, useEffect } from "react";
import '../styles/pendulum.css';

export default function RealisticPendulum({ 
  L = 1.5, 
  initialAngleDeg = 45, 
  G = 9.81 
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let lastTime = null;
    let accumulator = 0;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const w = canvas.width = 1300;
    const h = canvas.height = 820;

    // =============================
    // ПАРАМЕТРЫ ИЗ ПРОПСОВ
    // =============================
    const initialPhi = (initialAngleDeg * Math.PI) / 180;
    const DT = 1 / 240;
    const PX_PER_M = 400;

    const bob = {
      phi: initialPhi,
      omega: 0,
      alpha: 0
    };

    let t = 0;
    let lastPhi = bob.phi;
    let crossings = [];

    // =============================
    // DRAW
    // =============================
    function drawPendulum() {
      const Lpx = L * PX_PER_M;
      const x = Math.sin(bob.phi) * Lpx;
      const y = Math.cos(bob.phi) * Lpx;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(x, y);
      ctx.strokeStyle = "#ff4444";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.beginPath();
      ctx.fillStyle = "#e5e7eb";
      ctx.arc(x, y, 12, 0, Math.PI * 2);
      ctx.fill();
    }

    // =============================
    // PHYSICS
    // =============================
    function updatePhysics(DT) {
      bob.alpha = -(G / L) * Math.sin(bob.phi);
      bob.omega += bob.alpha * DT;
      bob.phi += bob.omega * DT;
      t += DT;

      // Детекция прохождения через вертикаль (для периода)
      if (lastPhi < 0 && bob.phi >= 0 && bob.omega > 0) {
        crossings.push(t);
        if (crossings.length >= 2) {
          const T = crossings[crossings.length - 1] - crossings[crossings.length - 2];
          console.log(`Измеренный период: ${T.toFixed(4)} с`);
        }
      }
      lastPhi = bob.phi;
    }

    // =============================
    // LOOP
    // =============================
    let frameId;

    function loop(time) {
      if (!lastTime) lastTime = time;
      const dt = (time - lastTime) / 1000;
      accumulator += dt;

      while (accumulator >= DT) {
        updatePhysics(DT);
        accumulator -= DT;
      }
      lastTime = time;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.translate(w / 2, 0);        // pivot вверху по центру

      drawPendulum();

      frameId = requestAnimationFrame(loop);
    }

    // Теоретический период (малые углы)
    const theoreticalPeriod = 2 * Math.PI * Math.sqrt(L / G);
    console.log(`Теоретический период (малые углы): ${theoreticalPeriod.toFixed(4)} с`);
    console.log(`Начальный угол: ${initialAngleDeg}° (${initialPhi.toFixed(3)} рад)`);

    requestAnimationFrame(loop);

    return () => cancelAnimationFrame(frameId);
  }, []); // Пустой массив — перемонтирование по key гарантирует новый запуск

  return (
    <div className="pendulum">
      <canvas 
        ref={canvasRef} 
        className="shadow rounded-2xl block mx-auto"
        style={{ 
        //   background: "#3e4b4e",
          width: "100%",
          height: "100%",
          // aspectRatio: "1300 / 820"    // сохраняет пропорции без искажений
        }} 
      />
      
    </div>
  );
}