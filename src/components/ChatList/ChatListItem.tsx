
import { NavLink } from "react-router-dom";
import {
  Check,
  MessageCircleMore,
  Pin,
  SquarePen,
  Trash,
  X,
} from "lucide-react";
import type { FormEvent } from "react";
import type { Chat } from "../../hooks/chats";
import s from "./ChatList.module.css";

type ChatListItemProps = {
    isPinned: boolean,
  chat: Chat;
  editingId: string | null;
  newTitle: string;
  isEditPending: boolean;
  isDeleting: boolean;
  deleteError?: string;
  onEditClick: (chat: Chat) => void;
  onCancelEditing: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>, chatId: string) => void;
  onTitleChange: (value: string) => void;
  onPinClick: (chat: Chat) => void;
  onDeleteClick: (chat: Chat) => void;
};

export function ChatListItem({
    isPinned,
  chat,
  editingId,
  newTitle,
  isEditPending,
  isDeleting,
  deleteError,
  onEditClick,
  onCancelEditing,
  onSubmit,
  onTitleChange,
  onPinClick,
  onDeleteClick,
}: ChatListItemProps) {
  return (
 <li
  className={`${s.item} ${isPinned ? s.isPinned : ""} ${
    isDeleting ? s.deleting : ""
  }`}
>
      {chat.id === editingId ? (
        <form
          className={s.editForm}
          onSubmit={(e) => onSubmit(e, chat.id)}
        >
          <input
            type="text"
            className={s.editInput}
            value={newTitle}
            onChange={(e) => onTitleChange(e.target.value)}
            autoFocus
            disabled={isEditPending}
          />

          <div className={s.editActions}>
            <button
              type="submit"
              className={s.saveBtn}
              disabled={
                isEditPending ||
                chat.title === newTitle.trim() ||
                !newTitle.trim()
              }
              title="Save"
            >
              <Check size={14} />
            </button>

            <button
              type="button"
              className={s.cancelBtn}
              onClick={onCancelEditing}
              title="Cancel"
            >
              <X size={14} />
            </button>
          </div>
        </form>
      ) : (
        <>
          <NavLink
            to={`/chats/${chat.id}`}
            className={({ isActive }) =>
              isActive ? `${s.link} ${s.active}` : s.link
            }
          >
            <MessageCircleMore className={s.icon} />
            <span className={s.title}>{chat.title}</span>
          </NavLink>

          <div
            className={`${s.actions} ${
              chat.is_pinned ? s.hasPinned : ""
            }`}
          >
            <button
              type="button"
              className={`${s.actionBtn} ${
                chat.is_pinned ? s.pinnedActive : ""
              }`}
              onClick={() => onPinClick(chat)}
              title={chat.is_pinned ? "Unpin" : "Pin"}
            >
              <Pin size={14} />
            </button>

            <button
              type="button"
              className={s.actionBtn}
              onClick={() => onEditClick(chat)}
              title="Rename"
            >
              <SquarePen size={14} />
            </button>

            <button
              type="button"
              className={`${s.actionBtn} ${s.deleteBtn}`}
              onClick={() => onDeleteClick(chat)}
              disabled={isDeleting}
              title="Delete"
            >
              <Trash size={14} />
            </button>
          </div>
        </>
      )}

      {deleteError && (
        <p className={s.errorText}>{deleteError}</p>
      )}
    </li>
  );
}
