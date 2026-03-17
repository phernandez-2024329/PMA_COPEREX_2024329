"use strict";

import Company from "./company.model.js";
import { buildCompaniesWorkbook } from "../reports/excel-report.service.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const buildCreatedBy = (auth = {}) => ({
  id: auth.uid || auth.id || auth.userId || auth.sub || "",
  name: auth.name || auth.fullName || auth.user?.name || auth.user?.fullName || "",
  email: auth.email || auth.user?.email || "",
});

const buildFilters = (query = {}) => {
  const filters = {};

  if (query.search) {
    const regex = new RegExp(escapeRegex(query.search.trim()), "i");
    filters.$or = [
      { businessName: regex },
      { commercialName: regex },
      { category: regex },
      { sector: regex },
      { taxId: regex },
    ];
  }

  if (query.category) {
    filters.category = new RegExp(`^${escapeRegex(query.category.trim())}$`, "i");
  }

  if (query.impactLevel) {
    filters.impactLevel = query.impactLevel.trim().toLowerCase();
  }

  if (query.status) {
    filters.status = query.status.trim().toLowerCase();
  }

  if (query.minYears || query.maxYears) {
    filters.yearsInMarket = {};

    if (query.minYears) {
      filters.yearsInMarket.$gte = Number(query.minYears);
    }

    if (query.maxYears) {
      filters.yearsInMarket.$lte = Number(query.maxYears);
    }
  }

  return filters;
};

const buildSort = (query = {}) => {
  if (query.alphabetical) {
    return { businessName: query.alphabetical.toLowerCase() === "za" ? -1 : 1 };
  }

  const sortBy = query.sortBy || "createdAt";
  const sortOrder = query.sortOrder === "asc" ? 1 : -1;

  return { [sortBy]: sortOrder };
};

const cleanPayload = (payload) => {
  const entries = Object.entries(payload).filter(([, value]) => value !== undefined);
  return Object.fromEntries(entries);
};

export const createCompany = async (req, res) => {
  try {
    const company = await Company.create({
      ...cleanPayload(req.body),
      createdBy: buildCreatedBy(req.auth),
    });

    return res.status(201).json({
      success: true,
      message: "Empresa registrada correctamente",
      company,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Ya existe una empresa registrada con ese NIT",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Error al registrar la empresa",
      error: error.message,
    });
  }
};

export const listCompanies = async (req, res) => {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const skip = (page - 1) * limit;
    const filters = buildFilters(req.query);
    const sort = buildSort(req.query);

    const [companies, total] = await Promise.all([
      Company.find(filters).sort(sort).skip(skip).limit(limit),
      Company.countDocuments(filters),
    ]);

    return res.status(200).json({
      success: true,
      message: "Empresas obtenidas correctamente",
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit) || 1,
      },
      filters,
      companies,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener las empresas",
      error: error.message,
    });
  }
};

export const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Empresa no encontrada",
      });
    }

    return res.status(200).json({
      success: true,
      company,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener la empresa",
      error: error.message,
    });
  }
};

export const updateCompany = async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(
      req.params.id,
      cleanPayload(req.body),
      {
        new: true,
        runValidators: true,
      },
    );

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Empresa no encontrada",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Empresa actualizada correctamente",
      company,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Ya existe una empresa registrada con ese NIT",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Error al actualizar la empresa",
      error: error.message,
    });
  }
};

export const exportCompaniesToExcel = async (req, res) => {
  try {
    const filters = buildFilters(req.query);
    const sort = buildSort(req.query);
    const companies = await Company.find(filters).sort(sort);
    const workbook = await buildCompaniesWorkbook(companies);
    const reportName = `${process.env.REPORT_FILE_NAME || "empresas-interfer"}.xlsx`;

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader("Content-Disposition", `attachment; filename=${reportName}`);

    await workbook.xlsx.write(res);
    return res.end();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al generar el reporte Excel",
      error: error.message,
    });
  }
};