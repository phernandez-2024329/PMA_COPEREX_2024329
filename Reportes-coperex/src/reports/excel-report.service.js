"use strict";

import ExcelJS from "exceljs";

const columns = [
  { header: "Empresa", key: "businessName", width: 28 },
  { header: "Nombre comercial", key: "commercialName", width: 24 },
  { header: "NIT / ID Tributario", key: "taxId", width: 22 },
  { header: "Categoria", key: "category", width: 18 },
  { header: "Nivel de impacto", key: "impactLevel", width: 18 },
  { header: "Anios de trayectoria", key: "yearsInMarket", width: 18 },
  { header: "Sector", key: "sector", width: 22 },
  { header: "Correo", key: "email", width: 28 },
  { header: "Telefono", key: "phone", width: 18 },
  { header: "Contacto", key: "contactName", width: 22 },
  { header: "Cargo", key: "contactPosition", width: 22 },
  { header: "Direccion", key: "address", width: 28 },
  { header: "Municipio", key: "municipality", width: 20 },
  { header: "Departamento", key: "department", width: 20 },
  { header: "Estado", key: "status", width: 14 },
  { header: "Observaciones", key: "notes", width: 32 },
  { header: "Registrado por", key: "registeredBy", width: 24 },
  { header: "Fecha de registro", key: "createdAt", width: 24 },
];

export const buildCompaniesWorkbook = async (companies) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Empresas Interfer");

  workbook.creator = "GitHub Copilot";
  workbook.created = new Date();

  worksheet.columns = columns;
  worksheet.views = [{ state: "frozen", ySplit: 1 }];

  worksheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  worksheet.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FFDD6B20" },
  };

  companies.forEach((company) => {
    worksheet.addRow({
      businessName: company.businessName,
      commercialName: company.commercialName,
      taxId: company.taxId,
      category: company.category,
      impactLevel: company.impactLevel,
      yearsInMarket: company.yearsInMarket,
      sector: company.sector,
      email: company.email,
      phone: company.phone,
      contactName: company.contactName,
      contactPosition: company.contactPosition,
      address: company.address,
      municipality: company.municipality,
      department: company.department,
      status: company.status,
      notes: company.notes,
      registeredBy: company.createdBy?.name || company.createdBy?.email || company.createdBy?.id || "N/A",
      createdAt: company.createdAt ? new Date(company.createdAt).toLocaleString("es-GT") : "N/A",
    });
  });

  worksheet.eachRow((row, rowNumber) => {
    row.alignment = { vertical: "middle", horizontal: "left", wrapText: true };

    if (rowNumber > 1) {
      row.eachCell((cell) => {
        cell.border = {
          top: { style: "thin", color: { argb: "FFD1D5DB" } },
          left: { style: "thin", color: { argb: "FFD1D5DB" } },
          bottom: { style: "thin", color: { argb: "FFD1D5DB" } },
          right: { style: "thin", color: { argb: "FFD1D5DB" } },
        };
      });
    }
  });

  return workbook;
};