
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Globe2,
  Menu,
  MessageSquare,
  Plus,
  Send,
  Smartphone,
  Wifi,
  X,
} from "lucide-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  {
    icon: Smartphone,
    title: "Device compatibility",
    question: "Does my iPhone support eSIM?",
  },
  {
    icon: Globe2,
    title: "International roaming",
    question: "How does an eSIM work when travelling abroad?",
  },
  {
    icon: Wifi,
    title: "Activation help",
    question: "How do I activate my eSIM?",
  },
];

function getMockReply(question: string): string {
  const text = question.toLowerCase();

  if (text.includes("iphone") || text.includes("compatib")) {
    return "Many newer iPhone models support eSIM, but compatibility depends on the exact model and region. In the full version, I'll check our knowledge base and cite the relevant device guide.";
  }

  if (text.includes("activat") || text.includes("install")) {
    return "eSIM activation typically involves installing a mobile plan using a QR code or your provider's app. The exact steps depend on your device and carrier. Our future AI assistant will retrieve those instructions from trusted documents.";
  }

  if (text.includes("roam") || text.includes("travel")) {
    return "A travel eSIM can provide mobile data abroad without replacing your physical SIM. Coverage, pricing and activation rules vary by provider. We'll connect this chat to real support documents in a later step.";
  }

  return "That's a useful eSIM question! I'm currently running in demo mode. Once we build the RAG pipeline, I'll search the knowledge base and provide a grounded answer with source citations.";
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const responseTimer = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (responseTimer.current) {
        clearTimeout(responseTimer.current);
      }
    };
  }, []);

  function startNewChat() {
    if (responseTimer.current) {
      clearTimeout(responseTimer.current);
      responseTimer.current = null;
    }

    setMessages([]);
    setInput("");
    setIsTyping(false);
    setSidebarOpen(false);
  }

  function sendMessage(question?: string) {
    const content = (question ?? input).trim();

    if (!content || isTyping) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsTyping(true);

    responseTimer.current = setTimeout(() => {
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: getMockReply(content),
      };

      setMessages((previous) => [...previous, assistantMessage]);
      setIsTyping(false);
      responseTimer.current = null;
    }, 700);
  }

  return (
    <div className="flex h-dvh overflow-hidden bg-slate-50 text-slate-900">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col
          border-r border-slate-200 bg-white transition-transform
          duration-200 md:static md:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-600 p-2 text-white">
              <Globe2 size={22} />
            </div>
            <div>
              <h1 className="text-base font-bold">NAS</h1>
              <p className="text-xs text-slate-500">
                    Your AI eSIM support companion
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4">
          <button
            type="button"
            onClick={startNewChat}
            className="flex w-full items-center justify-center gap-2
              rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white
              transition hover:bg-indigo-700"
          >
            <Plus size={18} />
            New Chat
          </button>
        </div>

        <div className="flex-1 px-5 py-4">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Your workspace
          </p>

          <div className="flex items-center gap-3 rounded-lg bg-slate-100 px-3 py-3 text-sm text-slate-700">
            <MessageSquare size={17} />
            Current conversation
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-400">
            Conversation history will be available in a future version.
          </p>
        </div>

        <div className="border-t border-slate-200 p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Demo mode
          </div>
          <p className="mt-1 text-xs text-slate-400">
            AI and document search not yet connected
          </p>
        </div>
      </aside>

      {/* Main chat area */}
      <main className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-slate-100 md:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="font-semibold">NAS</h2>
              <p className="text-xs text-slate-500">
                Ask questions about eSIMs and get demo answers
              </p>
            </div>
          </div>

          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
            Demo
          </span>
        </header>

        {/* Conversation */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto flex min-h-full max-w-4xl flex-col px-4 py-8 md:px-8">
            {messages.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
                <div className="mb-6 rounded-2xl bg-indigo-100 p-5 text-indigo-600">
                  <Bot size={38} />
                </div>

                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                  How can I help you today?
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500 md:text-base">
                  Your eSIM support companion. Explore device
                  compatibility, international roaming and
                  activation instructions.
                </p>

                <div className="mt-10 grid w-full max-w-2xl gap-3 sm:grid-cols-3">
                  {suggestions.map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => sendMessage(item.question)}
                        className="rounded-2xl border border-slate-200 bg-white
                          p-5 text-left shadow-sm transition
                          hover:-translate-y-1 hover:border-indigo-300
                          hover:shadow-md"
                      >
                        <Icon
                          size={22}
                          className="mb-4 text-indigo-600"
                        />
                        <h3 className="text-sm font-semibold">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-5 text-slate-500">
                          {item.question}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                        <Bot size={19} />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl px-5 py-4 text-sm leading-7 whitespace-pre-wrap md:max-w-[75%] ${
                        message.role === "user"
                          ? "rounded-br-sm bg-indigo-600 text-white"
                          : "rounded-bl-sm border border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-center gap-3"
                  >
                    <div className="rounded-xl bg-indigo-100 p-2 text-indigo-600">
                      <Bot size={19} />
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm text-slate-500">
                      Preparing demo reply...
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            )}
          </div>
        </div>

        {/* Message input */}
        <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-4 md:px-8">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="mx-auto max-w-4xl"
          >
            <div className="flex items-end gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm focus-within:border-indigo-400">
              <textarea
                aria-label="Message"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey &&
                    !event.nativeEvent.isComposing
                  ) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask anything about eSIMs..."
                rows={1}
                className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-slate-400"
              />

              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={18} />
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-slate-400">
              Demo responses only. Real AI and source citations
              are coming soon.
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}
