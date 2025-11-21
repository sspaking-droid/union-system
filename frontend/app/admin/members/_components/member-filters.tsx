"use client";

import type { Dispatch, SetStateAction } from "react";
import type { MemberStatus } from "../page";

type MemberFiltersProps = {
  search: string;
  onSearchChange: Dispatch<SetStateAction<string>>;
  statusFilter: "all" | MemberStatus;
  onStatusFilterChange: Dispatch<SetStateAction<"all" | MemberStatus>>;
  totalCount: number;
  filteredCount: number;
};

export function MemberFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  totalCount,
  filteredCount,
}: MemberFiltersProps) {
  return (
    <section className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-600 w-14">검색</label>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="이름 / 사번 / 부서 검색"
            className="w-56 rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500/40 focus:border-slate-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-600 w-14">상태</label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value as "all" | MemberStatus)}
            className="w-40 rounded-lg border border-slate-300 px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-500/40 focus:border-slate-500"
          >
            <option value="all">전체</option>
            <option value="active">유효 조합원</option>
            <option value="pending-withdraw">탈퇴 예정</option>
            <option value="withdrawn">탈퇴 완료</option>
          </select>
        </div>
      </div>

      <div className="text-xs text-slate-500 text-right">
        전체 <span className="font-semibold">{totalCount}</span>명 중{" "}
        <span className="font-semibold">{filteredCount}</span>명 표시 중
      </div>
    </section>
  );
}

