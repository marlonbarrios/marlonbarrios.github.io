import Image from "next/image";
import Link from "next/link";
import { getProjectImages } from "@/lib/works";

const live = "https://pangea-ia-bj2o2.vercel.app/?agentConfig=Pangea_IA";
const code = "https://github.com/marlonbarrios/pangea-ia";

const shots: Record<string, { alt: string; caption: string }> = {
  "1-image.png": {
    alt: "The Decolonial AI chatbot generates a black-and-white image of decolonial thought, with a globe and intersecting lines.",
    caption:
      "The chatbot can make an image from the conversation. This one is a black-and-white picture of decolonial thought.",
  },
  "2-turkish.png": {
    alt: "A voice conversation with the chatbot, shown in Turkish, with the language set to Türkçe.",
    caption:
      "The same kind of conversation in Turkish. The interface follows the language being spoken.",
  },
  "3-english.png": {
    alt: "An English transcript in which the chatbot explains that it holds conversations about power, technology, and knowledge.",
    caption:
      "In English, asked what it is for. It answers that it holds conversations about power, technology, and knowledge.",
  },
};

export async function DecolonialAI() {
  const images = await getProjectImages("decolonial-ai");

  return (
    <article className="project">
      <p className="kicker">
        <Link href="/">Projects</Link>
      </p>
      <h1>Decolonial AI chatbot</h1>
      <p className="dek">Part of The Tectonics of Otherness</p>
      <p className="byline">With María Luisa Angulo</p>

      <div className="prose">
        <p>
          The{" "}
          <a href={live} target="_blank" rel="noreferrer">
            Decolonial AI chatbot
          </a>{" "}
          is a voice conversation. You open it and speak. What is said appears
          as text, and it can answer by voice. It can also make an image from
          the conversation. The live app is called Pangea IA. The{" "}
          <a href={code} target="_blank" rel="noreferrer">
            source
          </a>{" "}
          is on GitHub, under an MIT license.
        </p>
        <p>
          María Luisa Angulo and I made it as part of{" "}
          <Link href="/projects/tectonics-of-otherness">
            The Tectonics of Otherness
          </Link>
          , during Beyond Gravity at Theater im Depot in Dortmund. I also use
          it sometimes in the lecture-performance{" "}
          <Link href="/projects/born-in-latent-space">
            Born in Latent Space
          </Link>
          .
        </p>
        <p>
          There are several agents. One is a decolonial consultant. Another is
          a thermometer of coloniality. Pangea Latent Space holds a debate
          between figures, and the Valladolid Debate returns to that historical
          argument. The interface works in thirteen languages. Spanish is the
          default.
        </p>
      </div>

      {images.map((image, index) => {
        const name = image.src.split("/").pop() ?? "";
        const known = shots[name];
        return (
          <figure className="project-figure" key={image.src}>
            <Image
              src={image.src}
              alt={known?.alt ?? "Decolonial AI chatbot."}
              width={image.width}
              height={image.height}
              sizes="(max-width: 1120px) 100vw, 832px"
              priority={index === 0}
            />
            <figcaption>
              {known?.caption ?? "Decolonial AI chatbot."}
            </figcaption>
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
        <Link href="/projects/tectonics-of-otherness">
          The Tectonics of Otherness
        </Link>
        <Link href="/projects/born-in-latent-space">Born in Latent Space</Link>
      </p>
    </article>
  );
}
