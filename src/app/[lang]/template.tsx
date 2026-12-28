import { ViewTransition } from "react";

/** Each page fades in over the last one, unless the flower of Passage.tsx stands between them. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ passage: "none", default: "page" }}
      exit={{ passage: "none", default: "page" }}
      default="none"
    >
      <div>{children}</div>
    </ViewTransition>
  );
}
