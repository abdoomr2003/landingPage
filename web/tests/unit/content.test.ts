import { describe, it, expect } from "vitest";
import { doctors, getInitials } from "../../src/content/doctors";
import { faqEntries } from "../../src/content/faq";
import { navLinks } from "../../src/content/nav-links";
import en from "../../src/i18n/messages/en.json";
import ar from "../../src/i18n/messages/ar.json";

// Helper to get nested value from object
const getNestedValue = (obj: any, path: string) => {
  return path.split('.').reduce((prev, curr) => prev?.[curr], obj);
};

describe("Content Consistency and Internationalization", () => {
  const locales = [
    { name: "en", catalog: en },
    { name: "ar", catalog: ar },
  ];

  it("should have initials derivation working correctly", () => {
    expect(getInitials("Dr. Sara Khan")).toBe("SK");
    expect(getInitials("Omar Haddad")).toBe("OH");
    expect(getInitials("د. سارة خان")).toBe("سخ");
    expect(getInitials("عمر حداد")).toBe("عح");
  });

  describe("i18n key coverage", () => {
    for (const { name, catalog } of locales) {
      it(`should cover all nav links in ${name}`, () => {
        for (const link of navLinks) {
          const value = getNestedValue(catalog, `sections.nav.links.${link.id}`);
          expect(value, `Missing nav link key: sections.nav.links.${link.id}`).toBeDefined();
          expect(typeof value).toBe("string");
          expect(value.length).toBeGreaterThan(0);
        }
      });

      it(`should cover all doctors in ${name}`, () => {
        for (const doctor of doctors) {
          const nameValue = getNestedValue(catalog, `sections.doctors.items.${doctor.id}.name`);
          const specialtyValue = getNestedValue(catalog, `sections.doctors.items.${doctor.id}.specialty`);
          
          expect(nameValue, `Missing doctor name: sections.doctors.items.${doctor.id}.name`).toBeDefined();
          expect(specialtyValue, `Missing doctor specialty: sections.doctors.items.${doctor.id}.specialty`).toBeDefined();
        }
      });

      it(`should cover all FAQ entries in ${name}`, () => {
        for (const entry of faqEntries) {
          const question = getNestedValue(catalog, `sections.faq.items.${entry.id}.question`);
          const answer = getNestedValue(catalog, `sections.faq.items.${entry.id}.answer`);
          
          expect(question, `Missing FAQ question: sections.faq.items.${entry.id}.question`).toBeDefined();
          expect(answer, `Missing FAQ answer: sections.faq.items.${entry.id}.answer`).toBeDefined();
        }
      });
    }
  });
});
