
import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const ServiceCard = ({ name, description }) => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hoverStyle = mounted
    ? resolvedTheme === "dark"
      ? "hover:bg-slate-800"
      : "hover:bg-slate-100"
    : "";

  return (
    <div
      className={`w-full p-2 mob:p-4 rounded-lg transition-all ease-out duration-300 ${hoverStyle} hover:scale-105 link`}
    >
      <h1 className="text-3xl">
        {name || "Heading"}
      </h1>

      <p className="mt-5 opacity-60 text-xl">
        {description ||
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry."}
      </p>
    </div>
  );
};

export default ServiceCard;
