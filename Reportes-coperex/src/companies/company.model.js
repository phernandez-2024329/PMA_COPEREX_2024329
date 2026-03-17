"use strict";

import mongoose, { Schema } from "mongoose";

const companySchema = new Schema(
  {
    businessName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    commercialName: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "",
    },
    taxId: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      unique: true,
      maxlength: 30,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    impactLevel: {
      type: String,
      required: true,
      enum: ["bajo", "medio", "alto"],
      lowercase: true,
      trim: true,
    },
    yearsInMarket: {
      type: Number,
      required: true,
      min: 0,
      max: 200,
    },
    sector: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30,
    },
    contactName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    contactPosition: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "",
    },
    address: {
      type: String,
      required: true,
      trim: true,
      maxlength: 180,
    },
    municipality: {
      type: String,
      trim: true,
      maxlength: 80,
      default: "",
    },
    department: {
      type: String,
      trim: true,
      maxlength: 80,
      default: "",
    },
    boothInterest: {
      type: Boolean,
      default: true,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 400,
      default: "",
    },
    status: {
      type: String,
      enum: ["activo", "inactivo"],
      default: "activo",
      lowercase: true,
      trim: true,
    },
    createdBy: {
      id: {
        type: String,
        default: "",
      },
      name: {
        type: String,
        default: "",
      },
      email: {
        type: String,
        default: "",
      },
    },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

companySchema.index({ businessName: "text", commercialName: "text", category: "text", sector: "text" });

export default mongoose.model("Company", companySchema);