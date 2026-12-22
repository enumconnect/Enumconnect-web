/**
 * Screen 1 — Messages empty state
 * Screen 2 — Messages inbox (list, no thread open)
 *
 * Shows the empty state when there are no conversations.
 * With conversations loaded, shows the inbox list.
 * Visit: /researcher/messages
 */
import { MessagesPage } from "@/features/messages/components/MessagesPage";
import { CONVERSATIONS_BASE } from "@/features/messages/components/MessagesPage";

// TODO: connect API — replace with real conversations fetch
// const conversations = await getConversations();
// If conversations.length === 0, pass an empty array to show the empty state.

export default function MessagesIndexPage() {
  // Swap the array below to [] to preview the empty state (Screen 1)
  return <MessagesPage conversations={CONVERSATIONS_BASE} />;
}
