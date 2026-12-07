"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ShieldCheck, X } from "lucide-react";
import type { Locale } from "../../content/site";

export default function ChallengeSuccess({
  open,
  onClose,
  lang,
}: {
  open: boolean;
  onClose: () => void;
  lang: Locale;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const continueButton = useRef<HTMLButtonElement>(null);
  const fr = lang === "fr";
  const ar = lang === "ar";
  useEffect(() => {
    const node = dialog.current;
    if (!open || !node) return;
    const opener = document.activeElement as HTMLElement | null;
    node.showModal();
    continueButton.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = previous;
      opener?.focus();
    };
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="challenge-success"
      aria-labelledby="success-title"
      aria-describedby="success-description"
      onCancel={onClose}
      onClose={onClose}
    >
      {open && (
        <>
          <div className="success-confetti" aria-hidden="true">
            {Array.from({ length: 36 }, (_, i) => (
              <i
                key={i}
                style={
                  {
                    "--x": `${(i * 29) % 100}%`,
                    "--delay": `${(i % 9) * 0.07}s`,
                    "--drift": `${((i * 37) % 160) - 80}px`,
                    "--spin": `${i % 2 ? 540 : -540}deg`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <button
            className="icon-button success-close"
            onClick={onClose}
            aria-label={ar ? "سكّر" : fr ? "Fermer" : "Close"}
          >
            <X />
          </button>
          <div className="success-emblem" aria-hidden="true">
            <ShieldCheck size={48} strokeWidth={1.5} />
          </div>
          <h2 id="success-title">{ar ? "يعطيك الصحّة!" : "Bravo !"}</h2>
          <p className="success-caption">
            {ar
              ? "حلّيت التحدّي."
              : fr
                ? "Challenge résolu."
                : "Challenge solved."}
          </p>
          <p id="success-description">
            {ar
              ? "فكّيت الميساج السرّي. برافو عليك، ويعيشك على زيارتك!"
              : fr
                ? "Tu as décodé le message secret. Bien joué, et merci d’avoir exploré mon univers !"
                : "You decoded the secret message. Nicely done, and thanks for exploring my world!"}
          </p>
          <code className="success-message">Hello, Saif</code>
          <button className="button" ref={continueButton} onClick={onClose}>
            {ar
              ? "كمّل اكتشف"
              : fr
                ? "Continuer l’exploration"
                : "Keep exploring"}
          </button>
        </>
      )}
    </dialog>
  );
}
