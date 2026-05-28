"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { EmptyState, StatusBadge } from "@/components/ui/luxury";
import { Calendar, Check, Clock, Eye, X } from "lucide-react";

type Booking = {
  id: string;
  bookingCode: string;
  customerId: string;
  serviceId: string;
  staffId: string;
  startAt: string;
  endAt: string;
  bookingType: string;
  shootingLocationType: string | null;
  address: string | null;
  numberOfPeople: number | null;
  conceptStyle: string | null;
  needMakeupStyling: boolean | null;
  deliveryNote: string | null;
  status: string;
  totalPrice: number;
  customerNote: string | null;
  adminNote: string | null;
  createdAt: string;
  customer: { name: string; phone: string; email: string | null };
  service: { name: string };
  staff: { name: string };
};

const statusLabels: Record<string, string> = {
  PENDING: "Chờ xác nhận",
  CONFIRMED: "Đã xác nhận",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã hủy",
  NO_SHOW: "Không đến",
};

const statusActions: Record<string, { label: string; next: string; color: string }[]> = {
  PENDING: [
    { label: "Xác nhận", next: "CONFIRMED", color: "text-emerald-300" },
    { label: "Hủy", next: "CANCELLED", color: "text-rose-300" },
  ],
  CONFIRMED: [
    { label: "Hoàn thành", next: "COMPLETED", color: "text-sky-300" },
    { label: "Không đến", next: "NO_SHOW", color: "text-slate-300" },
    { label: "Hủy", next: "CANCELLED", color: "text-rose-300" },
  ],
};

const filterOptions = ["ALL", "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW"];
const filterLabels: Record<string, string> = {
  ALL: "Tất cả",
  ...statusLabels,
};

const locationLabels: Record<string, string> = {
  STUDIO: "Tại studio",
  OUTDOOR: "Ngoại cảnh",
  CLIENT_LOCATION: "Tại địa điểm khách hàng",
  HOME: "Tại địa điểm khách hàng",
};

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [notice, setNotice] = useState("");
  const [detailId, setDetailId] = useState<string | null>(null);
  const [adminNote, setAdminNote] = useState("");

  const fetchData = () => {
    setLoading(true);
    fetch("/api/admin/bookings")
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setBookings(d.data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    void Promise.resolve().then(fetchData);
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (data.success) {
      setNotice(`Đã cập nhật trạng thái: ${statusLabels[status]}`);
      fetchData();
    }
  };

  const saveNote = async (id: string) => {
    const res = await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminNote }),
    });
    const data = await res.json();
    if (data.success) {
      setNotice("Đã lưu ghi chú.");
      fetchData();
    }
  };

  const filtered = filter === "ALL" ? bookings : bookings.filter((b) => b.status === filter);
  const detailBooking = detailId ? bookings.find((b) => b.id === detailId) : null;

  // Stats
  const pending = bookings.filter((b) => b.status === "PENDING").length;
  const confirmed = bookings.filter((b) => b.status === "CONFIRMED").length;
  const today = bookings.filter((b) => {
    const d = new Date(b.startAt);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Quản lý lịch chụp</h2>
          <p className="mt-1 text-sm text-slate-500">Theo dõi lịch chụp mới, cập nhật trạng thái, ghi chú nội bộ.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="admin-card p-4 text-center">
          <Calendar className="mx-auto mb-2 h-5 w-5 text-[#D6A85C]" />
          <p className="text-xl font-bold text-white">{today}</p>
          <p className="text-xs text-slate-500">Hôm nay</p>
        </div>
        <div className="admin-card p-4 text-center">
          <Clock className="mx-auto mb-2 h-5 w-5 text-amber-200" />
          <p className="text-xl font-bold text-amber-200">{pending}</p>
          <p className="text-xs text-slate-500">Chờ xác nhận</p>
        </div>
        <div className="admin-card p-4 text-center">
          <Check className="mx-auto mb-2 h-5 w-5 text-emerald-300" />
          <p className="text-xl font-bold text-emerald-300">{confirmed}</p>
          <p className="text-xs text-slate-500">Đã xác nhận</p>
        </div>
      </div>

      {notice && (
        <div className="rounded-2xl border border-emerald-300/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
          {notice}
        </div>
      )}

      {/* Filter */}
      <div className="flex gap-1.5 overflow-x-auto rounded-2xl border border-white/8 bg-white/[0.025] p-1">
        {filterOptions.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setFilter(opt)}
            className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              filter === opt
                ? "bg-[#D6A85C] text-[#141414]"
                : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            {filterLabels[opt]}
            {opt !== "ALL" && ` (${bookings.filter((b) => b.status === opt).length})`}
          </button>
        ))}
      </div>

      {/* Detail Panel */}
      {detailBooking && (
        <section className="admin-card p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white">Chi tiết lịch #{detailBooking.bookingCode}</h3>
              <p className="text-sm text-slate-500">Xem thông tin và cập nhật trạng thái.</p>
            </div>
            <button type="button" onClick={() => setDetailId(null)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/8 text-slate-300">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <InfoRow label="Khách hàng" value={detailBooking.customer.name} />
            <InfoRow label="SĐT" value={detailBooking.customer.phone} />
            <InfoRow label="Gói chụp" value={detailBooking.service.name} />
            <InfoRow label="Nhiếp ảnh gia" value={detailBooking.staff.name} />
            <InfoRow label="Ngày giờ chụp" value={new Date(detailBooking.startAt).toLocaleString("vi-VN")} />
            <InfoRow label="Giá" value={formatPrice(detailBooking.totalPrice)} />
            <InfoRow label="Địa điểm" value={locationLabels[detailBooking.shootingLocationType || detailBooking.bookingType] || "Tại studio"} />
            {detailBooking.address && <InfoRow label="Địa chỉ chụp" value={detailBooking.address} />}
            {detailBooking.numberOfPeople && <InfoRow label="Số người chụp" value={`${detailBooking.numberOfPeople}`} />}
            {detailBooking.conceptStyle && <InfoRow label="Concept mong muốn" value={detailBooking.conceptStyle} />}
            {detailBooking.needMakeupStyling !== null && (
              <InfoRow label="Makeup/styling" value={detailBooking.needMakeupStyling ? "Có cần tư vấn" : "Không cần"} />
            )}
            {detailBooking.deliveryNote && <InfoRow label="Yêu cầu bàn giao" value={detailBooking.deliveryNote} />}
            {detailBooking.customerNote && <InfoRow label="Ghi chú khách" value={detailBooking.customerNote} full />}
          </div>

          {/* Admin note */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-slate-300">Ghi chú admin</label>
            <div className="flex gap-3">
              <textarea
                value={adminNote || detailBooking.adminNote || ""}
                onChange={(e) => setAdminNote(e.target.value)}
                rows={2}
                className="premium-input min-h-20 flex-1 resize-none"
                placeholder="Ghi chú nội bộ..."
              />
              <button
                type="button"
                onClick={() => saveNote(detailBooking.id)}
                className="btn-secondary shrink-0 self-end px-4"
              >
                Lưu
              </button>
            </div>
          </div>

          {/* Status actions */}
          {statusActions[detailBooking.status] && (
            <div className="mt-5 flex flex-wrap gap-2">
              {statusActions[detailBooking.status].map((action) => (
                <button
                  key={action.next}
                  type="button"
                  onClick={() => updateStatus(detailBooking.id, action.next)}
                  className={`btn-secondary text-sm ${action.color}`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="admin-card overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">Đang tải...</div>
        ) : filtered.length === 0 ? (
          <div className="p-5">
            <EmptyState title="Không có lịch chụp" description={filter === "ALL" ? "Lịch chụp sẽ xuất hiện khi khách đặt lịch từ website." : `Không có lịch chụp nào ở trạng thái "${filterLabels[filter]}".`} />
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="border-b border-white/10 bg-white/[0.02] text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-4 font-semibold">Mã lịch</th>
                    <th className="px-4 py-4 font-semibold">Khách hàng</th>
                    <th className="px-4 py-4 font-semibold">Gói chụp</th>
                    <th className="px-4 py-4 font-semibold">Thời gian</th>
                    <th className="px-4 py-4 font-semibold">Địa điểm</th>
                    <th className="px-4 py-4 font-semibold">Trạng thái</th>
                    <th className="px-4 py-4 text-right font-semibold">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filtered.map((booking) => (
                    <tr key={booking.id} className="cursor-pointer transition hover:bg-white/[0.03]" onClick={() => { setDetailId(booking.id); setAdminNote(booking.adminNote || ""); }}>
                      <td className="whitespace-nowrap px-4 py-4 font-mono text-xs font-medium text-[#D6A85C]">{booking.bookingCode}</td>
                      <td className="px-4 py-4">
                        <p className="font-semibold text-white">{booking.customer.name}</p>
                        <p className="mt-0.5 text-xs text-slate-400">{booking.customer.phone}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-white">{booking.service.name}</p>
                        <p className="mt-0.5 text-xs text-slate-400">{booking.staff.name}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <p className="font-medium text-white">
                          {new Date(booking.startAt).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {new Date(booking.startAt).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs">
                          {locationLabels[booking.shootingLocationType || booking.bookingType] || "Tại studio"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <StatusBadge status={booking.status} label={statusLabels[booking.status] || booking.status} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-right">
                        <div className="flex justify-end gap-1.5">
                          {statusActions[booking.status]?.map((action) => (
                            <button
                              key={action.next}
                              type="button"
                              onClick={(e) => { e.stopPropagation(); updateStatus(booking.id, action.next); }}
                              className={`rounded-xl border border-white/5 bg-white/[0.03] p-2 transition hover:bg-white/10 hover:shadow-md ${action.color}`}
                              title={action.label}
                            >
                              {action.next === "CONFIRMED" && <Check className="h-4 w-4" />}
                              {action.next === "COMPLETED" && <Check className="h-4 w-4" />}
                              {action.next === "CANCELLED" && <X className="h-4 w-4" />}
                              {action.next === "NO_SHOW" && <Eye className="h-4 w-4" />}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-4 p-4 lg:hidden">
              {filtered.map((booking) => (
                <article
                  key={booking.id}
                  className="cursor-pointer rounded-2xl border border-white/8 bg-white/[0.025] p-4 transition hover:border-white/12"
                  onClick={() => { setDetailId(booking.id); setAdminNote(booking.adminNote || ""); }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs font-medium text-[#D6A85C]">{booking.bookingCode}</p>
                      <h3 className="mt-1 font-bold text-white">{booking.customer.name}</h3>
                      <p className="text-sm text-slate-400">{booking.customer.phone}</p>
                    </div>
                    <StatusBadge status={booking.status} label={statusLabels[booking.status] || booking.status} />
                  </div>
                  
                  <div className="mt-4 grid gap-2.5 border-t border-white/5 pt-4 text-sm text-slate-300">
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-500">Gói chụp:</span> 
                      <span className="text-right font-medium text-white">{booking.service.name}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-500">Nhân sự:</span> 
                      <span className="text-right text-white">{booking.staff.name}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-500">Thời gian:</span> 
                      <span className="text-right font-medium text-white">
                        {new Date(booking.startAt).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })} - {new Date(booking.startAt).toLocaleDateString("vi-VN")}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-500">Địa điểm:</span> 
                      <span className="text-right text-white">{locationLabels[booking.shootingLocationType || booking.bookingType] || "Tại studio"}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                    <p className="font-bold text-[#D6A85C]">{formatPrice(booking.totalPrice)}</p>
                    {statusActions[booking.status] && (
                      <div className="flex gap-2">
                        {statusActions[booking.status].map((action) => (
                          <button
                            key={action.next}
                            type="button"
                            onClick={(e) => { e.stopPropagation(); updateStatus(booking.id, action.next); }}
                            className={`rounded-xl border border-white/8 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold transition hover:bg-white/10 ${action.color}`}
                          >
                            {action.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function InfoRow({ label, value, full }: { label: string; value: string; full?: boolean }) {
  return (
    <div className={`rounded-xl border border-white/8 bg-white/[0.025] px-4 py-3 ${full ? "md:col-span-2" : ""}`}>
      <p className="text-xs font-semibold text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
