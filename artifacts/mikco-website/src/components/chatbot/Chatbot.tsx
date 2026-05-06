import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const initConversation = async () => {
    if (conversationId) return;
    try {
      setIsLoading(true);
      const res = await fetch("/api/openai/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Mikco Assistant" })
      });
      if (!res.ok) throw new Error("Failed to start chat");
      const data = await res.json();
      setConversationId(data.id);
      setMessages([{ role: "assistant", content: "Hello! I am the Mikco Corporate Services Assistant. How can I help you today with tax, audit, or incorporation?" }]);
    } catch (error) {
      toast({ title: "Error", description: "Could not initialize chat.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (!conversationId && !isLoading) {
      initConversation();
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !conversationId || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    try {
      setMessages(prev => [...prev, { role: "assistant", content: "" }]);
      
      const res = await fetch(`/api/openai/conversations/${conversationId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: userMsg })
      });

      if (!res.ok) throw new Error("Failed to send message");
      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');
          for (const line of lines) {
            if (line.startsWith('data: ') && line !== 'data: [DONE]') {
              try {
                const data = JSON.parse(line.substring(6));
                if (data.content) {
                  setMessages(prev => {
                    const newMsgs = [...prev];
                    const lastMsg = newMsgs[newMsgs.length - 1];
                    if (lastMsg.role === "assistant") {
                      lastMsg.content += data.content;
                    }
                    return newMsgs;
                  });
                }
                if (data.done) {
                  done = true;
                }
              } catch (e) {
                // Ignore parse errors for incomplete chunks
              }
            }
          }
        }
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to get response.", variant: "destructive" });
      setMessages(prev => prev.slice(0, -1)); // Remove empty assistant msg
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <Button
          onClick={handleOpen}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg p-0 flex items-center justify-center bg-primary hover:bg-primary/90 text-white z-50"
          data-testid="button-open-chat"
        >
          <MessageCircle size={28} />
        </Button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] bg-white rounded-xl shadow-2xl flex flex-col z-50 overflow-hidden border border-gray-200">
          <div className="bg-primary p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <MessageCircle size={20} />
              <span className="font-semibold">Mikco Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200 transition-colors">
              <X size={20} />
            </button>
          </div>

          <div 
            className="flex-grow p-4 overflow-y-auto bg-gray-50 flex flex-col gap-3"
            ref={scrollRef}
          >
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`max-w-[85%] p-3 rounded-lg text-sm ${
                  msg.role === "user" 
                    ? "bg-primary text-white self-end rounded-br-none" 
                    : "bg-white border border-gray-200 text-gray-800 self-start rounded-bl-none shadow-sm"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
              <div className="bg-white border border-gray-200 text-gray-800 self-start rounded-lg rounded-bl-none shadow-sm p-3 max-w-[85%] flex items-center gap-2">
                <Loader2 className="animate-spin text-primary" size={16} />
                <span className="text-sm text-gray-500">Typing...</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-3 border-t bg-white flex gap-2">
            <Input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about our services..."
              className="flex-grow"
              disabled={isLoading || !conversationId}
              data-testid="input-chat-message"
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={!input.trim() || isLoading || !conversationId}
              className="shrink-0 bg-primary hover:bg-primary/90"
              data-testid="button-send-chat"
            >
              <Send size={18} />
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
