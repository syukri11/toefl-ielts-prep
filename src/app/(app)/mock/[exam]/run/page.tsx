"use client";

import { useParams } from "next/navigation";
import { getMock } from "@/data/mocks";
import { MockRunner } from "@/components/exam/mock-runner";
import { EmptyState } from "@/components/ui/primitives";

export default function MockRunPage() {
  const params = useParams<{ exam: string }>();
  const examId = Array.isArray(params.exam) ? params.exam[0] : params.exam;
  const mock = getMock(examId);

  if (!mock) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <EmptyState
          icon="timer"
          title="Simulasi tidak ditemukan"
          description="Paket simulasi yang kamu cari tidak tersedia."
          actionLabel="Lihat semua simulasi"
          actionHref="/mock"
        />
      </div>
    );
  }

  return <MockRunner mock={mock} />;
}
