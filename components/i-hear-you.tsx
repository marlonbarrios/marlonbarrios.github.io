import Image from "next/image";
import Link from "next/link";
import { getProjectImages } from "@/lib/works";

const live = "https://marlonbarrios.github.io/i_hear_you/";
const code = "https://github.com/marlonbarrios/i_hear_you";

const shots: Record<string, { alt: string; caption: string }> = {
  "1-welcome.jpg": {
    alt: "The I Hear You opening screen, with the instruction to tap Escuchar and a large green listen button.",
    caption: "The opening screen. Tap Escuchar, and the words appear in large type.",
  },
  "2-listening.jpg": {
    alt: "Live captions on a black screen. The words being spoken are yellow, and the current message is white.",
    caption: "What is being said right now is yellow. The current message is white.",
  },
  "3-pinned.jpg": {
    alt: "A message pinned with a red pin and shown in yellow: the doctor’s appointment is Tuesday at ten.",
    caption: "Tap a message to save all of it. It takes a pin and stays yellow.",
  },
  "4-saved-board.jpg": {
    alt: "The Guardados list, with two saved messages and the date and time each was said.",
    caption: "Saved messages, with the day and time they were said.",
  },
  "5-light-mode.jpg": {
    alt: "The same captions in light mode, with brown text for the words in progress.",
    caption: "The same captions in light mode.",
  },
  "6-about-en.jpg": {
    alt: "The About page in English, describing the app as a gift for an aunt who is hard of hearing.",
    caption: "The About page, in English.",
  },
  "7-about-es.jpg": {
    alt: "The About page in Spanish, Acerca de, describing the app as a small gift for an aunt.",
    caption: "The About page, in Spanish.",
  },
  "8-saved-expanded.jpg": {
    alt: "A saved message opened in full on the Saved screen, with the date and time above it.",
    caption: "A saved message, opened in full.",
  },
};

export async function IHearYou() {
  const images = await getProjectImages("i-hear-you");

  return (
    <article className="project">
      <p className="kicker">
        <Link href="/">Projects</Link>
      </p>
      <h1>I Hear You</h1>
      <p className="dek">Technologies of Care</p>

      <div className="prose">
        <p>
          <a href={live} target="_blank" rel="noreferrer">
            I Hear You
          </a>{" "}
          is live captions for people who are hard of hearing. You open it,
          tap one button, and whatever anyone says shows up as very large text
          on the screen. Tap a message to save all of it, with the day and
          time it was said. It is free to use. There is no account, no API
          key, and no subscription. The speech recognition is the one built
          into the browser. The{" "}
          <a href={code} target="_blank" rel="noreferrer">
            source
          </a>{" "}
          is on GitHub, under an MIT license.
        </p>
        <p>
          I made it as a small gift for my aunt, who is having difficulty
          hearing. I hope it helps her, and our family, communicate and keep
          sharing care.
        </p>
      </div>

      <div className="phone-shots">
        {images.map((image, index) => {
          const name = image.src.split("/").pop() ?? "";
          const known = shots[name];
          return (
            <figure className="project-figure" key={image.src}>
              <Image
                src={image.src}
                alt={known?.alt ?? "I Hear You."}
                width={image.width}
                height={image.height}
                sizes="(max-width: 720px) 80vw, 320px"
                priority={index === 0}
              />
              <figcaption>{known?.caption ?? "I Hear You."}</figcaption>
            </figure>
          );
        })}
      </div>

      <p className="links">
        <a href={live} target="_blank" rel="noreferrer">
          Open the live app
        </a>
        <a href={code} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </p>
    </article>
  );
}
