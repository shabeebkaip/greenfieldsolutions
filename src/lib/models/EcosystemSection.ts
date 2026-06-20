import mongoose from "mongoose";

export interface IEcosystemCard {
  number: string;
  name: string;
  description: string;
  partners: string[];
  order: number;
}

export interface IEcosystemSection {
  eyebrow: string;
  heading: string;
  subheading: string;
  cards: IEcosystemCard[];
  updatedAt?: Date;
}

const EcosystemSectionSchema = new mongoose.Schema<IEcosystemSection>(
  {
    eyebrow: { type: String, default: "Technology Partners" },
    heading: { type: String, required: true },
    subheading: { type: String },
    cards: [
      {
        number: { type: String, required: true },
        name: { type: String, required: true },
        description: { type: String },
        partners: [{ type: String }],
        order: { type: Number, default: 0 },
      },
    ],
  },
  {
    timestamps: true,
    collection: "gfs_ecosystem_section",
  }
);

export const EcosystemSection =
  mongoose.models.EcosystemSection ||
  mongoose.model<IEcosystemSection>("EcosystemSection", EcosystemSectionSchema);
