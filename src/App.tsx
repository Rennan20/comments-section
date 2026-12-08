import { useEffect, useState } from "react";
import "./App.css";
import data from "./data/data.json";
import { Comment } from "./components/Comment";
import type { CommentType } from "./types/comment";
import { CommentForm } from "./components/CommentForm";
import { DeleteModal } from "./components/DeleteModal";

function App() {
  const [comments, setComments] = useState<CommentType[]>(() => {
    const savedComments = localStorage.getItem("comments");

    return savedComments ? JSON.parse(savedComments) : data.comments;
  });

  useEffect(() => {
    localStorage.setItem("comments", JSON.stringify(comments));
  }, [comments]);

  function addComment(content: string) {
    const newComment: CommentType = {
      id: Date.now(),
      content,
      createdAt: "just now",
      score: 0,
      user: data.currentUser,
    };

    setComments((prevComments) => [...prevComments, newComment]);
  }

  const [commentToDelete, setCommentToDelete] = useState<number | null>(null);

  function deleteComment(id: number) {
    setComments((prevComments) =>
      prevComments
        .filter((comment) => comment.id !== id)
        .map((comment) => ({
          ...comment,
          replies: comment.replies?.filter((reply) => reply.id !== id),
        })),
    );
  }

  function handleVote(id: number, value: number) {
    setComments((prevComments) =>
      prevComments.map((comment) => {
        if (comment.id === id) {
          return { ...comment, score: comment.score + value };
        }

        return {
          ...comment,
          replies: comment.replies?.map((reply) =>
            reply.id === id ? { ...reply, score: reply.score + value } : reply,
          ),
        };
      }),
    );
  }

  function editComment(id: number, content: string) {
    setComments((prevComments) =>
      prevComments.map((comment) => {
        if (comment.id === id) {
          return { ...comment, content };
        }

        return {
          ...comment,
          replies: comment.replies?.map((reply) =>
            reply.id === id ? { ...reply, content } : reply,
          ),
        };
      }),
    );
  }

  function addReply(id: number, content: string) {
    setComments((prevComments) =>
      prevComments.map((comment) => {
        const target =
          comment.id === id
            ? comment
            : comment.replies?.find((reply) => reply.id === id);

        if (!target) return comment;

        const newReply: CommentType = {
          id: Date.now(),
          content,
          createdAt: "just now",
          score: 0,
          user: data.currentUser,
          replyingTo: target.user.username,
        };

        return {
          ...comment,
          replies: [...(comment.replies ?? []), newReply],
        };
      }),
    );
  }

  function handleCancelDelete() {
    setCommentToDelete(null);
  }

  function handleConfirmDelete() {
    if (commentToDelete === null) return;

    deleteComment(commentToDelete);
    setCommentToDelete(null);
  }
  const sortedComments = [...comments].sort((a, b) => b.score - a.score);
  return (
    <main className="comments-container">
      <h1>Meus Comentários</h1>

      {sortedComments.map((comment) => (
        <div key={comment.id} className="comment-thread">
          <Comment
            comment={comment}
            currentUser={data.currentUser}
            onDeleteComment={setCommentToDelete}
            onVote={handleVote}
            onEditComment={editComment}
            onAddReply={addReply}
          />
          <div className="comment-replies">
            {comment.replies?.map((reply) => (
              <Comment
                key={reply.id}
                comment={reply}
                currentUser={data.currentUser}
                onDeleteComment={setCommentToDelete}
                onVote={handleVote}
                onEditComment={editComment}
                onAddReply={addReply}
              />
            ))}
          </div>
        </div>
      ))}

      <CommentForm onAddComment={addComment} />

      {commentToDelete !== null && (
        <DeleteModal
          onCancel={handleCancelDelete}
          onConfirm={handleConfirmDelete}
        />
      )}
    </main>
  );
}

export default App;
