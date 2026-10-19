import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { InterviewRoom } from "@/components/features/interview-room";

export const metadata: Metadata = { title: "Interview room · MockInterview AI" };

// TEMPORARY role lookup — replaced by the mock service layer in the next step.
const roleById: Record<string, string> = {
  "1": "Backend Engineer",
  "2": "Full-Stack Engineer",
  "3": "Frontend Engineer",
};

export default async function InterviewRoomPage(
  props: PageProps<"/interviews/[id]">,
) {
  const { id } = await props.params;
  const role = roleById[id] ?? "Software Engineer";

  return (
    <PageContainer width="3xl" className="py-10">
      <InterviewRoom role={role} interviewId={id} />
    </PageContainer>
  );
}
