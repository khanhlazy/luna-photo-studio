"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Calendar,
  CalendarHeart,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flower2,
  Home,
  Loader2,
  MapPin,
  Phone,
  Palette,
  Star,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn, formatDuration, formatPrice } from "@/lib/utils";
import { DEFAULT_CONTACT_SETTINGS, getContactSettings, type ContactSettings } from "@/lib/contact-settings";

type Service = {
  id: string;
  name: string;
  slug: string;
  category: string;
  basePrice: number;
  durationMin: number;
  shortDescription: string | null;
};

type Staff = {
  avatar: string | null;
  id: string;
  userId: string;
  displayName: string;
  bio: string | null;
  specialties: string | null;
  experienceYears: number;
  services?: { service: { id: string; name: string; slug: string } }[];
  user: { id: string; name: string };
};

type Slot = { time: string; available: boolean };
type BookingResult = { bookingCode: string; serviceName: string; startAt?: string; totalPrice?: number };
type PublicSettingsResponse = {
  success?: boolean;
  data?: Record<string, string>;
  contact?: ContactSettings;
};
type StepId = 1 | 2 | 3 | 4 | 5 | 6;
type ShootingLocationType = "STUDIO" | "OUTDOOR" | "CLIENT_LOCATION";

const steps: Array<{ id: StepId; label: string; icon: LucideIcon }> = [
  { id: 1, label: "Gói chụp", icon: Flower2 },
  { id: 2, label: "Nhiếp ảnh gia", icon: User },
  { id: 3, label: "Ngày giờ", icon: Calendar },
  { id: 4, label: "Địa điểm", icon: MapPin },
  { id: 5, label: "Thông tin", icon: Users },
  { id: 6, label: "Xác nhận", icon: CheckCircle2 },
];

const shootingLocationOptions: Array<{ value: ShootingLocationType; label: string; helper: string }> = [
  { value: "STUDIO", label: "Tại studio", helper: "Phù hợp chân dung, profile, sản phẩm và concept kiểm soát ánh sáng." },
  { value: "OUTDOOR", label: "Ngoại cảnh", helper: "Phù hợp ảnh cưới, couple, kỷ yếu và gia đình với bối cảnh tự nhiên." },
  { value: "CLIENT_LOCATION", label: "Tại địa điểm khách hàng", helper: "Phù hợp sự kiện, doanh nghiệp, gia đình hoặc sản phẩm cần chụp tại chỗ." },
];

const locationLabels: Record<ShootingLocationType, string> = {
  STUDIO: "Tại studio",
  OUTDOOR: "Ngoại cảnh",
  CLIENT_LOCATION: "Tại địa điểm khách hàng",
};

function dateToInputValue(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function monthToInputValue(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  return `${year}-${month}`;
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

function monthInputToDate(value: string) {
  const [year, month] = value.split("-").map(Number);
  return new Date(year, month - 1, 1);
}

function getMonthDates(month: Date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = startOfMonth(month);
  const end = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  const firstDate = end < today ? today : start < today ? today : start;
  const totalDays = Math.max(0, end.getDate() - firstDate.getDate() + 1);

  return Array.from({ length: totalDays }, (_, index) => {
    const date = new Date(firstDate);
    date.setDate(firstDate.getDate() + index);
    return dateToInputValue(date);
  });
}

function formatDateVN(dateStr: string) {
  const date = new Date(`${dateStr}T00:00:00`);
  const dayNames = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  return {
    day: dayNames[date.getDay()],
    date: date.getDate(),
    month: date.getMonth() + 1,
    full: date.toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit" }),
  };
}

function getSpecialties(staff: Staff) {
  if (!staff.specialties) return [];
  try {
    const parsed = JSON.parse(staff.specialties);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string").slice(0, 3) : [];
  } catch {
    return [];
  }
}

export default function BookingPage() {
  const dateScrollerRef = useRef<HTMLDivElement>(null);
  const dateDragRef = useRef({ active: false, startX: 0, scrollLeft: 0, wasDragged: false, targetDate: "" });
  const [step, setStep] = useState<StepId | 7>(1);
  const [services, setServices] = useState<Service[]>([]);
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [loadingStaff, setLoadingStaff] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [contactSettings, setContactSettings] = useState<ContactSettings>(DEFAULT_CONTACT_SETTINGS);

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [visibleMonth, setVisibleMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [shootingLocationType, setShootingLocationType] = useState<ShootingLocationType>("STUDIO");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    numberOfPeople: "1",
    conceptStyle: "",
    needMakeupStyling: false,
    deliveryNote: "",
    note: "",
    consent: false,
  });
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/settings", { cache: "no-store" })
      .then((response) => response.json() as Promise<PublicSettingsResponse>)
      .then((data) => {
        if (cancelled || !data.success) return;
        setContactSettings(data.contact || getContactSettings(data.data || {}));
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    fetch("/api/services")
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setServices(data.data);
          const slug = new URLSearchParams(window.location.search).get("service");
          const preselected = data.data.find((service: Service) => service.slug === slug);
          if (preselected) {
            setSelectedService(preselected);
            setStep(2);
          }
        }
      })
      .finally(() => setLoadingServices(false));
  }, []);

  useEffect(() => {
    if (!selectedService) return;
    let cancelled = false;

    const loadStaff = async () => {
      await Promise.resolve();
      if (cancelled) return;
      setLoadingStaff(true);
      try {
        const response = await fetch("/api/staff");
        const data = await response.json();
        if (!cancelled && data.success) setStaffList(data.data);
      } finally {
        if (!cancelled) setLoadingStaff(false);
      }
    };

    void loadStaff();
    return () => {
      cancelled = true;
    };
  }, [selectedService]);

  useEffect(() => {
    if (!selectedStaff || !selectedDate || !selectedService) {
      let cancelled = false;
      void Promise.resolve().then(() => {
        if (!cancelled) setLoadingSlots(false);
      });
      return () => {
        cancelled = true;
      };
    }
    let cancelled = false;

    const loadSlots = async () => {
      await Promise.resolve();
      if (cancelled) return;
      setLoadingSlots(true);
      try {
        const params = new URLSearchParams({
          staffId: selectedStaff.user.id,
          date: selectedDate,
          serviceId: selectedService.id,
        });
        const response = await fetch(`/api/availability?${params.toString()}`, { cache: "no-store" });
        const data = await response.json();
        if (!cancelled) setSlots(data.success ? data.data.slots : []);
      } catch {
        if (!cancelled) setSlots([]);
      } finally {
        if (!cancelled) setLoadingSlots(false);
      }
    };

    void loadSlots();
    return () => {
      cancelled = true;
    };
  }, [selectedStaff, selectedDate, selectedService]);

  const availableStaff = useMemo(() => {
    if (!selectedService) return staffList;
    return staffList.filter((staff) => {
      const catClean = selectedService.category.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
      const nameClean = selectedService.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
      
      let specArray: string[] = [];
      try {
        if (staff.specialties) {
          const parsed = JSON.parse(staff.specialties);
          if (Array.isArray(parsed)) {
            specArray = parsed.map(s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"));
          } else {
            specArray = [String(parsed).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d")];
          }
        }
      } catch {
        // Fallback to string processing if not JSON
        const specsClean = (staff.specialties || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
        specArray = specsClean.split(",").map(s => s.trim()).filter(s => s);
      }
      
      const hasMatch = specArray.some(s => s.includes(catClean) || catClean.includes(s) || s.includes(nameClean) || nameClean.includes(s));
      const isLinked = staff.services?.some((item) => item.service.id === selectedService.id);

      // If they explicitly matched by specialty, show them. 
      // Or if they are explicitly linked via relations.
      // If neither, and they have no specialties defined and no links, they can do everything (fallback).
      if (hasMatch || isLinked) return true;
      if (!staff.specialties && !staff.services?.length) return true;
      
      return false;
    });
  }, [selectedService, staffList]);
  const availableSlots = useMemo(() => slots.filter((slot) => slot.available), [slots]);

  const minMonth = useMemo(() => monthToInputValue(new Date()), []);
  const maxMonth = useMemo(() => monthToInputValue(addMonths(new Date(), 12)), []);
  const visibleMonthValue = monthToInputValue(visibleMonth);
  const visibleMonthLabel = visibleMonth.toLocaleDateString("vi-VN", { month: "long", year: "numeric" });
  const canGoPrevMonth = visibleMonthValue > minMonth;
  const canGoNextMonth = visibleMonthValue < maxMonth;
  const dates = useMemo(() => getMonthDates(visibleMonth), [visibleMonth]);

  const summary = [
    { label: "Gói chụp", value: selectedService?.name || "Chưa chọn" },
    { label: "Nhiếp ảnh gia", value: selectedStaff?.displayName || "Chưa chọn" },
    { label: "Ngày giờ chụp", value: selectedDate && selectedTime ? `${formatDateVN(selectedDate).full}, ${selectedTime}` : "Chưa chọn" },
    { label: "Hình thức chụp", value: locationLabels[shootingLocationType] },
    { label: "Địa điểm", value: formData.address.trim() || (shootingLocationType === "STUDIO" ? contactSettings.studioName : "Chưa nhập") },
    { label: "Số người", value: formData.numberOfPeople ? `${formData.numberOfPeople} người` : "Chưa nhập" },
    { label: "Concept", value: formData.conceptStyle.trim() || "Studio tư vấn thêm" },
    { label: "Makeup/styling", value: formData.needMakeupStyling ? "Cần tư vấn thêm" : "Không cần" },
    { label: "Tạm tính", value: selectedService ? formatPrice(selectedService.basePrice) : "0đ" },
  ];

  const clearSelectedDate = () => {
    setSelectedDate("");
    setSelectedTime("");
    setLoadingSlots(false);
    setSlots([]);
    window.setTimeout(() => dateScrollerRef.current?.scrollTo({ left: 0, behavior: "smooth" }), 0);
  };

  const changeVisibleMonth = (offset: number) => {
    setVisibleMonth((current) => {
      const next = addMonths(current, offset);
      const nextValue = monthToInputValue(next);
      if (nextValue < minMonth) return monthInputToDate(minMonth);
      if (nextValue > maxMonth) return monthInputToDate(maxMonth);
      return next;
    });
    clearSelectedDate();
  };

  const selectVisibleMonth = (value: string) => {
    if (!value) return;
    if (value < minMonth) setVisibleMonth(monthInputToDate(minMonth));
    else if (value > maxMonth) setVisibleMonth(monthInputToDate(maxMonth));
    else setVisibleMonth(monthInputToDate(value));
    clearSelectedDate();
  };

  const scrollDateRail = (direction: -1 | 1) => {
    dateScrollerRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  const chooseDate = (dateValue: string) => {
    if (loadingSlots || selectedDate === dateValue) return;
    setSelectedDate(dateValue);
    setSelectedTime("");
    setLoadingSlots(true);
  };

  const startDateDrag = (clientX: number, targetDate: string) => {
    const rail = dateScrollerRef.current;
    if (!rail) return;
    dateDragRef.current = { active: true, startX: clientX, scrollLeft: rail.scrollLeft, wasDragged: false, targetDate };
  };

  const moveDateDrag = (clientX: number) => {
    const rail = dateScrollerRef.current;
    const drag = dateDragRef.current;
    if (!rail || !drag.active) return;
    const distance = clientX - drag.startX;
    if (Math.abs(distance) > 6) drag.wasDragged = true;
    rail.scrollLeft = drag.scrollLeft - distance;
  };

  const stopDateDrag = () => {
    dateDragRef.current.active = false;
  };

  const goToStep = (nextStep: StepId | 7) => {
    setError("");
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chooseService = (service: Service) => {
    setSelectedService(service);
    setSelectedStaff(null);
    setSelectedDate("");
    setSelectedTime("");
    setSlots([]);
  };

  const validateCustomer = () => {
    if (!formData.name.trim()) return "Vui lòng nhập họ và tên.";
    if (!formData.phone.trim()) return "Vui lòng nhập số điện thoại.";
    if (!formData.numberOfPeople.trim() || Number(formData.numberOfPeople) < 1) return "Vui lòng nhập số người tham gia chụp.";
    if (!formData.consent) return "Vui lòng đồng ý để studio liên hệ xác nhận lịch.";
    return "";
  };

  const handleNext = () => {
    if (step === 1 && !selectedService) return setError("Vui lòng chọn gói chụp bạn muốn đặt.");
    if (step === 2 && !selectedStaff) return setError("Vui lòng chọn nhiếp ảnh gia.");
    if (step === 3 && (!selectedDate || !selectedTime)) return setError("Vui lòng chọn ngày và khung giờ còn trống.");
    if (step === 4 && shootingLocationType !== "STUDIO" && !formData.address.trim()) return setError("Vui lòng nhập địa điểm chụp hoặc địa chỉ.");
    if (step === 5) {
      const validation = validateCustomer();
      if (validation) return setError(validation);
    }
    if (step < 6) goToStep((step + 1) as StepId);
  };

  const handleSubmit = async () => {
    if (!selectedService || !selectedStaff || !selectedDate || !selectedTime) {
      setError("Vui lòng kiểm tra lại gói chụp, nhiếp ảnh gia và khung giờ.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedService.id,
          staffId: selectedStaff.user.id,
          startAt: `${selectedDate}T${selectedTime}:00`,
          customerName: formData.name,
          customerPhone: formData.phone,
          customerEmail: formData.email || undefined,
          shootingLocationType,
          bookingType: shootingLocationType === "STUDIO" ? "STUDIO" : "HOME",
          address: formData.address || undefined,
          numberOfPeople: Number(formData.numberOfPeople) || undefined,
          conceptStyle: formData.conceptStyle || undefined,
          needMakeupStyling: formData.needMakeupStyling,
          deliveryNote: formData.deliveryNote || undefined,
          note: formData.note || undefined,
          consent: formData.consent,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setBookingResult(data.data);
        goToStep(7);
      } else {
        setError(data.error?.message || "Có lỗi xảy ra, vui lòng thử lại.");
      }
    } catch {
      setError("Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 7 && bookingResult) {
    return (
      <div className="relative -mt-20 flex min-h-screen items-center justify-center bg-[#080808] px-4 py-24 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(214,168,92,0.16),transparent_30rem)]" />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full max-w-lg rounded-3xl border border-[#D6A85C]/18 bg-[#141414] p-5 text-center shadow-[0_26px_90px_rgba(0,0,0,0.42)] md:p-9"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D6A85C] text-[#080808]">
            <Check className="h-8 w-8" strokeWidth={3} />
          </div>
          <p className="mt-6 text-xs font-bold uppercase text-[#D6A85C]">Yêu cầu đã được gửi</p>
          <h1 className="mt-2 font-heading text-3xl font-medium text-[#F7F1E8] md:text-4xl">Đặt lịch chụp ảnh thành công</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#A3A3A3]">
            Đặt lịch chụp ảnh thành công! Studio sẽ liên hệ xác nhận lịch và tư vấn concept trong thời gian sớm nhất.
          </p>

          <div className="my-6 rounded-2xl border border-[#D6A85C]/18 bg-[#080808]/60 p-4 md:my-7 md:p-5">
            <p className="text-xs font-bold uppercase text-[#D6A85C]">Mã đặt lịch</p>
            <p className="mt-2 text-3xl font-black text-[#F5C76B] md:text-4xl">{bookingResult.bookingCode}</p>
            <p className="mt-3 border-t border-[#D6A85C]/10 pt-3 text-sm text-[#F7F1E8]">{bookingResult.serviceName}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <a href={contactSettings.zaloUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Nhắn Zalo
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link href="/" className="btn-secondary">
              Về trang chủ
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative -mt-20 min-h-screen bg-[#080808] pb-32 pt-24 text-[#F7F1E8] sm:pb-12 md:pb-16 md:pt-28">
      <div className="absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(circle_at_70%_0%,rgba(214,168,92,0.15),transparent_30rem),linear-gradient(180deg,#1C1C1C_0%,#080808_100%)]" />

      <div className="container-custom relative">
        <div className="mb-5 grid gap-4 lg:mb-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6A85C]/20 bg-[#141414]/70 px-3 py-1.5 text-[11px] font-bold uppercase text-[#F5C76B] md:px-4 md:py-2 md:text-xs">
              <CalendarHeart className="h-4 w-4" />
              Đặt lịch nhanh
            </span>
            <h1 className="mt-3 font-heading text-3xl font-medium leading-tight text-[#F7F1E8] md:mt-4 md:text-5xl">
              Đặt lịch chụp ảnh
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#A3A3A3] md:text-base md:leading-7">
              Chọn gói chụp, nhiếp ảnh gia, ngày giờ, địa điểm và để lại thông tin. Studio sẽ gọi hoặc nhắn Zalo để xác nhận concept trước khi giữ lịch.
            </p>
          </div>
          <a href={contactSettings.zaloUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full text-xs uppercase sm:w-fit">
            Cần hỗ trợ? Nhắn Zalo
          </a>
        </div>

        <StepTabs step={step as StepId} goToStep={goToStep} />

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 rounded-2xl border border-rose-300/20 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-100"
          >
            {error}
          </motion.div>
        )}

        <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-6">
          <section className="min-w-0 rounded-3xl border border-[#D6A85C]/18 bg-[#141414] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] md:p-6">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="service" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                  <StepHeader title="Chọn gói chụp" description="Chọn một gói phù hợp với nhu cầu và dịp chụp của bạn." />
                  {loadingServices ? (
                    <div className="grid gap-3 md:grid-cols-2">
                      {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="h-28 animate-pulse rounded-2xl bg-white/[0.04]" />
                      ))}
                    </div>
                  ) : (
                    <div className="grid gap-3 md:grid-cols-2">
                      {services.map((service) => (
                        <SelectableCard
                          key={service.id}
                          selected={selectedService?.id === service.id}
                          onClick={() => chooseService(service)}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-xs font-bold uppercase text-[#D6A85C]">{service.category}</p>
                              <h2 className="mt-1 text-base font-bold text-[#F7F1E8]">{service.name}</h2>
                              {service.shortDescription && <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#A3A3A3]">{service.shortDescription}</p>}
                            </div>
                            <CheckDot checked={selectedService?.id === service.id} />
                          </div>
                          <div className="mt-4 flex items-center justify-between border-t border-[#D6A85C]/10 pt-4">
                            <span className="font-bold text-[#F5C76B]">{formatPrice(service.basePrice)}</span>
                            <span className="inline-flex items-center gap-1.5 text-xs text-[#A3A3A3]">
                              <Clock className="h-3.5 w-3.5" />
                              {formatDuration(service.durationMin)}
                            </span>
                          </div>
                        </SelectableCard>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="staff" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                  <StepHeader title="Chọn nhiếp ảnh gia" description="Chọn nhiếp ảnh gia bạn muốn. Nếu chưa chắc, LUNA có thể tư vấn qua Zalo." />
                  {loadingStaff ? (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="h-36 animate-pulse rounded-2xl bg-white/[0.04]" />
                      ))}
                    </div>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {availableStaff.map((staff) => (
                        <SelectableCard
                          key={staff.id}
                          selected={selectedStaff?.id === staff.id}
                          onClick={() => {
                            setSelectedStaff(staff);
                            setSelectedDate("");
                            setSelectedTime("");
                            setSlots([]);
                          }}
                          className="text-center"
                        >
                          <div className="mx-auto flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-[#D6A85C]/22 bg-[#D6A85C]/10">{staff.avatar ? (<img src={staff.avatar} alt={staff.displayName} className="h-full w-full object-cover" />) : (<span className="font-heading text-2xl text-[#F5C76B]">{staff.displayName.charAt(0)}</span>)}</div>
                          <h2 className="mt-3 text-base font-bold text-[#F7F1E8]">{staff.displayName}</h2>
                          <p className="mt-1 text-xs text-[#A3A3A3]">{staff.experienceYears || 1}+ năm kinh nghiệm</p>
                          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                            {(getSpecialties(staff).length ? getSpecialties(staff) : ["Nhiếp ảnh gia"]).map((specialty) => (
                              <span key={specialty} className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[11px] text-[#D6D0C7]">
                                {specialty}
                              </span>
                            ))}
                          </div>
                        </SelectableCard>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="time" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                  <StepHeader title="Chọn ngày giờ" description="Chọn ngày chụp trước, sau đó chọn khung giờ còn trống." />

                  <div className="min-w-0 rounded-2xl border border-[#D6A85C]/14 bg-[#080808]/42 p-4">
                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <h2 className="flex items-center gap-2 text-sm font-bold text-[#F7F1E8]">
                        <Calendar className="h-4 w-4 text-[#F5C76B]" />
                        Ngày chụp
                      </h2>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => changeVisibleMonth(-1)}
                          disabled={!canGoPrevMonth}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6A85C]/16 bg-[#141414] text-[#F5C76B] transition hover:border-[#D6A85C]/45 disabled:cursor-not-allowed disabled:opacity-35"
                          aria-label="Tháng trước"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <label htmlFor="booking-month" className="sr-only">
                          Chọn tháng
                        </label>
                        <input
                          id="booking-month"
                          type="month"
                          value={visibleMonthValue}
                          min={minMonth}
                          max={maxMonth}
                          onChange={(event) => selectVisibleMonth(event.target.value)}
                          className="h-10 min-w-[150px] rounded-full border border-[#D6A85C]/18 bg-[#141414] px-3 text-sm font-bold text-[#F7F1E8] outline-none transition focus:border-[#D6A85C]/60"
                        />
                        <button
                          type="button"
                          onClick={() => changeVisibleMonth(1)}
                          disabled={!canGoNextMonth}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6A85C]/16 bg-[#141414] text-[#F5C76B] transition hover:border-[#D6A85C]/45 disabled:cursor-not-allowed disabled:opacity-35"
                          aria-label="Tháng sau"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p className="text-xs font-bold uppercase text-[#D6A85C]">{visibleMonthLabel}</p>
                      <div className="hidden items-center gap-2 sm:flex">
                        <button
                          type="button"
                          onClick={() => scrollDateRail(-1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6A85C]/16 bg-[#141414] text-[#F5C76B] transition hover:border-[#D6A85C]/45"
                          aria-label="Cuộn ngày sang trái"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => scrollDateRail(1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6A85C]/16 bg-[#141414] text-[#F5C76B] transition hover:border-[#D6A85C]/45"
                          aria-label="Cuộn ngày sang phải"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div
                      ref={dateScrollerRef}
                      onPointerDown={(event) => {
                        if (event.pointerType !== "mouse" || event.button !== 0) return;
                        const dateButton = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-date]");
                        startDateDrag(event.clientX, dateButton?.dataset.date || "");
                      }}
                      onPointerMove={(event) => moveDateDrag(event.clientX)}
                      onPointerUp={() => stopDateDrag()}
                      onPointerCancel={() => stopDateDrag()}
                      onPointerLeave={() => stopDateDrag()}
                      className="flex w-full min-w-0 max-w-full cursor-grab snap-x snap-mandatory select-none gap-2 overflow-x-auto pb-3 pr-1 active:cursor-grabbing [scrollbar-color:rgba(214,168,92,0.45)_transparent] [scrollbar-width:thin] [touch-action:pan-x] [-webkit-overflow-scrolling:touch]"
                    >
                      {dates.length === 0 ? (
                        <div className="w-full">
                          <EmptyBox text="Tháng này không còn ngày có thể đặt lịch." />
                        </div>
                      ) : (
                        dates.map((dateValue) => {
                          const date = formatDateVN(dateValue);
                          const isSelected = selectedDate === dateValue;
                          const isToday = dateValue === dateToInputValue(new Date());
                          return (
                            <button
                              type="button"
                              key={dateValue}
                              data-date={dateValue}
                              disabled={loadingSlots}
                              onClick={() => {
                                if (!dateDragRef.current.wasDragged) {
                                  chooseDate(dateValue);
                                }
                              }}
                              className={cn(
                                "h-[86px] w-[74px] shrink-0 snap-start rounded-2xl border text-center transition disabled:pointer-events-none disabled:opacity-60",
                                isSelected
                                  ? "border-[#D6A85C] bg-[#D6A85C] text-[#080808]"
                                  : "border-[#D6A85C]/16 bg-[#141414] text-[#F7F1E8] hover:border-[#D6A85C]/45",
                              )}
                            >
                              <span className="block text-[11px] font-bold uppercase">{isToday ? "Hôm nay" : date.day}</span>
                              <span className="block font-heading text-3xl font-semibold leading-none">{date.date}</span>
                              <span className="block text-[11px]">Tháng {date.month}</span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-[#D6A85C]/14 bg-[#080808]/42 p-4">
                    <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#F7F1E8]">
                      <Clock className="h-4 w-4 text-[#F5C76B]" />
                      Giờ còn trống
                    </h2>
                    <div className="relative min-h-[150px]">
                      {!selectedDate ? (
                        <EmptyBox text="Vui lòng chọn ngày trước." />
                      ) : loadingSlots && availableSlots.length === 0 ? (
                        <EmptyBox text="Đang tải khung giờ còn trống..." />
                      ) : availableSlots.length === 0 ? (
                        <EmptyBox text="Ngày này chưa có khung giờ trống." />
                      ) : (
                        <>
                          <div className={cn("grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5", loadingSlots && "pointer-events-none opacity-35")}>
                            {availableSlots.map((slot) => {
                              const isSelected = selectedTime === slot.time;
                              return (
                                <button
                                  type="button"
                                  key={slot.time}
                                  onClick={() => setSelectedTime(slot.time)}
                                  disabled={loadingSlots}
                                  className="slot-time-button"
                                  style={{
                                    backgroundColor: isSelected ? "#D6A85C" : "#141414",
                                    borderColor: isSelected ? "#D6A85C" : "rgba(214, 168, 92, 0.16)",
                                    color: isSelected ? "#080808" : "#F7F1E8",
                                  }}
                                >
                                  <span
                                    className="slot-time-label"
                                    style={{
                                      color: isSelected ? "#080808" : "#F7F1E8",
                                    }}
                                  >
                                    {slot.time}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {loadingSlots && (
                            <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-[#080808]/72 px-4 text-center backdrop-blur-sm" aria-live="polite">
                              <div className="inline-flex items-center gap-2 rounded-full border border-[#D6A85C]/18 bg-[#141414]/88 px-4 py-3 text-sm font-bold text-[#F5C76B] shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Đang tải khung giờ còn trống...
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div key="location" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                  <StepHeader title="Chọn địa điểm chụp" description="Chọn hình thức chụp để studio chuẩn bị ánh sáng, ekip và lịch di chuyển phù hợp." />
                  <div className="grid gap-3 md:grid-cols-3">
                    {shootingLocationOptions.map((item) => (
                      <button
                        type="button"
                        key={item.value}
                        onClick={() => setShootingLocationType(item.value)}
                        className={cn(
                          "rounded-2xl border p-4 text-left transition hover:-translate-y-0.5",
                          shootingLocationType === item.value
                            ? "border-[#D6A85C] bg-[#D6A85C]/10 shadow-[0_18px_42px_rgba(214,168,92,0.12)]"
                            : "border-[#D6A85C]/14 bg-[#080808]/45 hover:border-[#D6A85C]/45",
                        )}
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span className="text-sm font-bold text-[#F7F1E8]">{item.label}</span>
                          <CheckDot checked={shootingLocationType === item.value} />
                        </span>
                        <span className="mt-3 block text-xs leading-5 text-[#A3A3A3]">{item.helper}</span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5">
                    <Field label={shootingLocationType === "STUDIO" ? "Địa điểm chụp / địa chỉ" : "Địa điểm chụp / địa chỉ *"} icon={MapPin}>
                      <input
                        value={formData.address}
                        onChange={(event) => setFormData({ ...formData, address: event.target.value })}
                        className="premium-input bg-[#080808]/70"
                        placeholder={shootingLocationType === "STUDIO" ? `${contactSettings.studioName} hoặc ghi chú phòng/chủ đề` : "Tên địa điểm, số nhà, tên đường, phường/xã..."}
                      />
                    </Field>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div key="info" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                  <StepHeader title="Nhập thông tin khách hàng" description="LUNA chỉ dùng thông tin này để xác nhận lịch và tư vấn concept chụp." />
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Họ và tên *" icon={User}>
                      <input
                        value={formData.name}
                        onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                        className="premium-input bg-[#080808]/70"
                        placeholder="Nguyễn Minh Anh"
                      />
                    </Field>
                    <Field label="Số điện thoại *" icon={Phone}>
                      <input
                        value={formData.phone}
                        onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
                        className="premium-input bg-[#080808]/70"
                        placeholder="0912 345 678"
                        type="tel"
                      />
                    </Field>
                    <Field label="Email" icon={Bot}>
                      <input
                        value={formData.email}
                        onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                        className="premium-input bg-[#080808]/70"
                        placeholder="Email nếu có"
                        type="email"
                      />
                    </Field>
                    <Field label="Số người tham gia chụp *" icon={Users}>
                      <input
                        value={formData.numberOfPeople}
                        onChange={(event) => setFormData({ ...formData, numberOfPeople: event.target.value })}
                        className="premium-input bg-[#080808]/70"
                        placeholder="1"
                        min={1}
                        type="number"
                      />
                    </Field>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <Field label="Concept mong muốn" icon={Palette}>
                      <input
                        value={formData.conceptStyle}
                        onChange={(event) => setFormData({ ...formData, conceptStyle: event.target.value })}
                        className="premium-input bg-[#080808]/70"
                        placeholder="Ví dụ: cinematic, áo dài nhẹ nhàng, tối giản..."
                      />
                    </Field>
                    <Field label="Makeup/styling đi kèm" icon={Home}>
                      <label className="flex min-h-[46px] cursor-pointer items-center gap-3 rounded-2xl border border-[#D6A85C]/16 bg-[#080808]/70 px-4 py-3 text-sm text-[#D6D0C7]">
                        <input
                          type="checkbox"
                          checked={formData.needMakeupStyling}
                          onChange={(event) => setFormData({ ...formData, needMakeupStyling: event.target.checked })}
                          className="h-4 w-4 accent-[#D6A85C]"
                        />
                        Có cần makeup/styling đi kèm
                      </label>
                    </Field>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <Field label="Yêu cầu bàn giao ảnh" icon={CheckCircle2}>
                      <input
                        value={formData.deliveryNote}
                        onChange={(event) => setFormData({ ...formData, deliveryNote: event.target.value })}
                        className="premium-input bg-[#080808]/70"
                        placeholder="Ví dụ: cần ảnh gấp, ưu tiên ảnh online..."
                      />
                    </Field>
                    <Field label="Ghi chú thêm" icon={Palette}>
                      <textarea
                        value={formData.note}
                        onChange={(event) => setFormData({ ...formData, note: event.target.value })}
                        rows={3}
                        className="premium-input min-h-24 resize-none bg-[#080808]/70"
                        placeholder="Ví dụ: có trẻ nhỏ, cần chụp nhóm, cần tư vấn trang phục..."
                      />
                    </Field>
                  </div>

                  <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border border-[#D6A85C]/18 bg-[#080808]/45 p-4">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(event) => setFormData({ ...formData, consent: event.target.checked })}
                      className="mt-1 h-4 w-4 accent-[#D6A85C]"
                    />
                    <span className="text-sm leading-6 text-[#D6D0C7]">
                      Tôi đồng ý để {contactSettings.studioName} liên hệ xác nhận lịch và tư vấn concept trước khi lịch chính thức được giữ.
                    </span>
                  </label>
                </motion.div>
              )}

              {step === 6 && (
                <motion.div key="confirm" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                  <StepHeader title="Xác nhận lịch hẹn" description="Kiểm tra nhanh thông tin trước khi gửi yêu cầu." />
                  <div className="rounded-2xl border border-[#D6A85C]/18 bg-[#080808]/45 p-4 md:p-5">
                    <div className="grid gap-3">
                      {summary.map((item) => (
                        <div key={item.label} className="flex items-start justify-between gap-4 border-b border-[#D6A85C]/10 pb-3 last:border-0 last:pb-0">
                          <span className="text-sm text-[#A3A3A3]">{item.label}</span>
                          <span className={cn("max-w-[62%] text-right text-sm font-bold", item.label === "Tạm tính" ? "text-xl text-[#F5C76B]" : "text-[#F7F1E8]")}>
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#D6A85C]/14 bg-[#080808]/45 p-4">
                      <p className="text-xs font-bold uppercase text-[#D6A85C]">Người đặt lịch</p>
                      <p className="mt-2 font-bold text-[#F7F1E8]">{formData.name}</p>
                      <p className="text-sm text-[#A3A3A3]">{formData.phone}</p>
                    </div>
                    <div className="rounded-2xl border border-[#D6A85C]/14 bg-[#080808]/45 p-4 text-sm leading-7 text-[#A3A3A3]">
                      Sau khi gửi, LUNA sẽ gọi hoặc nhắn Zalo để xác nhận concept, địa điểm và lịch chụp trước khi giữ lịch chính thức.
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-6 flex gap-3 border-t border-[#D6A85C]/10 pt-5 sm:flex-row sm:items-center sm:justify-between max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-50 max-sm:mt-0 max-sm:items-center max-sm:border-[#D6A85C]/18 max-sm:bg-[#080808]/95 max-sm:px-4 max-sm:pb-[calc(env(safe-area-inset-bottom)+0.75rem)] max-sm:pt-3 max-sm:shadow-[0_-18px_60px_rgba(0,0,0,0.42)] max-sm:backdrop-blur-2xl">
              <button
                type="button"
                onClick={() => goToStep(Math.max(1, (step as number) - 1) as StepId)}
                disabled={step === 1}
                className={cn(
                  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-bold text-[#A3A3A3] transition hover:bg-white/[0.05] hover:text-[#F7F1E8] disabled:pointer-events-none disabled:opacity-30 max-sm:h-12 max-sm:w-[38%] max-sm:border max-sm:border-[#D6A85C]/18 max-sm:bg-[#141414] max-sm:px-3 max-sm:text-[13px] max-sm:text-[#F7F1E8]",
                  step === 1 && "max-sm:hidden",
                )}
              >
                <ChevronLeft className="h-4 w-4" />
                Quay lại
              </button>

              {step === 6 ? (
                <button type="button" onClick={handleSubmit} disabled={submitting} className="btn-primary min-w-40 text-xs uppercase disabled:opacity-60 max-sm:h-12 max-sm:min-w-0 max-sm:flex-1 max-sm:px-3 max-sm:text-[13px]">
                  {submitting ? "Đang gửi..." : "Gửi yêu cầu"}
                  <Check className="h-4 w-4" />
                </button>
              ) : (
                <button type="button" onClick={handleNext} className="btn-primary min-w-36 text-xs uppercase max-sm:h-12 max-sm:min-w-0 max-sm:flex-1 max-sm:px-3 max-sm:text-[13px]">
                  Tiếp tục
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </section>

          <aside className="hidden lg:sticky lg:top-24 lg:block">
            <BookingSummary summary={summary} selectedService={selectedService} step={step as StepId} />
          </aside>
        </div>
      </div>
    </div>
  );
}

function StepTabs({ step, goToStep }: { step: StepId; goToStep: (step: StepId) => void }) {
  return (
    <div className="mb-5 -mx-2 overflow-x-auto px-2 pb-1 hide-scrollbar sm:mx-0 sm:px-0">
      <div className="flex min-w-max gap-2">
        {steps.map((item) => {
          const isActive = step === item.id;
          const isDone = step > item.id;
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => isDone && goToStep(item.id)}
              className={cn(
                "flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-bold transition sm:h-11 sm:px-3.5 sm:text-sm",
                isActive
                  ? "border-[#D6A85C] bg-[#D6A85C] text-[#080808]"
                  : isDone
                    ? "border-[#D6A85C]/35 bg-[#141414] text-[#F5C76B] hover:border-[#D6A85C]"
                    : "border-[#D6A85C]/12 bg-[#141414]/70 text-[#75656b]",
              )}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-5">
      <h2 className="font-heading text-2xl font-medium leading-tight text-[#F7F1E8] md:text-3xl">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-[#A3A3A3]">{description}</p>
    </div>
  );
}

function SelectableCard({
  selected,
  onClick,
  className,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-2xl border p-3.5 text-left transition hover:-translate-y-0.5 sm:p-4",
        selected
          ? "border-[#D6A85C] bg-[#D6A85C]/10 shadow-[0_18px_42px_rgba(214,168,92,0.12)]"
          : "border-[#D6A85C]/14 bg-[#080808]/45 hover:border-[#D6A85C]/45",
        className,
      )}
    >
      {children}
    </button>
  );
}

function CheckDot({ checked }: { checked: boolean }) {
  return (
    <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full border", checked ? "border-[#D6A85C] bg-[#D6A85C] text-[#080808]" : "border-[#D6A85C]/22 text-transparent")}>
      <Check className="h-3.5 w-3.5" strokeWidth={3} />
    </span>
  );
}

function Field({ label, icon: Icon, children }: { label: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#F5C76B]">
        <Icon className="h-4 w-4" />
        {label}
      </label>
      {children}
    </div>
  );
}

function EmptyBox({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#D6A85C]/16 bg-[#141414]/55 px-4 py-8 text-center text-sm text-[#A3A3A3]">
      {text}
    </div>
  );
}

function BookingSummary({
  summary,
  selectedService,
  step,
}: {
  summary: { label: string; value: string }[];
  selectedService: Service | null;
  step: StepId;
}) {
  return (
    <div className="rounded-3xl border border-[#D6A85C]/18 bg-[#141414] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] md:p-5">
      <div className="flex items-center gap-3 border-b border-[#D6A85C]/10 pb-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D6A85C]/14 text-[#F5C76B]">
          <Star className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-heading text-2xl font-medium text-[#F7F1E8]">Tóm tắt lịch</h2>
          <p className="text-xs font-bold uppercase text-[#D6A85C]">Bước {Math.min(step, 6)} / 6</p>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {summary.map((item) => {
          const isTotal = item.label === "Tạm tính";
          const empty = item.value === "Chưa chọn" || item.value === "0đ";
          return (
            <div key={item.label} className={cn("flex justify-between gap-4", isTotal && "border-t border-[#D6A85C]/10 pt-4")}>
              <span className="text-sm text-[#A3A3A3]">{item.label}</span>
              <span className={cn("max-w-[62%] text-right text-sm font-bold", empty ? "text-[#75656b]" : isTotal ? "text-lg text-[#F5C76B]" : "text-[#F7F1E8]")}>
                {item.value}
              </span>
            </div>
          );
        })}
      </div>

      {selectedService && (
        <div className="mt-5 rounded-2xl border border-[#D6A85C]/12 bg-[#080808]/55 p-4">
          <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#F5C76B]">
            <Clock className="h-3.5 w-3.5" />
            {formatDuration(selectedService.durationMin)}
          </p>
          {selectedService.shortDescription && <p className="mt-2 line-clamp-3 text-xs leading-6 text-[#A3A3A3]">{selectedService.shortDescription}</p>}
        </div>
      )}

      <p className="mt-5 flex gap-2 text-xs leading-6 text-[#a9969f]">
        <Bot className="mt-1 h-3.5 w-3.5 shrink-0 text-[#F5C76B]" />
        Studio sẽ liên hệ xác nhận trước khi lịch chính thức được giữ.
      </p>
    </div>
  );
}
