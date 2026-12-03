import Image from "next/image";
import Link from "next/link";
import { getProjectImages } from "@/lib/works";

const live = "https://marlonbarrios.github.io/tonguezap/";
const code = "https://github.com/marlonbarrios/tonguezap";
const video = "https://youtu.be/QG1TPxL6zE4";

const shots: Record<string, { alt: string; caption: string }> = {
  "1-title.png": {
    alt: "The TongueZap opening screen, The Hungry Chameleon Experience, with two eyes and the instruction to open your mouth.",
    caption:
      "The opening screen. Open your mouth to shoot the tongue, and catch as many flies as you can in one minute.",
  },
  "2-play.png": {
    alt: "TongueZap in play. A tongue shoots from an open mouth toward a fly, cartoon eyes follow the flies, and the score is 4 with 51 seconds left.",
    caption:
      "In play. Opening the mouth shoots the tongue. The eyes follow the flies, and the score and the time stay in the corner.",
  },
};

export async function TongueZap() {
  const images = await getProjectImages("tonguezap");

  return (
    <article className="project">
      <p className="kicker">
        <Link href="/">Projects</Link>
      </p>
      <h1>TongueZap</h1>
      <p className="dek">The Hungry Chameleon Experience</p>

      <div className="prose">
        <p>
          <a href={live} target="_blank" rel="noreferrer">
            TongueZap
          </a>{" "}
          is a webcam game. You become a chameleon. Open your mouth and a
          tongue shoots out to catch flies. You have one minute. The camera
          follows your face. The eyes track the flies on their own, and a fly
          buzzes louder as it comes closer. The{" "}
          <a href={code} target="_blank" rel="noreferrer">
            source
          </a>{" "}
          is on GitHub, under an MIT license. If it is used in a performance,
          the credit is required. There is also a{" "}
          <a href={video} target="_blank" rel="noreferrer">
            video
          </a>
          .
        </p>
        <p>
          I made it as part of{" "}
          <Link href="/projects/born-in-latent-space">
            Born in Latent Space
          </Link>
          . It can also be part of a{" "}
          <Link href="/projects/interactive-generative-videos">
            stable landscape
          </Link>
          , with the interactive generative videos.
        </p>
        <p>
          Press Space to start, or to return to the opening screen. The sound
          button is in the corner. It needs a webcam and enough light for the
          face to be seen. Built with p5.js and face detection.
        </p>
      </div>

      {images.map((image, index) => {
        const name = image.src.split("/").pop() ?? "";
        const known = shots[name];
        return (
          <figure className="project-figure" key={image.src}>
            <Image
              src={image.src}
              alt={known?.alt ?? "TongueZap."}
              width={image.width}
              height={image.height}
              sizes="(max-width: 1120px) 100vw, 832px"
              priority={index === 0}
            />
            <figcaption>{known?.caption ?? "TongueZap."}</figcaption>
          </figure>
        );
      })}

      <p className="links">
        <a href={live} target="_blank" rel="noreferrer">
          Open the live app
        </a>
        <a href={video} target="_blank" rel="noreferrer">
          Watch the video
        </a>
        <a href={code} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <Link href="/projects/born-in-latent-space">Born in Latent Space</Link>
        <Link href="/projects/interactive-generative-videos">
          Stable landscape
        </Link>
      </p>
    </article>
  );
}
