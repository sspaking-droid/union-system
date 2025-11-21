"use client";

import type { Member } from "../page";

type MemberTableProps = {
  members: Member[];
  onRowClick?: (member: Member) => void;
};

function formatEmploymentStatus(status: Member["employmentStatus"]) {
  switch (status) {
    case "employed":
      return "재직";
    case "on-leave":
      return "휴직";
    case "retired":
      return "퇴직";
    default:
      return status;
  }
}

function formatMemberStatus(status: Member["memberStatus"]) {
  switch (status) {
    case "active":
      return "유효";
    case "pending-withdraw":
      return "탈퇴 예정";
    case "withdrawn":
      return "탈퇴";
    default:
      return status;
  }
}

export function MemberTable({ members, onRowClick }: MemberTableProps) {
  if (members.length === 0) {
    return (
      <div className="rounded-xl bg-white border border-slate-200 p-6 text-sm text-slate-500 text-center">
        조건에 해당하는 조합원이 없습니다. 검색어나 필터를 다시 확인해주세요.
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-sm">
      <table className="min-w-full border-collapse text-sm">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr className="text-left text-xs text-slate-500">
            <th className="px-4 py-2">이름</th>
            <th className="px-4 py-2">사번/번호</th>
            <th className="px-4 py-2">부서</th>
            <th className="px-4 py-2">가입일</th>
            <th className="px-4 py-2">재직 상태</th>
            <th className="px-4 py-2">조합원 상태</th>
            <th className="px-4 py-2">선거권</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr
              key={m.id}
              // ✅ 행 클릭 이벤트
              onClick={() => onRowClick?.(m)}
              className="border-t border-slate-100 hover:bg-slate-50 cursor-pointer"
            >
              <td className="px-4 py-2 font-medium text-slate-800">{m.name}</td>
              <td className="px-4 py-2 text-slate-700">{m.employeeNo}</td>
              <td className="px-4 py-2 text-slate-700">{m.department}</td>
              <td className="px-4 py-2 text-slate-700">{m.joinedAt}</td>
              <td className="px-4 py-2 text-slate-700">
                {formatEmploymentStatus(m.employmentStatus)}
              </td>
              <td className="px-4 py-2">
                {/* ... 기존 배지 코드 그대로 ... */}
                <span
                  className={
                    "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium " +
                    (m.memberStatus === "active"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : m.memberStatus === "pending-withdraw"
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : "bg-slate-100 text-slate-600 border border-slate-200")
                  }
                >
                  {formatMemberStatus(m.memberStatus)}
                </span>
              </td>
              <td className="px-4 py-2">
                {/* ... 기존 선거권 표시 코드 그대로 ... */}
                {m.hasVotingRight ? (
                  <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                    있음
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-slate-50 text-slate-500 border border-slate-200">
                    없음
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

