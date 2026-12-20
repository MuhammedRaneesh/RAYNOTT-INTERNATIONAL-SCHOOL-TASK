import { getValidated } from "../../shared/middleware/validate.js";
import { catchAsync } from "../../utils/catchAsync.js";
import { createCampusVisit } from "./campus-visits.service.js";
import type { CreateCampusVisitInput } from "./campus-visits.types.js";

export const submitCampusVisit = catchAsync(async (req, res) => {
  const { body } = getValidated<CreateCampusVisitInput>(req);
  const data = await createCampusVisit(body);

  res.status(201).json({
    success: true,
    message: "Campus visit request received.",
    data,
  });
});
