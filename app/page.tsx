"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause } from "lucide-react";

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [typedIntro, setTypedIntro] = useState("");
  const [introDone, setIntroDone] = useState(false);

  const [visiblePhotos, setVisiblePhotos] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);
  const typeAudioRef = useRef<HTMLAudioElement>(null);

  const introMessage =
    "Hoje é 20 de maio de 2026...\n\n" +
    "Seu aniversário foi dia 14, eu sei...\n\n" +
    "Eu não consegui deixar passar em branco, mesmo atrasado.\n\n" +
    "Na verdade, eu só queria te lembrar de uma coisa simples:\n\n" +
    "você é importante pra mim, de um jeito que nem sempre eu sei explicar.\n\n" +
    "Eu gosto de você de verdade.\n\n" +
    "A gente tá sempre junto, mas hoje eu quis te lembrar disso de um jeito diferente.";

  const photos = [
    "/images/foto1.jpeg",
    "/images/foto2.jpeg",
    "/images/foto3.jpeg",
    "/images/foto4.jpeg",
    "/images/foto5.jpeg",
    "/images/foto6.jpeg",
    "/images/foto7.jpeg",
    "/images/foto8.jpeg",
    "/images/foto9.jpeg",
  ];

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      await audioRef.current.play();
      setIsPlaying(true);
      setTimeout(() => setUnlocked(true), 1500);
    }
  };

  // 🔊 SOM DE DIGITAÇÃO (FUNCIONA MESMO)
  const playTypeSound = () => {
    if (!typeAudioRef.current) return;

    const sound = typeAudioRef.current.cloneNode(true) as HTMLAudioElement;

    sound.volume = 0.25;

    sound.play().catch(() => {
      // ignora bloqueio
    });
  };

  // ⌨️ DIGITAÇÃO COM SOM
  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setTypedIntro(introMessage.slice(0, i));

      playTypeSound();

      i++;

      if (i > introMessage.length) {
        clearInterval(interval);
        setTimeout(() => setIntroDone(true), 900);
      }
    }, 120); // ritmo bom e estável

    return () => clearInterval(interval);
  }, []);

  // 📸 GALERIA LENTA
  useEffect(() => {
    if (!unlocked) return;

    setVisiblePhotos(0);

    const interval = setInterval(() => {
      setVisiblePhotos((prev) => {
        if (prev >= photos.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 3200);

    return () => clearInterval(interval);
  }, [unlocked]);

  return (
    <div className="min-h-screen bg-black text-white">

      {/* 🔊 ÁUDIO DE TECLADO */}
      <audio
        ref={typeAudioRef}
        src="/audio/type.mp3"
        preload="auto"
      />

      {/* INTRO */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-6">
        {!introDone ? (
          <p className="text-xl md:text-3xl font-mono whitespace-pre-line">
            {typedIntro}
          </p>
        ) : (
          <div>
            <h1 className="text-6xl md:text-9xl font-bold animate-pulse">
              Feliz aniversário ❤️
            </h1>

            <p className="mt-6 text-2xl text-rose-400">
              Eu te amo ❤️
            </p>
          </div>
        )}
      </section>

      {/* TEXTO */}
      <section className="py-20 px-6 bg-white text-black text-center">
        <p className="text-2xl md:text-4xl font-semibold max-w-4xl mx-auto">
          Entre tantas pessoas, foi você que se tornou meu lar.
        </p>
      </section>

      {/* ÁUDIO WHATSAPP */}
      <section className="py-12 bg-white text-black text-center">
        <audio controls className="w-full max-w-md mx-auto">
          <source src="/audio/whatsapp.mp3" type="audio/mpeg" />
        </audio>
      </section>

      {/* BOTÃO MÚSICA */}
      <section className="py-16 bg-black text-center">
        <button
          onClick={toggleMusic}
          className="bg-rose-500 hover:bg-rose-600 px-10 py-4 rounded-full text-lg shadow-2xl flex items-center gap-2 mx-auto"
        >
          {isPlaying ? <Pause size={22} /> : <Play size={22} />}
          {isPlaying ? "Pausar música" : "Tocar música"}
        </button>

        <audio ref={audioRef} src="/audio/musica.mp3" />
      </section>

      {/* GALERIA */}
      {unlocked && (
        <section className="py-20 px-6 bg-black">
          <h2 className="text-4xl md:text-6xl text-center mb-12">
            Nossas memórias 📸
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {photos.map((img, i) => {
              const isVisible = i < visiblePhotos;

              return (
                <div
                  key={i}
                  className={`overflow-hidden rounded-2xl aspect-square shadow-2xl transition-all duration-2000 ${
                    isVisible
                      ? "opacity-100 blur-0 translate-y-0 scale-100"
                      : "opacity-0 blur-md translate-y-12 scale-95"
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </div>
              );
            })}
          </div>
        </section>
      )}

      <footer className="py-10 text-center text-gray-500 bg-black">
        feito com amor ❤️
      </footer>

    </div>
  );
}