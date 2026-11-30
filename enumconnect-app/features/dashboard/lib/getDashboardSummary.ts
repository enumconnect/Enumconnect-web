import type { DashboardSummary } from "@/features/dashboard/type";

export async function getDashboardSummary(): Promise<DashboardSummary> {
  return {
    responsesCollected: 0,
    responsesTarget: 0,
    awaitingReview: 0,
    awaitingReviewFrom: "No submissions yet",
    fundedProjects: 0,
    attention: [],
    spending: {
      paidToEnumerators: 0,
      waitingApproval: 0,
      serviceFee: 0,
    },
  };
}
