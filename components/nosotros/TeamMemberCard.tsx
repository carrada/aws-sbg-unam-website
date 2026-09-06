import type { TeamMember } from "@/lib/nosotros/team-core";
import { textBody } from "@/lib/learn/styles";
import { cn } from "@/lib/utils";
import { MemberSocialLinks } from "./NosotrosUi";

export default function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <article
      className="flex h-full flex-col rounded-2xl border-2 bg-[#232f3e] p-6"
      style={{ borderColor: member.accentColor }}
    >
      <div
        className="mx-auto flex h-28 w-28 items-center justify-center rounded-2xl border-2 text-2xl font-bold text-[#232f3e]"
        style={{
          borderColor: member.accentColor,
          backgroundColor: member.accentColor,
        }}
      >
        {member.initials}
      </div>

      <h3 className="font-display mt-5 text-xl font-extrabold text-white">
        {member.name}
      </h3>
      <p
        className="mt-1 text-sm font-semibold uppercase tracking-wider"
        style={{ color: member.accentColor }}
      >
        {member.role}
      </p>
      <p className={cn("mt-3 flex-1 text-sm leading-relaxed", textBody)}>
        {member.description}
      </p>

      <MemberSocialLinks socials={member.socials} accentColor={member.accentColor} />
    </article>
  );
}
