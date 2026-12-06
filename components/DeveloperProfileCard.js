"use client";

import { useRouter } from "next/navigation";
import ProfileCard from "@/components/reactbits/ProfileCard";
import { siteConfig } from "@/data/site";

/**
 * Portfolio wrapper around React Bits ProfileCard in Dark Theme
 * with direct smooth scrolling to the Contact section.
 */
export default function DeveloperProfileCard({ className = "" }) {
  const router = useRouter();

  const handleContactClick = () => {
    const contactEl =
      typeof document !== "undefined" ? document.getElementById("contact") : null;
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", "/#contact");
      }
    } else {
      router.push("/#contact");
    }
  };

  return (
    <ProfileCard
      name={siteConfig.name}
      title={siteConfig.role}
      handle={siteConfig.handle}
      status="Online"
      statusColor="#c6f36b"
      contactText="Contact"
      avatarUrl={siteConfig.avatarUrl}
      miniAvatarUrl={siteConfig.avatarUrl}
      iconUrl="/images/profile-pattern.svg"
      theme="dark"
      holo={0.8}
      glare={0.5}
      tiltStrength={12}
      parallax={8}
      radius={16}
      enableTilt
      intro
      showUserInfo
      enableMobileTilt={false}
      onContactClick={handleContactClick}
      className={className}
    />
  );
}
