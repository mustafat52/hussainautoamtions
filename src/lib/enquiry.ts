export type EnquiryInput = {
  name: string;
  business: string;
  contact: string;
  about: string;
  problem: string;
  details: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const LIMITS = { name: 100, business: 150, contact: 150, about: 1500, problem: 2000, details: 3000 } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]{7,20}$/;

export function validateEnquiry(input: Partial<Record<keyof EnquiryInput, unknown>>): {
  values: EnquiryInput;
  errors: EnquiryErrors;
} {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const values: EnquiryInput = {
    name: str(input.name),
    business: str(input.business),
    contact: str(input.contact),
    about: str(input.about),
    problem: str(input.problem),
    details: str(input.details),
  };
  const errors: EnquiryErrors = {};

  if (!values.name) errors.name = "Please tell us your name.";
  else if (values.name.length > LIMITS.name) errors.name = "That name is a little long.";

  if (!values.business) errors.business = "Please enter your business name.";
  else if (values.business.length > LIMITS.business) errors.business = "That is a little long.";

  if (!values.contact) errors.contact = "Please share an email address or phone number.";
  else if (!EMAIL.test(values.contact) && !PHONE.test(values.contact))
    errors.contact = "Enter a valid email address or phone number.";

  if (values.about.length < 10) errors.about = "A sentence or two about your business helps us a lot.";
  else if (values.about.length > LIMITS.about) errors.about = `Please keep this under ${LIMITS.about} characters.`;

  if (values.problem.length < 10) errors.problem = "Briefly describe the problem you want to solve.";
  else if (values.problem.length > LIMITS.problem) errors.problem = `Please keep this under ${LIMITS.problem} characters.`;

  if (values.details.length > LIMITS.details) errors.details = `Please keep this under ${LIMITS.details} characters.`;

  return { values, errors };
}
