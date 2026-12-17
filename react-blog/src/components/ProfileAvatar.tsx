import { PROFILE_IMAGE_SRC, cn } from "@/lib/utils";

interface ProfileAvatarProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ProfileAvatarProps["size"]>, string> = {
  sm: "w-7 h-7 border",
  md: "w-9 h-9 border",
  lg: "w-24 h-24 border-2",
};

/** Circular author profile avatar framed cleanly around the eagle emblem. */
export default function ProfileAvatar({
  size = "md",
  className,
}: ProfileAvatarProps) {
  return (
    <div
      className={cn(
        "rounded-full overflow-hidden border-[#8b4513]/45 bg-[#120d0a] flex-shrink-0 shadow-[0_1px_4px_rgba(139,69,19,0.14)] ring-2 ring-[#faf8f5]",
        SIZE_CLASSES[size],
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={PROFILE_IMAGE_SRC}
        alt="Harshith Bandari profile"
        className="w-full h-full object-cover object-[58%_22%] transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
}

