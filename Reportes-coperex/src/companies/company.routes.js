"use strict";

import { Router } from "express";

import { validateJWT } from "../../middlewares/validate-jwt.js";
import { validateFields } from "../../middlewares/validate-fields.js";
import {
  companyIdValidator,
  companyQueryValidator,
  createCompanyValidator,
  updateCompanyValidator,
} from "./company.validators.js";
import {
  createCompany,
  exportCompaniesToExcel,
  getCompanyById,
  listCompanies,
  updateCompany,
} from "./company.controller.js";

const router = Router();

router.use(validateJWT);

router.get("/export/excel", companyQueryValidator, validateFields, exportCompaniesToExcel);
router.get("/", companyQueryValidator, validateFields, listCompanies);
router.get("/:id", companyIdValidator, validateFields, getCompanyById);
router.post("/", createCompanyValidator, validateFields, createCompany);
router.patch("/:id", updateCompanyValidator, validateFields, updateCompany);

export default router;