import "@testing-library/jest-dom/vitest";
import React from "react";
import { vi } from "vitest";

type MockImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  priority?: boolean;
};

vi.mock("next/image", () => ({
  default: ({ alt, priority, ...props }: MockImageProps) => {
    void priority;

    return React.createElement("img", { alt, ...props });
  },
}));
