import { useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { Send } from "lucide-react";
import { useSendMessage } from "../../hooks/chat";
import s from "./Field.module.css";
import { toast } from "sonner";
import { Ring } from "../ring";

export function Field() {
  const [question, setQuestion] = useState("");
  const { chatId } = useParams<{ chatId: string }>();
  const sendMessage = useSendMessage();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  // const [isGreetingVisible, setIsGreetingVisible] = useState(true)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const message = question.trim();

    sendMessage.mutate(
      { message, chatId },
      {
        onSuccess: (data) => {
          setQuestion("");

          queryClient.invalidateQueries({
            queryKey: ["messages", data.chatId],
          });

          queryClient.invalidateQueries({
            queryKey: ["chats"],
          });

          if (!chatId) {
            navigate(`/chats/${data.chatId}`);
          }
        },
        onError: (error) => {
          toast.error(error.message);
        },
      },
    );
  }

  return (
      <div className={s.wrapper}>
        {/* <h1>Hi, how can I help you today?</h1> */}
        {sendMessage.isPending && (
          <div className={s.pendingWrapper}>
            <p className={s.generatingMessage}>Generating response...</p> 
            <Ring width={20} />
          </div>
        )}
        {sendMessage.isError && <p>{sendMessage.error.message}</p>}
        <form className={s.form} onSubmit={handleSubmit}>
          <input
            type="text"
            className={s.field}
            onChange={(e) => setQuestion(e.target.value)}
            value={question}
            placeholder="Ask CleverAI"
            disabled={sendMessage.isPending}
            maxLength={10000}
          />

          <button
            type="submit"
            className={s.btn}
            disabled={!question.trim() || sendMessage.isPending}
          >
            <Send className={s.sendIcon} />
          </button>
        </form>

        <p className={s.info}>
         * CleverAI can make mistakes. Please verify important information. *
        </p>
      </div>
  );
}
