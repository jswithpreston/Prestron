import Link from "next/link";
import type { Metadata } from "next";
import Opening from "@/components/Opening";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <Opening
      label="404"
      title={["Not here."]}
      lede={
        <>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.{" "}
          <Link href="/" className="link">
            Return home
          </Link>
          .
        </>
      }
    />
  );
}
