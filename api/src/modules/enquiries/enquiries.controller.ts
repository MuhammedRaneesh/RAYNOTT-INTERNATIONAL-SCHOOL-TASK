import { getValidated } from "../../shared/middleware/validate.js";
import { catchAsync } from "../../utils/catchAsync.js";
import { createEnquiry } from "./enquiries.service.js";
import type { CreateEnquiryInput } from "./enquiries.types.js";

export const submitEnquiry = catchAsync(async (req, res) => {
  const { body } = getValidated<CreateEnquiryInput>(req);
  const data = await createEnquiry(body);

  res.status(201).json({
    success: true,
    message: "Enquiry received.",
    data,
  });
});
