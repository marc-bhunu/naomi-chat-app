import React from "react";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  Spinner,
  Textarea,
} from "@heroui/react";
import { MessageSquareText, RefreshCcw, SendHorizonal } from "lucide-react";

import DefaultLayout from "@/layouts/default";
import { useSendChatMessage } from "@/mutations/useChatMutations";
import { ChatMessageResponse, SenderType } from "@/types";
import { toastMessage } from "@/utils/toast-message";

const CHAT_SESSION_STORAGE_KEY = "gsu-chat-session-id";
const CHAT_MESSAGES_STORAGE_KEY = "gsu-chat-session-messages";

const STARTER_PROMPTS = [
  "What programmes does GSU offer?",
  "How do I apply for admissions?",
  "What are the current tuition and fees?",
  "How can I get ICT support on campus?",
];

const createSessionId = () => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

const getStoredSessionId = () => {
  if (typeof window === "undefined") {
    return createSessionId();
  }

  const existingSessionId = window.localStorage.getItem(CHAT_SESSION_STORAGE_KEY);

  if (existingSessionId) {
    return existingSessionId;
  }

  const nextSessionId = createSessionId();

  window.localStorage.setItem(CHAT_SESSION_STORAGE_KEY, nextSessionId);

  return nextSessionId;
};

const getStoredMessages = (): ChatMessageResponse[] => {
  if (typeof window === "undefined") {
    return [];
  }

  const storedMessages = window.localStorage.getItem(CHAT_MESSAGES_STORAGE_KEY);

  if (!storedMessages) {
    return [];
  }

  try {
    const parsed = JSON.parse(storedMessages);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item): item is ChatMessageResponse =>
        (item?.sender === "USER" || item?.sender === "BOT") &&
        typeof item?.content === "string",
    );
  } catch {
    return [];
  }
};

const senderLabel: Record<SenderType, string> = {
  USER: "You",
  BOT: "GSU Bot",
};

type MessageBubbleProps = {
  message: ChatMessageResponse;
  pending?: boolean;
};

function MessageBubble({ message, pending = false }: MessageBubbleProps) {
  const isUser = message.sender === "USER";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[88%] rounded-[28px] px-4 py-3 shadow-sm sm:max-w-[78%] ${
          isUser
            ? "rounded-br-md bg-primary text-primary-foreground shadow-primary/20"
            : "rounded-bl-md border border-default-200 bg-white text-foreground dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100"
        }`}
      >
        <div
          className={`mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] ${
            isUser ? "text-primary-foreground/75" : "text-default-500 dark:text-slate-400"
          }`}
        >
          <span>{senderLabel[message.sender]}</span>
          {pending ? <span className="text-[10px] normal-case tracking-normal">sending...</span> : null}
        </div>
        <p className="whitespace-pre-wrap text-sm leading-6">{message.content}</p>
      </div>
    </div>
  );
}

export default function IndexPage() {
  const sendChatMessage = useSendChatMessage();
  const messagesEndRef = React.useRef<HTMLDivElement | null>(null);
  const [sessionId, setSessionId] = React.useState(getStoredSessionId);
  const [messages, setMessages] = React.useState<ChatMessageResponse[]>(getStoredMessages);
  const [draft, setDraft] = React.useState("");
  const [pendingQuestion, setPendingQuestion] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(CHAT_SESSION_STORAGE_KEY, sessionId);
  }, [sessionId]);

  React.useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(CHAT_MESSAGES_STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, pendingQuestion, sendChatMessage.isPending]);

  const handleSendMessage = (value?: string) => {
    const nextMessage = (value ?? draft).trim();

    if (!nextMessage || sendChatMessage.isPending) {
      return;
    }

    const shouldRestoreDraft = value === undefined;

    setPendingQuestion(nextMessage);
    setDraft("");

    sendChatMessage.mutate(
      {
        sessionId,
        payload: {
          sender: "USER",
          content: nextMessage,
        },
      },
      {
        onSuccess: (reply) => {
          setMessages((currentMessages) => [
            ...currentMessages,
            {
              sender: "USER",
              content: nextMessage,
            },
            reply,
          ]);
          setPendingQuestion(null);
        },
        onError: (error: any) => {
          setPendingQuestion(null);

          if (shouldRestoreDraft) {
            setDraft(nextMessage);
          }

          toastMessage({
            heading: "Message failed",
            description:
              error?.response?.data?.message ??
              "The chatbot could not respond right now. Please try again.",
            variant: "danger",
          });
        },
      },
    );
  };

  const handleStartNewChat = () => {
    if (
      messages.length > 0 &&
      typeof window !== "undefined" &&
      !window.confirm("Start a new chat? Your current conversation will be cleared from this browser.")
    ) {
      return;
    }

    const nextSessionId = createSessionId();

    setSessionId(nextSessionId);
    setMessages([]);
    setPendingQuestion(null);
    setDraft("");

    if (typeof window !== "undefined") {
      window.localStorage.setItem(CHAT_SESSION_STORAGE_KEY, nextSessionId);
      window.localStorage.removeItem(CHAT_MESSAGES_STORAGE_KEY);
    }
  };

  const handleComposerSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSendMessage();
  };

  return (
    <DefaultLayout
      contentClassName="max-w-[980px] px-4 pb-10 sm:px-6 lg:px-8"
      navbarMaxWidth="full"
      navbarWrapperClassName="max-w-[980px] px-4 sm:px-6 lg:px-8"
    >
      <div className="py-8 lg:py-10">
        <Card className="overflow-hidden rounded-[36px] border border-default-200/70 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.12)] dark:border-slate-800 dark:bg-slate-950/90 dark:shadow-[0_28px_90px_rgba(2,6,23,0.6)]">
          <CardHeader className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-start sm:justify-between sm:px-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MessageSquareText className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Chat Window</h2>
                  <p className="text-sm text-default-500">
                    Session #{sessionId.slice(0, 8)} is active and ready for messages.
                  </p>
                </div>
              </div>
            </div>

            <Button
              className="shrink-0"
              startContent={<RefreshCcw className="h-4 w-4" />}
              variant="flat"
              onPress={handleStartNewChat}
            >
              New Chat
            </Button>
          </CardHeader>

          <Divider />

          <CardBody className="gap-4 px-4 py-4 sm:px-5">
            <div className="rounded-[30px] border border-default-100 bg-[linear-gradient(180deg,_rgba(248,250,252,0.95)_0%,_rgba(241,245,249,0.82)_100%)] p-3 dark:border-slate-800 dark:bg-[linear-gradient(180deg,_rgba(15,23,42,0.96)_0%,_rgba(2,6,23,0.94)_100%)] sm:p-4">
              <div className="h-[460px] overflow-y-auto pr-1 sm:h-[540px]">
                <div className="flex min-h-full flex-col gap-3">
                  {messages.length === 0 && !pendingQuestion ? (
                    <div className="flex h-full flex-1 items-center justify-center px-4 py-10">
                      <div className="max-w-md text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-[24px] bg-primary/10 text-primary">
                          <MessageSquareText className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">
                          Start a conversation
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-default-500 dark:text-slate-400">
                          Ask the chatbot anything related to Gwanda State University and the
                          replies will appear here as the conversation grows.
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {messages.map((message, index) => (
                    <MessageBubble
                      key={`${message.sender}-${index}-${message.content.slice(0, 24)}`}
                      message={message}
                    />
                  ))}

                  {pendingQuestion ? (
                    <MessageBubble message={{ sender: "USER", content: pendingQuestion }} pending />
                  ) : null}

                  {sendChatMessage.isPending ? (
                    <div className="flex justify-start">
                      <div className="rounded-[28px] rounded-bl-md border border-default-200 bg-white px-4 py-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/90">
                        <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-default-500 dark:text-slate-400">
                          <span>GSU Bot</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-default-500 dark:text-slate-300">
                          <Spinner color="primary" size="sm" />
                          <span>Thinking...</span>
                        </div>
                      </div>
                    </div>
                  ) : null}
                  <div ref={messagesEndRef} />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {STARTER_PROMPTS.map((prompt) => (
                <Button
                  key={prompt}
                  className="rounded-full"
                  size="sm"
                  variant="flat"
                  onPress={() => handleSendMessage(prompt)}
                >
                  {prompt}
                </Button>
              ))}
            </div>
          </CardBody>

          <Divider />

          <CardFooter className="px-4 py-4 sm:px-5">
            <form className="w-full space-y-3" onSubmit={handleComposerSubmit}>
              <Textarea
                description="Press Enter to send. Use Shift+Enter for a new line."
                maxRows={4}
                minRows={2}
                placeholder="Ask about admissions, fees, programmes, library services, or ICT support..."
                value={draft}
                variant="bordered"
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    handleSendMessage();
                  }
                }}
                onValueChange={setDraft}
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-6 text-default-500 dark:text-slate-400">
                  Messages are sent to the active chat session and will stay in this browser until
                  you start a new chat.
                </p>

                <Button
                  color="primary"
                  endContent={!sendChatMessage.isPending ? <SendHorizonal className="h-4 w-4" /> : null}
                  isDisabled={!draft.trim() || sendChatMessage.isPending}
                  isLoading={sendChatMessage.isPending}
                  type="submit"
                >
                  Send Message
                </Button>
              </div>
            </form>
          </CardFooter>
        </Card>
      </div>
    </DefaultLayout>
  );
}
