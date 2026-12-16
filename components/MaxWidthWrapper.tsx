import React from "react";
import { cn } from "@/lib/utils";

const MaxWidthWrapper = ({
  children,
  classname,
}: {
  children: React.ReactNode;
  classname?: string;
}) => {
  return (
    <div className={cn("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", classname)}>
      {children}
    </div>
  );
};

export default MaxWidthWrapper;
