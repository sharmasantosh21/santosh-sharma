"use client";

import { useEffect, useState } from "react";

const TYPING_SPEED = 110;
const DELETING_SPEED = 55;
const PAUSE_AFTER_TYPED = 1400;
const PAUSE_AFTER_DELETED = 350;

export function RotatingText({
  words,
  className = "",
}: {
  words: readonly string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;
    const current = words[index % words.length];

    // Finished typing the full word → pause, then start deleting.
    if (!deleting && text === current) {
      const timeout = setTimeout(() => setDeleting(true), PAUSE_AFTER_TYPED);
      return () => clearTimeout(timeout);
    }

    // Finished deleting → move to the next word.
    if (deleting && text === "") {
      const timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      }, PAUSE_AFTER_DELETED);
      return () => clearTimeout(timeout);
    }

    // Type or delete one character.
    const timeout = setTimeout(
      () => {
        setText((prev) =>
          deleting
            ? current.slice(0, prev.length - 1)
            : current.slice(0, prev.length + 1)
        );
      },
      deleting ? DELETING_SPEED : TYPING_SPEED
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words]);

  return (
    <span className="inline-flex min-h-[1.2em] items-center whitespace-nowrap leading-[1.2] align-bottom">
      <span className={className}>{text}</span>
      <span
        aria-hidden
        className="ml-1 inline-block h-[1em] w-[3px] animate-[blink_1s_step-end_infinite] rounded-full bg-brand"
      />
      <span className="sr-only">{words[index % words.length]}</span>
    </span>
  );
}
