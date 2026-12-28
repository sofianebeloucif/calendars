import { formValuesKey, type EventFormValues } from "../formChanges";

const values: EventFormValues = {
  title: "Team meeting",
  description: "",
  location: "",
  startDateTime: "2026-12-10T10:00",
  endDateTime: "2026-12-10T11:00",
  isAllDay: false,
  calendarUrl: "/calendars/own/",
  attendees: [{ email: "Alice@example.com" }, { email: "bob@example.com" }],
  recurrence: undefined,
  alarms: [],
  videoConferenceUrl: "",
  attachments: [],
  status: "CONFIRMED",
  visibility: "PUBLIC",
  availability: "OPAQUE",
  hideAttendees: false,
};

describe("formValuesKey", () => {
  it("gives the same key for the same values", () => {
    expect(formValuesKey({ ...values })).toBe(formValuesKey(values));
  });

  it("ignores the order and the case of the attendees", () => {
    const reordered = {
      ...values,
      attendees: [{ email: "bob@example.com" }, { email: "alice@example.com" }],
    };
    expect(formValuesKey(reordered)).toBe(formValuesKey(values));
  });

  it("changes with a value or an attendee", () => {
    expect(formValuesKey({ ...values, title: "Other" })).not.toBe(formValuesKey(values));
    expect(formValuesKey({ ...values, attendees: [{ email: "alice@example.com" }] })).not.toBe(
      formValuesKey(values),
    );
  });
});
