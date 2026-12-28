import { ViewTransition } from "react";

/** Each page fades in over the last one. See "Between pages" in motion.css. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
