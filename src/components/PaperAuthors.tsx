import { Fragment } from "react";
import { personalInfo } from "../lib/data";

export function PaperAuthors({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((author, i) => (
        <Fragment key={author}>
          {i > 0 && ", "}
          {author === personalInfo.name ? <strong>{author}</strong> : author}
        </Fragment>
      ))}
    </>
  );
}
