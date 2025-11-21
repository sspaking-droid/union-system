"use client";

import type { Member } from "../page";

type MemberDetailPanelProps = {
  open: boolean;
  member: Member | null;
  onClose: () => void;
};

export function MemberDetailPanel({
  open,
  member,
  onClose,
}: MemberDetailPanelProps) {
  if (!open || !member) return null;

  return (
    <>
      {/* 반투명 배경 (클릭 시 닫기) */}
      <div
        className="fixed inset-0 bg-black/25 z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 오른쪽 슬라이드 패널 */}
      <aside
        className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-xl border-l border-slate-200 flex flex-col"
        aria-modal="true"
        role="dialog"
      >
        {/* 헤더 */}
        <header className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-800">
              조합원 상세 정보
            </h2>
            <p className="text-xs text-slate-500">
              {member.name} · {member.employeeNo}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-slate-500 hover:text-slate-800"
          >
            닫기 ✕
          </button>
        </header>

        {/* 본문 */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 text-sm">
          <section>
            <h3 className="text-xs font-semibold text-slate-500 mb-2">
              기본 정보
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <InfoRow label="이름" value={member.name} />
              <InfoRow label="사번/번호" value={member.employeeNo} />
              <InfoRow label="부서" value={member.department} />
              <InfoRow label="가입일" value={member.joinedAt} />
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-slate-500 mb-2">
              조합 상태
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <InfoRow label="재직 상태" value={formatEmploymentStatus(member)} />
              <InfoRow label="조합원 상태" value={formatMemberStatus(member)} />
              <InfoRow
                label="선거권"
                value={member.hasVotingRight ? "있음" : "없음"}
              />
            </div>
          </section>

          {/* TODO: 추후 실제 데이터 연동 */}
          <section>
            <h3 className="text-xs font-semibold text-slate-500 mb-2">
              이벤트 / 서비스 이용 이력 (예정)
            </h3>
            <p className="text-xs text-slate-500">
              향후 "수능 이벤트 참여 여부", "쉐프 요리 이벤트 이용 이력", "사택 이용
              여부" 등을 이 영역에 표시할 수 있습니다.
            </p>
          </section>
        </div>

        {/* 하단 액션 영역 (향후 강제 탈퇴 등 버튼 자리) */}
        <footer className="px-5 py-3 border-t border-slate-200 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-700 hover:bg-slate-50"
          >
            닫기
          </button>
          {/* TODO: 향후 강제 탈퇴, 선거권 조정 등 액션 버튼 추가 */}
        </footer>
      </aside>
    </>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[11px] text-slate-500">{label}</span>
      <span className="text-sm text-slate-800">{value}</span>
    </div>
  );
}

function formatEmploymentStatus(member: Member): string {
  switch (member.employmentStatus) {
    case "employed":
      return "재직";
    case "on-leave":
      return "휴직";
    case "retired":
      return "퇴직";
    default:
      return member.employmentStatus;
  }
}

function formatMemberStatus(member: Member): string {
  switch (member.memberStatus) {
    case "active":
      return "유효 조합원";
    case "pending-withdraw":
      return "탈퇴 예정";
    case "withdrawn":
      return "탈퇴";
    default:
      return member.memberStatus;
  }
}


