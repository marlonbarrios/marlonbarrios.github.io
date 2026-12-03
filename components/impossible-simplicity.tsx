import Image from "next/image";
import Link from "next/link";
import { getProjectImages } from "@/lib/works";

const live = "https://marlonbarrios.github.io/impossiblesimplicity/";
const code = "https://github.com/marlonbarrios/impossiblesimplicity";

const shots: Record<string, { alt: string; caption: string }> = {
  "1.jpg": {
    alt: "A black field with a body drawn in red points and lines, and the words Without him, I walk with him till morning.",
    caption:
      "The body, tracked in red. The words read: Without him. I walk with him till morning.",
  },
  "2.jpg": {
    alt: "A closer view of the tracked body, now in orange, with the words All alone.",
    caption: "The same body, closer and in orange. The words read: All alone.",
  },
};

export async function ImpossibleSimplicity() {
  const images = await getProjectImages("impossible-simplicity");

  return (
    <article className="project">
      <p className="kicker">
        <Link href="/">Projects</Link>
      </p>
      <h1>Impossible Simplicity</h1>
      <p className="dek">Part of Born in Latent Space</p>

      <div className="prose">
        <p>
          <a href={live} target="_blank" rel="noreferrer">
            Impossible Simplicity
          </a>{" "}
          is an interactive video. The camera follows the body, and the image
          moves with the gesture. It is a duet with the machine. The music is
          a piano arrangement of <em>Les Misérables</em>. The{" "}
          <a href={code} target="_blank" rel="noreferrer">
            repository
          </a>{" "}
          is on GitHub.
        </p>
        <p>
          I made it during a residency at{" "}
          <Link href="/projects/lake-studios-berlin">Lake Studios Berlin</Link>{" "}
          in February 2024. It is part of{" "}
          <Link href="/projects/born-in-latent-space">
            Born in Latent Space
          </Link>
          , and of{" "}
          <Link href="/projects/in-pursuit-of-stolen-ghosts">
            Duets in Latent Space
          </Link>
          .
        </p>
      </div>

      {images.map((image, index) => {
        const name = image.src.split("/").pop() ?? "";
        const known = shots[name];
        return (
          <figure className="project-figure" key={image.src}>
            <Image
              src={image.src}
              alt={known?.alt ?? "Impossible Simplicity."}
              width={image.width}
              height={image.height}
              sizes="(max-width: 1120px) 100vw, 832px"
              priority={index === 0}
            />
            <figcaption>{known?.caption ?? "Impossible Simplicity."}</figcaption>
          </figure>
        );
      })}

      <p className="links">
        <a href={live} target="_blank" rel="noreferrer">
          Open the live app
        </a>
        <a href={code} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <Link href="/projects/born-in-latent-space">Born in Latent Space</Link>
      </p>
    </article>
  );
}
