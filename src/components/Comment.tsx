import type { CommentType } from "../types/comment";
import { useState } from "react";

interface CommentProps {
  comment: CommentType;
  onDeleteComment: (id: number) => void;
  currentUser: CommentType["user"];
  onVote: (id: number, value: number) => void;
  onEditComment: (id: number, content: string) => void;
  onAddReply: (id: number, content: string) => void;
}

export function Comment({
  comment,
  onDeleteComment,
  currentUser,
  onVote,
  onEditComment,
  onAddReply,
}: CommentProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(comment.content);
  const [isReplying, setIsReplying] = useState(false);
  const [replyContent, setReplyContent] = useState("");

  const isOwner = comment.user.username === currentUser.username;

  function handleUpdate() {
    if (!editedContent.trim()) return;

    onEditComment(comment.id, editedContent.trim());
    setIsEditing(false);
  }

  function handleSendReply() {
    if (!replyContent.trim()) return;

    onAddReply(comment.id, replyContent.trim());
    setReplyContent("");
    setIsReplying(false);
  }

  return (
    <article className="comment">
      <div className="comment-score">
        <button type="button" onClick={() => onVote(comment.id, 1)}>
          +
        </button>
        <span>{comment.score}</span>
        <button type="button" onClick={() => onVote(comment.id, -1)}>
          −
        </button>
      </div>

      <div className="comment-body">
        <div className="comment-header">
          <img
            src={comment.user.image.png}
            alt={`Avatar de ${comment.user.username}`}
          />
          <strong>{comment.user.username}</strong>
          {isOwner && <span className="you-badge">you</span>}
          <span>{comment.createdAt}</span>{" "}
          {!isOwner && (
            <button
              type="button"
              className="reply-button"
              onClick={() => setIsReplying(true)}
            >
              <img
                src="/images/icon-reply.svg"
                className="reply-button"
                alt=""
              />
              Reply{" "}
            </button>
          )}
          {isOwner && (
            <>
              <button type="button" onClick={() => onDeleteComment(comment.id)}>
                <img
                  src="/images/icon-delete.svg"
                  className="delete-button"
                  alt=""
                />
                Delete
              </button>
              <button
                className="edit-button"
                type="button"
                onClick={() => {
                  setEditedContent(comment.content);
                  setIsEditing(true);
                }}
              >
                Edit
              </button>
            </>
          )}
        </div>
        {isEditing ? (
          <>
            <textarea
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              className="comment-input"
            />

            <button
              type="button"
              className="comment-submit"
              onClick={handleUpdate}
            >
              Update
            </button>
          </>
        ) : (
          <p className="comment-content">
            {comment.replyingTo && (
              <span className="replying-to">@{comment.replyingTo} </span>
            )}
            {comment.content}
          </p>
        )}
        {isReplying && (
          <>
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              className="comment-input"
            />
            <button
              type="button"
              className="comment-submit"
              onClick={handleSendReply}
            >
              Send
            </button>
          </>
        )}
      </div>
    </article>
  );
}
