import React, { useEffect, useRef, useState } from 'react';


export default function PortfolioHero() {
  const canvasRef = useRef(null);
  const pcRef = useRef(null);

  const rotation = useRef({ x: 0, y: 0 });
  const targetRotation = useRef({ x: 0, y: 0 });

  // Typing effect
// Typing effect
const fullName = "Priyanshu Verma";
const [typedName, setTypedName] = useState("");

useEffect(() => {
  let isDeleting = false;
  let charIndex = 0;
  let timeout;

  const type = () => {
    if (!isDeleting) {
      charIndex++;
      setTypedName(fullName.slice(0, charIndex));
      if (charIndex === fullName.length) {
        isDeleting = true;
        timeout = setTimeout(type, 1000); // Pause after typing
        return;
      }
      timeout = setTimeout(type, 150);
    } else {
      charIndex--;
      setTypedName(fullName.slice(0, charIndex));
      if (charIndex === 0) {
        isDeleting = false;
        timeout = setTimeout(type, 500); // Pause before typing again
        return;
      }
      timeout = setTimeout(type, 100);
    }
  };

  timeout = setTimeout(type, 500); // Initial delay

  return () => clearTimeout(timeout);
}, []);


  // PC rotation
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = ((e.clientX / window.innerWidth) - 0.5) * 180; // X rotation
      const y = ((e.clientY / window.innerHeight) - 0.5) * 60; // Y rotation
      targetRotation.current = { x: y, y: x };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const animatePC = () => {
      rotation.current.x += (targetRotation.current.x - rotation.current.x) * 0.2;
      rotation.current.y += (targetRotation.current.y - rotation.current.y) * 0.2;

      if (pcRef.current) {
        pcRef.current.style.transform = `rotateX(${-rotation.current.x}deg) rotateY(${rotation.current.y}deg)`;
      }
      requestAnimationFrame(animatePC);
    };
    animatePC();
  }, []);

  // Full-page neon waves
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const waves = [];
    const waveCount = 7;
    for (let i = 0; i < waveCount; i++) {
      waves.push({
        y: (canvas.height / waveCount) * i + 50,
        length: 0.005 + i * 0.0005,
        amplitude: 80 + i * 10,
        color: 'hsla(260, 100%, 60%, 0.3)',
      });
    }

    let offset = 0;

    const animate = () => {
      ctx.fillStyle = 'rgba(10,10,15,0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const pcRect = pcRef.current?.getBoundingClientRect();
      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.lineWidth = 2;
        for (let x = 0; x < canvas.width; x++) {
          let y = wave.y + Math.sin(x * wave.length + offset) * wave.amplitude;
          if (pcRect) {
            const dx = Math.abs(x - (pcRect.left + pcRect.width / 2));
            const glow = Math.min(0.25, 300 / (dx + 1));
            y -= glow * 20;
          }
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.color;
        ctx.shadowColor = 'rgba(124, 58, 237, 0.7)';
        ctx.shadowBlur = 25;
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      offset += 0.03;
      requestAnimationFrame(animate);
    };

    animate();
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0f] flex flex-col items-center justify-center text-center px-8 pt-15">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-3 whitespace-nowrap">
          Hi, I'm <span className="text-purple-500">{typedName}</span>
          <span className="animate-blink">|</span>
        </h1>

        <p className="text-xl md:text-2xl text-white mb-2 leading-relaxed">
          I develop modern, user-friendly interfaces and web applications
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:-translate-y-1"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border-2 border-purple-600 rounded-full text-white font-semibold hover:bg-purple-600 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:-translate-y-1"
          >
            Get In Touch
          </a>
        </div>
      </div>

      <div className="relative z-10 w-[500px] md:w-[600px] lg:w-[700px] h-[400px] md:h-[500px] lg:h-[600px]">
        <img
          ref={pcRef}
          src={'https://res.cloudinary.com/levo127/image/upload/v1759243042/gaming_xwslac.png'}
          alt="PC"
          className="w-full h-full object-contain rounded-2xl shadow-2xl transition-transform duration-100"
        />
      <div className="absolute inset-0 rounded-2xl bg-purple-500/2 filter blur-3xl pointer-events-none"></div>
        <div className="absolute inset-0 rounded-2xl bg-purple-400/1 filter blur-2xl pointer-events-none"></div>
      </div>

      <style jsx>{`
        .animate-blink {
          display: inline-block;
          width: 1ch;
          animation: blink 1s step-start infinite;
        }
        @keyframes blink {
          0%, 50%, 100% { opacity: 1; }
          25%, 75% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
