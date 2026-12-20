import { CounterModel } from "../models/counter.schema.js";

export async function getNextSequence(key: string): Promise<number> {
  const counter = await CounterModel.findOneAndUpdate(
    { key },
    { $inc: { seq: 1 } },
    { returnDocument: "after", upsert: true }
  );
  return counter.seq;
}

export async function generateAdmissionReference(
  academicYear: string
): Promise<string> {
  const yearPrefix = academicYear.slice(0, 4);
  const seq = await getNextSequence(`admission:${yearPrefix}`);
  const padded = String(seq).padStart(4, "0");
  return `RIS-${yearPrefix}-${padded}`;
}
