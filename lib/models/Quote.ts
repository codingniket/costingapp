import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IQuote extends Document {
  clientId: string;
  breakdown: any;
  total: number;
  profit: number;
  createdAt: Date;
}

const QuoteSchema = new Schema<IQuote>({
  clientId: { type: String, required: true },
  breakdown: { type: Schema.Types.Mixed, required: true },
  total: { type: Number, required: true },
  profit: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default models.Quote || model<IQuote>("Quote", QuoteSchema);
