import { getValidated } from "../../shared/middleware/validate.js";
import { catchAsync } from "../../utils/catchAsync.js";
import { STATUS_NOT_FOUND_MESSAGE } from "./admissions.constants.js";
import {
  lookupApplicationStatus,
  submitApplication,
} from "./admissions.service.js";
import type {
  ApplicationBodyInput,
  StatusLookupInput,
} from "./admissions.types.js";

export const applyForAdmission = catchAsync(async (req, res) => {
  const { body } = getValidated<ApplicationBodyInput>(req);
  const files = req.verifiedFiles ?? [];

  const data = await submitApplication(body, files);

  res.status(201).json({
    success: true,
    message: "Application submitted.",
    data,
  });
});

export const getApplicationStatus = catchAsync(async (req, res) => {
  const { body } = getValidated<StatusLookupInput>(req);
  const data = await lookupApplicationStatus(body);

  if (!data.found) {
    res.status(200).json({
      success: true,
      message: STATUS_NOT_FOUND_MESSAGE,
      data: { found: false },
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: "Application found.",
    data,
  });
});
