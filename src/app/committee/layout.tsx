import React from "react";
import CommitteeClient from "./CommitteeClient";
import { getCommitteeMembers } from "@/lib/data";

export default function CommitteeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const members = getCommitteeMembers();

  return (
    <>
      <CommitteeClient initialMembers={members} />
      {children}
    </>
  );
}
