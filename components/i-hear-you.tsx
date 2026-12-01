import Link from "next/link";

const live = "https://marlonbarrios.github.io/i_hear_you/";
const code = "https://github.com/marlonbarrios/i_hear_you";

export function IHearYou() {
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
          on the screen. It is free to use. There is no account, no API key,
          and no subscription. The speech recognition is the one built into
          the browser. The{" "}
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
