export type AvailabilityStatus = "available" | "held" | "booked";

export interface CalendarAdapter {
  getStatus(date: string): Promise<AvailabilityStatus>;
}

export interface InquiryAdapter<T> {
  submit(inquiry: T): Promise<{ reference: string; receivedAt: string }>;
}

const heldDates = new Set(["2026-08-08", "2026-08-16", "2026-09-05"]);

export const localCalendarAdapter: CalendarAdapter = {
  async getStatus(date) {
    await new Promise((resolve) => setTimeout(resolve, 120));
    return heldDates.has(date) ? "held" : "available";
  },
};

export const emailInquiryAdapter: InquiryAdapter<Record<string, unknown>> = {
  async submit(inquiry) {
    const response = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(inquiry),
    });

    if (!response.ok) {
      const result = await response.json().catch(() => null);
      throw new Error(result?.error ?? "Unable to send enquiry.");
    }

    return response.json();
  },
};
