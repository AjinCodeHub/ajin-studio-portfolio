import { useEffect, useState } from "react";

export function useTypewriter(words = [], typingSpeed = 68, deletingSpeed = 38, pauseMs = 1500) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const current = words[wordIndex % words.length];

    let timeout;
    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 220);
    } else {
      const delay = isDeleting ? deletingSpeed : typingSpeed;
      timeout = setTimeout(() => {
        setText(
          isDeleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1)
        );
      }, delay);
    }

    return () => clearTimeout(timeout);
  }, [words, wordIndex, text, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

