
import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { InterviewResults } from "@/components/features/interview-results";

export const metadata: Metadata = {
  title: "Performance report · MockInterview AI",
};

export default async function ResultsPage(
  props: PageProps<"/interviews/[id]/results">,
) {
  const { id } = await props.params;

  return (
    <PageContainer width="3xl" className="py-10">
      <InterviewResults interviewId={id} />
    </PageContainer>
  );
}
