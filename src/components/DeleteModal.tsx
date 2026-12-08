import type { DeleteModalProps } from "../types/deleteModalProps";

export function DeleteModal({ onCancel, onConfirm }: DeleteModalProps) {
  return (
    <div className="modal-overlay">
      <div className="delete-modal">
        <h2>Delete comment</h2>
        <p>
          Are you sure you want to delete this comment? This will remove the
          comment and can't be undone.
        </p>
        <div className="modal-actions">
          <button type="button" className="cancel-button" onClick={onCancel}>
            No, cancel
          </button>
          <button className="confirm-button" onClick={onConfirm}>
            Yes, delete
          </button>
        </div>
      </div>
    </div>
  );
}
