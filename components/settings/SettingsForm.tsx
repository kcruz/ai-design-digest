"use client";

import { useState } from "react";
import type { DigestSettings, Weekday } from "@/types";
import { WEEKDAYS, DELIVERY_TIMES, DELIVERY_TIME_LABELS } from "@/config/defaults";
import KeywordEditor from "./KeywordEditor";
import AccountEditor from "./AccountEditor";

interface SettingsFormProps {
  settings: DigestSettings;
  onSave: (settings: DigestSettings) => void;
}

export default function SettingsForm({ settings, onSave }: SettingsFormProps) {
  const [form, setForm] = useState<DigestSettings>(settings);
  const [saved, setSaved] = useState(false);

  function update<K extends keyof DigestSettings>(key: K, value: DigestSettings[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateSource(key: keyof DigestSettings["sources"], value: boolean) {
    setForm((prev) => ({
      ...prev,
      sources: { ...prev.sources, [key]: value },
    }));
  }

  function handleSave() {
    onSave(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="max-w-xl flex flex-col gap-4">

      {/* Schedule */}
      <Section title="Schedule">
        <Row label="Frequency">
          <SegmentedControl
            options={[
              { value: "daily", label: "Daily" },
              { value: "weekly", label: "Weekly" },
            ]}
            value={form.frequency}
            onChange={(v) => update("frequency", v as "daily" | "weekly")}
          />
        </Row>

        {form.frequency === "weekly" && (
          <Row label="Day" column>
            <div className="flex flex-wrap gap-1 mt-2">
              {WEEKDAYS.map((day) => (
                <button
                  key={day}
                  onClick={() => update("weekday", day as Weekday)}
                  className={`text-[11px] w-9 h-7 rounded-md border transition-colors ${
                    form.weekday === day
                      ? "bg-gray-900 text-white border-gray-900"
                      : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </Row>
        )}

        <Row label="Delivery time" sub="When your digest is ready">
          <select
            value={form.deliveryTime}
            onChange={(e) => update("deliveryTime", e.target.value)}
            className="text-[12px] h-7 px-2 rounded-md border border-gray-200 bg-white text-gray-700 outline-none cursor-pointer"
          >
            {DELIVERY_TIMES.map((t) => (
              <option key={t} value={t}>
                {DELIVERY_TIME_LABELS[t]}
              </option>
            ))}
          </select>
        </Row>

        <Row label="Default posts per digest" sub={`Showing ${form.postCount} post${form.postCount === 1 ? "" : "s"}`}>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={form.postCount}
              onChange={(e) => update("postCount", Number(e.target.value))}
              className="w-24"
            />
            <span className="text-[13px] font-medium text-gray-900 w-4 text-right">
              {form.postCount}
            </span>
          </div>
        </Row>
      </Section>

      {/* Sources */}
      <Section title="Sources">
        {(
          [
            { key: "reddit", label: "Reddit" },
            { key: "hackernews", label: "Hacker News" },
            { key: "producthunt", label: "Product Hunt" },
            { key: "twitter", label: "X / Twitter", soon: true },
            { key: "arena", label: "Are.na", soon: true },
            { key: "youtube", label: "YouTube", soon: true },
          ] as { key: keyof DigestSettings["sources"]; label: string; soon?: boolean }[]
        ).map(({ key, label, soon }) => (
          <Row key={key} label={label} sub={soon ? "Coming in Phase 2" : undefined}>
            <Toggle
              checked={form.sources[key]}
              disabled={soon}
              onChange={(v) => updateSource(key, v)}
            />
          </Row>
        ))}
      </Section>

      {/* Subreddits */}
      <Section title="Subreddits">
        <AccountEditor
          items={form.subreddits}
          placeholder="+ add subreddit  (e.g. r/UXDesign)"
          onChange={(items) => update("subreddits", items)}
        />
      </Section>

      {/* Keywords */}
      <Section title="Keywords">
        <KeywordEditor
          items={form.keywords}
          placeholder="+ add keyword"
          onChange={(items) => update("keywords", items)}
        />
      </Section>

      {/* X Accounts — Phase 2 placeholder */}
      <Section title="X / Twitter accounts" sub="Phase 2 — add trusted accounts to follow">
        <p className="text-[12px] text-gray-400 py-1">
          Available when X / Twitter source is enabled.
        </p>
      </Section>

      {/* Save */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="text-[12px] px-4 py-2 rounded-md bg-gray-900 text-white hover:opacity-90 transition-opacity"
        >
          {saved ? "Saved ✓" : "Save settings"}
        </button>
      </div>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────

function Section({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5">
      <div className="mb-4">
        <p className="text-[11px] font-medium uppercase tracking-widest text-gray-500">{title}</p>
        {sub && <p className="text-[11px] text-gray-400 mt-0.5">{sub}</p>}
      </div>
      <div className="flex flex-col divide-y divide-gray-50">{children}</div>
    </div>
  );
}

function Row({
  label,
  sub,
  column,
  children,
}: {
  label: string;
  sub?: string;
  column?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex ${column ? "flex-col" : "items-center justify-between"} py-2`}>
      <div>
        <p className="text-[13px] text-gray-800">{label}</p>
        {sub && <p className="text-[11px] text-gray-400 mt-0.5">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

function SegmentedControl({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex border border-gray-200 rounded-md overflow-hidden">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`text-[12px] px-3.5 py-1.5 transition-colors ${
            value === opt.value
              ? "bg-gray-900 text-white"
              : "bg-white text-gray-500 hover:bg-gray-50"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function Toggle({
  checked,
  disabled,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      className={`relative w-9 h-5 rounded-full transition-colors ${
        disabled ? "opacity-30 cursor-not-allowed" : "cursor-pointer"
      } ${checked ? "bg-gray-900" : "bg-gray-200"}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );
}
