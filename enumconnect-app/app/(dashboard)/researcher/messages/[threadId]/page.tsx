/**
 * Screen 3 — Messages: Chinedu O. rejected-response thread
 * Screen 4 — Messages: Ibrahim Musa applicant thread
 *
 * threadId values:
 *   "chinedu-household-31"  → Screen 3
 *   "ibrahim-clinic-exit"   → Screen 4 (list includes Ibrahim row)
 *
 * Visit: /researcher/messages/chinedu-household-31
 *        /researcher/messages/ibrahim-clinic-exit
 *
 * TODO: connect API — replace stub threads with real fetch:
 *   const thread = await getThread(threadId);
 *   const conversations = await getConversations();
 */
import {
  MessagesPage,
  CONVERSATIONS_BASE,
  CONVERSATIONS_WITH_IBRAHIM,
  CHINEDU_THREAD,
  IBRAHIM_THREAD,
} from "@/features/messages/components/MessagesPage";
import type { ConversationThread } from "@/features/messages/types";

export default async function MessageThreadPage({
  params,
}: {
  params: Promise<{ threadId: string }>;
}) {
  const { threadId } = await params;

  // Resolve the thread and conversation list from the stub data
  let thread: ConversationThread | null = null;
  let conversations = CONVERSATIONS_BASE;

  if (threadId === "chinedu-household-31") {
    thread = CHINEDU_THREAD;
    conversations = CONVERSATIONS_BASE;
  } else if (threadId === "ibrahim-clinic-exit") {
    thread = IBRAHIM_THREAD;
    conversations = CONVERSATIONS_WITH_IBRAHIM;
  }

  // TODO: connect API — replace above with:
  //   thread        = await getThread(threadId);
  //   conversations = await getConversations();

  return (
    <MessagesPage
      initialThread={thread}
      conversations={conversations}
    />
  );
}
