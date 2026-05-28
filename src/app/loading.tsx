import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#080808]">
      <Loader2 className="mb-4 h-8 w-8 animate-spin text-[#D6A85C]" />
      <p className="font-heading text-sm font-medium uppercase tracking-widest text-[#F7F1E8]">
        Đang tải dữ liệu...
      </p>
    </div>
  );
}
