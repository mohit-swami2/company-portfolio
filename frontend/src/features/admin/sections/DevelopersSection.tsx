"use client";

import { apiFetch } from "@/lib/api";
import { useAdmin } from "../context/AdminContext";
import { AdminBadge } from "../components/ui/AdminBadge";
import { AdminButton } from "../components/ui/AdminButton";
import { AdminCard } from "../components/ui/AdminCard";
import { AdminInput, AdminTextarea } from "../components/ui/AdminInput";
import { AdminListToolbar } from "../components/ui/AdminListToolbar";
import { projectImageSrc } from "../utils";
import type { DeveloperRecord } from "../types";

export function DevelopersSection() {
  const {
    developers,
    editingDeveloperId,
    developerForm,
    setDeveloperForm,
    developerSearch,
    setDeveloperSearch,
    developerStatusFilter,
    setDeveloperStatusFilter,
    filteredDevelopers,
    resetDeveloperForm,
    startEditDeveloper,
    buildDeveloperFormData,
    runAction,
    loadAll,
    token,
    isPending,
    toggleDeveloperVisibility
  } = useAdmin();

  return (
    <div className="space-y-6">
      <AdminCard glow>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const actionKey = editingDeveloperId ? `developer.update.${editingDeveloperId}` : "developer.create";
            runAction(
              actionKey,
              async () => {
                const fd = buildDeveloperFormData();
                if (editingDeveloperId) {
                  await apiFetch(`/developers/${editingDeveloperId}`, { method: "PUT", body: fd }, token);
                } else {
                  await apiFetch("/developers", { method: "POST", body: fd }, token);
                }
                resetDeveloperForm();
                await loadAll(token);
              },
              editingDeveloperId ? "Developer updated" : "Developer created"
            );
          }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold text-lg text-white">
              {editingDeveloperId ? "Edit Developer" : "Add Developer"}
            </h2>
            {editingDeveloperId ? (
              <AdminButton type="button" variant="ghost" onClick={resetDeveloperForm}>
                Cancel edit
              </AdminButton>
            ) : null}
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <AdminInput
              placeholder="Full name"
              value={developerForm.name}
              onChange={(e) => setDeveloperForm({ ...developerForm, name: e.target.value })}
              required
            />
            <AdminInput
              placeholder="Role (e.g. Full Stack Developer)"
              value={developerForm.role}
              onChange={(e) => setDeveloperForm({ ...developerForm, role: e.target.value })}
              required
            />
          </div>
          <AdminTextarea
            rows={3}
            placeholder="Short bio"
            value={developerForm.bio}
            onChange={(e) => setDeveloperForm({ ...developerForm, bio: e.target.value })}
          />
          <AdminInput
            placeholder="Skills — comma separated (Node.js, React, AWS)"
            value={developerForm.skills}
            onChange={(e) => setDeveloperForm({ ...developerForm, skills: e.target.value })}
          />
          <div className="space-y-1">
            <p className="text-xs text-slate-400">
              Experience — one per line:{" "}
              <span className="text-cyan-300">company | title | duration | description</span>
            </p>
            <AdminTextarea
              rows={5}
              placeholder={"Acme Corp | Senior Engineer | 2022–Present | Built APIs\nBeta Inc | Developer | 2020–2022 | Frontend work"}
              value={developerForm.experienceInput}
              onChange={(e) => setDeveloperForm({ ...developerForm, experienceInput: e.target.value })}
            />
          </div>
          <AdminInput
            type="number"
            placeholder="Sort order (higher shows first)"
            value={developerForm.sortOrder}
            onChange={(e) => setDeveloperForm({ ...developerForm, sortOrder: Number(e.target.value) || 0 })}
          />
          <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={developerForm.visible}
              onChange={(e) => setDeveloperForm({ ...developerForm, visible: e.target.checked })}
              className="rounded border-cyan-500/40"
            />
            Visible on public portfolio
          </label>
          {developerForm.existingImageKey ? (
            <div className="space-y-2">
              <p className="text-xs text-slate-400 uppercase tracking-wide">Current photo</p>
              <div className="flex items-end gap-3">
                {(() => {
                  const editDev = developers.find((d) => d._id === editingDeveloperId);
                  const src = editDev?.image ? projectImageSrc(editDev.image) : "";
                  return src ? (
                    <div className="h-28 w-20 overflow-hidden rounded-lg border border-cyan-500/20 bg-slate-900">
                      <img src={src} alt="" className="h-full w-full object-cover object-top" />
                    </div>
                  ) : (
                    <div className="h-28 w-20 rounded-lg border border-dashed border-slate-600 text-[10px] text-slate-500 grid place-items-center">
                      No preview
                    </div>
                  );
                })()}
                <AdminButton
                  type="button"
                  variant="ghost"
                  className="text-sm"
                  onClick={() => setDeveloperForm({ ...developerForm, existingImageKey: "" })}
                >
                  Remove photo
                </AdminButton>
              </div>
              <p className="text-[11px] text-slate-500">
                Landscape photos are cropped to portrait (top-focused) on the public page.
              </p>
            </div>
          ) : null}
          <div>
            <p className="text-xs text-slate-400 mb-1">Profile photo (any orientation — cropped to portrait)</p>
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setDeveloperForm({
                  ...developerForm,
                  imageFile: e.target.files?.[0] || null
                })
              }
              className="block w-full text-sm text-slate-400 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-500/20 file:px-3 file:py-1.5 file:text-cyan-200"
            />
          </div>
          <AdminButton type="submit" disabled={isPending(editingDeveloperId ? `developer.update.${editingDeveloperId}` : "developer.create")}>
            {isPending(editingDeveloperId ? `developer.update.${editingDeveloperId}` : "developer.create")
              ? "Saving..."
              : editingDeveloperId
                ? "Update Developer"
                : "Create Developer"}
          </AdminButton>
        </form>
      </AdminCard>

      <AdminCard>
        <AdminListToolbar
          search={developerSearch}
          onSearchChange={setDeveloperSearch}
          searchPlaceholder="Search developers..."
          status={developerStatusFilter}
          onStatusChange={setDeveloperStatusFilter}
          statusOptions={[
            { value: "all", label: "All" },
            { value: "public", label: "Public" },
            { value: "hidden", label: "Hidden" }
          ]}
          count={filteredDevelopers.length}
          total={developers.length}
        />
        <div className="mt-4 space-y-3">
          {filteredDevelopers.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">No developers yet. Add your first team member above.</p>
          ) : (
            filteredDevelopers.map((dev) => (
              <DeveloperRow
                key={dev._id}
                developer={dev}
                editingDeveloperId={editingDeveloperId}
                startEditDeveloper={startEditDeveloper}
                resetDeveloperForm={resetDeveloperForm}
                runAction={runAction}
                loadAll={loadAll}
                token={token}
                isPending={isPending}
                toggleDeveloperVisibility={toggleDeveloperVisibility}
              />
            ))
          )}
        </div>
      </AdminCard>
    </div>
  );
}

function DeveloperRow({
  developer: d,
  editingDeveloperId,
  startEditDeveloper,
  resetDeveloperForm,
  runAction,
  loadAll,
  token,
  isPending,
  toggleDeveloperVisibility
}: {
  developer: DeveloperRecord;
  editingDeveloperId: string | null;
  startEditDeveloper: (d: DeveloperRecord) => void;
  resetDeveloperForm: () => void;
  runAction: (key: string, action: () => Promise<void>, successText: string) => void;
  loadAll: (token: string) => Promise<void>;
  token: string;
  isPending: (key: string) => boolean;
  toggleDeveloperVisibility: (d: DeveloperRecord) => Promise<void>;
}) {
  const src = d.image ? projectImageSrc(d.image) : "";

  return (
    <article className="flex flex-col sm:flex-row gap-0 rounded-xl border border-cyan-500/15 overflow-hidden bg-slate-950/40">
      <div className="sm:w-28 h-36 sm:h-auto shrink-0 bg-slate-900">
        {src ? (
          <img src={src} alt={d.name} className="w-full h-full object-cover object-top min-h-[9rem]" />
        ) : (
          <div className="w-full h-full min-h-[9rem] grid place-items-center text-slate-600 text-xs">No photo</div>
        )}
      </div>
      <div className="flex-1 p-4 flex flex-col gap-2 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h4 className="font-semibold text-slate-100">{d.name}</h4>
            <p className="text-sm text-cyan-300/80">{d.role}</p>
          </div>
          <AdminBadge tone={d.visible !== false ? "success" : "muted"}>
            {d.visible !== false ? "Public" : "Hidden"}
          </AdminBadge>
        </div>
        {d.bio ? <p className="text-sm text-slate-400 line-clamp-2">{d.bio}</p> : null}
        {Array.isArray(d.skills) && d.skills.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {d.skills.slice(0, 6).map((skill) => (
              <AdminBadge key={skill}>{skill}</AdminBadge>
            ))}
            {d.skills.length > 6 ? <span className="text-xs text-slate-500">+{d.skills.length - 6}</span> : null}
          </div>
        ) : null}
        {Array.isArray(d.experience) && d.experience.length > 0 ? (
          <p className="text-xs text-slate-500">
            {d.experience.length} experience entr{d.experience.length === 1 ? "y" : "ies"}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          <AdminButton
            type="button"
            variant="secondary"
            className="text-sm"
            disabled={isPending(`developer.status.${d._id}`)}
            onClick={() =>
              runAction(
                `developer.status.${d._id}`,
                async () => {
                  await toggleDeveloperVisibility(d);
                  await loadAll(token);
                },
                d.visible !== false ? "Developer hidden" : "Developer published"
              )
            }
          >
            {isPending(`developer.status.${d._id}`) ? "Updating..." : d.visible !== false ? "Hide" : "Publish"}
          </AdminButton>
          <AdminButton type="button" variant="secondary" className="text-sm" onClick={() => startEditDeveloper(d)}>
            Edit
          </AdminButton>
          <AdminButton
            type="button"
            variant="danger"
            className="text-sm"
            disabled={isPending(`developer.delete.${d._id}`)}
            onClick={() => {
              if (!window.confirm(`Delete "${d.name}"? This cannot be undone.`)) return;
              runAction(
                `developer.delete.${d._id}`,
                async () => {
                  await apiFetch(`/developers/${d._id}`, { method: "DELETE" }, token);
                  if (editingDeveloperId === d._id) resetDeveloperForm();
                  await loadAll(token);
                },
                "Developer deleted"
              );
            }}
          >
            {isPending(`developer.delete.${d._id}`) ? "Deleting..." : "Delete"}
          </AdminButton>
        </div>
      </div>
    </article>
  );
}
