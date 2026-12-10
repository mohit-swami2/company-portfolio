"use client";

import { apiFetch } from "@/lib/api";
import { useAdmin } from "../context/AdminContext";
import { AdminBadge } from "../components/ui/AdminBadge";
import { AdminButton } from "../components/ui/AdminButton";
import { AdminCard } from "../components/ui/AdminCard";
import { AdminInput, AdminTextarea } from "../components/ui/AdminInput";
import { AdminListToolbar } from "../components/ui/AdminListToolbar";
import type { ClientReviewRecord } from "../types";

export function ReviewsSection() {
  const {
    reviews,
    editingReviewId,
    reviewForm,
    setReviewForm,
    reviewSearch,
    setReviewSearch,
    reviewStatusFilter,
    setReviewStatusFilter,
    filteredReviews,
    resetReviewForm,
    startEditReview,
    runAction,
    loadAll,
    token,
    isPending,
    toggleReviewVisibility,
    projects
  } = useAdmin();

  return (
    <div className="space-y-6">
      <AdminCard glow>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const actionKey = editingReviewId ? `review.update.${editingReviewId}` : "review.create";
            runAction(
              actionKey,
              async () => {
                const body = {
                  clientName: reviewForm.clientName,
                  clientRole: reviewForm.clientRole,
                  company: reviewForm.company,
                  quote: reviewForm.quote,
                  rating: reviewForm.rating,
                  projectName: reviewForm.projectName,
                  visible: reviewForm.visible,
                  sortOrder: reviewForm.sortOrder
                };
                if (editingReviewId) {
                  await apiFetch(`/reviews/${editingReviewId}`, { method: "PUT", body: JSON.stringify(body) }, token);
                } else {
                  await apiFetch("/reviews", { method: "POST", body: JSON.stringify(body) }, token);
                }
                resetReviewForm();
                await loadAll(token);
              },
              editingReviewId ? "Review updated" : "Review created"
            );
          }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold text-lg text-white">
              {editingReviewId ? "Edit Review" : "Add Client Review"}
            </h2>
            {editingReviewId ? (
              <AdminButton type="button" variant="ghost" onClick={resetReviewForm}>
                Cancel edit
              </AdminButton>
            ) : null}
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <AdminInput
              placeholder="Client name"
              value={reviewForm.clientName}
              onChange={(e) => setReviewForm({ ...reviewForm, clientName: e.target.value })}
              required
            />
            <AdminInput
              placeholder="Role (e.g. Founder)"
              value={reviewForm.clientRole}
              onChange={(e) => setReviewForm({ ...reviewForm, clientRole: e.target.value })}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <AdminInput
              placeholder="Company"
              value={reviewForm.company}
              onChange={(e) => setReviewForm({ ...reviewForm, company: e.target.value })}
            />
            <AdminInput
              list="review-project-options"
              placeholder="Related project (Speakesy, Influbee...)"
              value={reviewForm.projectName}
              onChange={(e) => setReviewForm({ ...reviewForm, projectName: e.target.value })}
            />
            <datalist id="review-project-options">
              {projects.map((project) => (
                <option key={project._id} value={project.name} />
              ))}
            </datalist>
          </div>
          <AdminTextarea
            rows={4}
            placeholder="Client quote / review"
            value={reviewForm.quote}
            onChange={(e) => setReviewForm({ ...reviewForm, quote: e.target.value })}
            required
          />
          <div className="grid md:grid-cols-2 gap-3">
            <AdminInput
              type="number"
              min={1}
              max={5}
              placeholder="Rating 1–5"
              value={reviewForm.rating}
              onChange={(e) => setReviewForm({ ...reviewForm, rating: Math.min(5, Math.max(1, Number(e.target.value) || 5)) })}
            />
            <AdminInput
              type="number"
              placeholder="Sort order (higher shows first)"
              value={reviewForm.sortOrder}
              onChange={(e) => setReviewForm({ ...reviewForm, sortOrder: Number(e.target.value) || 0 })}
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={reviewForm.visible}
              onChange={(e) => setReviewForm({ ...reviewForm, visible: e.target.checked })}
              className="rounded border-cyan-500/40"
            />
            Visible on public portfolio
          </label>
          <AdminButton type="submit" disabled={isPending(editingReviewId ? `review.update.${editingReviewId}` : "review.create")}>
            {isPending(editingReviewId ? `review.update.${editingReviewId}` : "review.create")
              ? "Saving..."
              : editingReviewId
                ? "Update Review"
                : "Create Review"}
          </AdminButton>
        </form>
      </AdminCard>

      <AdminCard>
        <AdminListToolbar
          search={reviewSearch}
          onSearchChange={setReviewSearch}
          searchPlaceholder="Search reviews..."
          status={reviewStatusFilter}
          onStatusChange={setReviewStatusFilter}
          statusOptions={[
            { value: "all", label: "All" },
            { value: "public", label: "Public" },
            { value: "hidden", label: "Hidden" }
          ]}
          count={filteredReviews.length}
          total={reviews.length}
        />
        <div className="mt-4 space-y-3">
          {filteredReviews.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">No reviews yet. Add your first client quote above.</p>
          ) : (
            filteredReviews.map((review) => (
              <ReviewRow
                key={review._id}
                review={review}
                editingReviewId={editingReviewId}
                startEditReview={startEditReview}
                resetReviewForm={resetReviewForm}
                runAction={runAction}
                loadAll={loadAll}
                token={token}
                isPending={isPending}
                toggleReviewVisibility={toggleReviewVisibility}
              />
            ))
          )}
        </div>
      </AdminCard>
    </div>
  );
}

function ReviewRow({
  review,
  editingReviewId,
  startEditReview,
  resetReviewForm,
  runAction,
  loadAll,
  token,
  isPending,
  toggleReviewVisibility
}: {
  review: ClientReviewRecord;
  editingReviewId: string | null;
  startEditReview: (review: ClientReviewRecord) => void;
  resetReviewForm: () => void;
  runAction: (key: string, action: () => Promise<void>, successText: string) => void;
  loadAll: (token: string) => Promise<void>;
  token: string;
  isPending: (key: string) => boolean;
  toggleReviewVisibility: (review: ClientReviewRecord) => Promise<void>;
}) {
  return (
    <article className="rounded-xl border border-cyan-500/15 bg-slate-950/40 p-4 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h4 className="font-semibold text-slate-100">{review.clientName}</h4>
          <p className="text-sm text-cyan-300/80">
            {[review.clientRole, review.company].filter(Boolean).join(" · ") || "Client"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {review.projectName ? <AdminBadge>{review.projectName}</AdminBadge> : null}
          <AdminBadge tone={review.visible !== false ? "success" : "muted"}>
            {review.visible !== false ? "Public" : "Hidden"}
          </AdminBadge>
        </div>
      </div>
      <p className="text-sm text-slate-400 line-clamp-3">“{review.quote}”</p>
      <p className="text-xs text-slate-500">Rating: {review.rating ?? 5}/5</p>
      <div className="flex flex-wrap gap-2">
        <AdminButton
          type="button"
          variant="secondary"
          className="text-sm"
          disabled={isPending(`review.status.${review._id}`)}
          onClick={() =>
            runAction(
              `review.status.${review._id}`,
              async () => {
                await toggleReviewVisibility(review);
                await loadAll(token);
              },
              review.visible !== false ? "Review hidden" : "Review published"
            )
          }
        >
          {isPending(`review.status.${review._id}`) ? "Updating..." : review.visible !== false ? "Hide" : "Publish"}
        </AdminButton>
        <AdminButton type="button" variant="secondary" className="text-sm" onClick={() => startEditReview(review)}>
          Edit
        </AdminButton>
        <AdminButton
          type="button"
          variant="danger"
          className="text-sm"
          disabled={isPending(`review.delete.${review._id}`)}
          onClick={() => {
            if (!window.confirm(`Delete review from "${review.clientName}"? This cannot be undone.`)) return;
            runAction(
              `review.delete.${review._id}`,
              async () => {
                await apiFetch(`/reviews/${review._id}`, { method: "DELETE" }, token);
                if (editingReviewId === review._id) resetReviewForm();
                await loadAll(token);
              },
              "Review deleted"
            );
          }}
        >
          {isPending(`review.delete.${review._id}`) ? "Deleting..." : "Delete"}
        </AdminButton>
      </div>
    </article>
  );
}
