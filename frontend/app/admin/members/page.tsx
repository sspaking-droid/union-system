"use client";

import { useMemo, useState } from "react";
import { MemberFilters } from "./_components/member-filters";
import { MemberTable } from "./_components/member-table";
import { MemberDetailPanel } from "./_components/member-detail-panel";

export type MemberStatus = "active" | "pending-withdraw" | "withdrawn";
export type EmploymentStatus = "employed" | "on-leave" | "retired";

export type Member = {
  id: string;
  name: string;
  employeeNo: string;
  department: string;
  joinedAt: string;
  employmentStatus: EmploymentStatus;
  memberStatus: MemberStatus;
  hasVotingRight: boolean;
};

const MOCK_MEMBERS: Member[] = [
  {
    id: "1",
    name: "김노동",
    employeeNo: "E2023001",
    department: "카드발급팀",
    joinedAt: "2021-03-15",
    employmentStatus: "employed",
    memberStatus: "active",
    hasVotingRight: true,
  },
  {
    id: "2",
    name: "이조합",
    employeeNo: "E2021042",
    department: "고객센터",
    joinedAt: "2024-10-01",
    employmentStatus: "employed",
    memberStatus: "pending-withdraw",
    hasVotingRight: false,
  },
  {
    id: "3",
    name: "박선거",
    employeeNo: "E2019055",
    department: "IT기획",
    joinedAt: "2019-07-20",
    employmentStatus: "on-leave",
    memberStatus: "active",
    hasVotingRight: true,
  },
  {
    id: "4",
    name: "최탈퇴",
    employeeNo: "E2018011",
    department: "영업기획",
    joinedAt: "2018-02-10",
    employmentStatus: "retired",
    memberStatus: "withdrawn",
    hasVotingRight: false,
  },
];

export default function AdminMembersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | MemberStatus>("all");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const filteredMembers = useMemo(() => {
    return MOCK_MEMBERS.filter((m) => {
      const matchesSearch =
        search.trim().length === 0 ||
        m.name.includes(search.trim()) ||
        m.employeeNo.includes(search.trim()) ||
        m.department.includes(search.trim());

      const matchesStatus =
        statusFilter === "all" ? true : m.memberStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const handleRowClick = (member: Member) => {
    setSelectedMember(member);
    setIsDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
  };

  return (
    <div className="space-y-6 relative">
      <section className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-slate-800">
          조합원 명부 관리
        </h3>
        <p className="text-sm text-slate-500">
          조합원 가입 여부, 선거권 유무, 탈퇴 예정자를 한 화면에서 조회합니다.
        </p>
      </section>

      <MemberFilters
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        totalCount={MOCK_MEMBERS.length}
        filteredCount={filteredMembers.length}
      />

      <MemberTable members={filteredMembers} onRowClick={handleRowClick} />

      <MemberDetailPanel
        open={isDetailOpen}
        member={selectedMember}
        onClose={handleCloseDetail}
      />
    </div>
  );
}

