import mongoose, { Schema } from "mongoose";

export interface CounterDocument {
  key: string;
  seq: number;
}

const counterSchema = new Schema<CounterDocument>(
  {
    key: { type: String, required: true, unique: true },
    seq: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

export const CounterModel =
  (mongoose.models.Counter as mongoose.Model<CounterDocument> | undefined) ??
  mongoose.model<CounterDocument>("Counter", counterSchema);
