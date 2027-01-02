"use client";

import { useEffect, useState } from "react";

const ADDRESS = ["seth.riley", "comcast.net"].join("@");

export default function EmailLink({ className = "btn", showAddress = false }) {
  const [href, setHref] = useState("#contact");

  useEffect(() => {
    setHref(`mailto:${ADDRESS}`);
  }, []);

  return (
    <a className={className} href={href}>
      {showAddress ? "seth.riley [at] comcast.net" : "Email"}
    </a>
  );
}
