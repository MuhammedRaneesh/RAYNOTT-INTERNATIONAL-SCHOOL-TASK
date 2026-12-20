import { normalizeEmail } from "../../shared/validation/common.js";
import { EnquiryModel } from "./enquiries.schema.js";
import type {
  CreateEnquiryInput,
  CreateEnquiryResponseData,
} from "./enquiries.types.js";

export async function createEnquiry(
  input: CreateEnquiryInput
): Promise<CreateEnquiryResponseData> {
  const enquiry = await EnquiryModel.create({
    parentName: input.parentName,
    email: input.email ? normalizeEmail(input.email) : undefined,
    mobile: input.mobile,
    studentName: input.studentName,
    interestedClass: input.interestedClass,
    contactMethod: input.contactMethod,
    message: input.message,
    source: input.source,
    status: "new",
  });

  // TODO: Trigger admissions enquiry notification when email service is added.
  return {
    receivedAt: enquiry.createdAt.toISOString(),
  };
}
