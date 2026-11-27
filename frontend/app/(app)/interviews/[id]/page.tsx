
import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { InterviewRoom } from "@/components/features/interview-room";

export const metadata: Metadata = {
  title: "Interview room · MockInterview AI",
};

export default async function InterviewRoomPage(
  props: PageProps<"/interviews/[id]">,
) {
  const { id } = await props.params;

  return (
    <PageContainer width="3xl" className="py-10">
      <InterviewRoom interviewId={id} />
    </PageContainer>
  );
}
