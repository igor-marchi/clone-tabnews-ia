import { useState } from "react";

export default function EslintError({ show }) {
  if (show) {
    useState(0);
  }

  return <p>Don't do this</p>;
}
