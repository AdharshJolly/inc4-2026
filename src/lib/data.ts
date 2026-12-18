// Static site data, exported once from Supabase (scripts/export-db.mjs).
// The data is frozen: edit these JSON files directly if anything changes.
import committeeMembers from "@/data/db/committee_members.json";
import importantDates from "@/data/db/important_dates.json";
import partners from "@/data/db/partners.json";
import speakers from "@/data/db/speakers.json";
import scheduleDays from "@/data/db/schedule_days.json";
import scheduleEvents from "@/data/db/schedule_events.json";
import schedulePapers from "@/data/db/schedule_papers.json";
import type { ScheduleDay, ScheduleEvent, SchedulePaper } from "@/types/data";

export const getCommitteeMembers = () => committeeMembers;
export const getCommitteeCategoryIds = () =>
  Array.from(new Set(committeeMembers.map((m) => m.category_id)));
export const getImportantDates = () => importantDates;
export const getPartners = () => partners;
export const getSpeakers = () => speakers;
export const getSchedule = () => ({
  days: scheduleDays as unknown as ScheduleDay[],
  events: scheduleEvents as unknown as ScheduleEvent[],
  papers: schedulePapers as unknown as SchedulePaper[],
});
