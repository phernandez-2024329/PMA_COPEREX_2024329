"use strict";

import { body, param, query } from "express-validator";

const impactValues = ["bajo", "medio", "alto"];
const statusValues = ["activo", "inactivo"];

export const createCompanyValidator = [
  body("businessName").trim().notEmpty().withMessage("El nombre de la empresa es obligatorio"),
  body("commercialName").optional().trim().isLength({ max: 120 }).withMessage("El nombre comercial no puede exceder 120 caracteres"),
  body("taxId").trim().notEmpty().withMessage("El NIT o identificador tributario es obligatorio").isLength({ max: 30 }).withMessage("El NIT no puede exceder 30 caracteres"),
  body("category").trim().notEmpty().withMessage("La categoria empresarial es obligatoria").isLength({ max: 80 }).withMessage("La categoria no puede exceder 80 caracteres"),
  body("impactLevel").trim().toLowerCase().isIn(impactValues).withMessage("El nivel de impacto debe ser bajo, medio o alto"),
  body("yearsInMarket").isInt({ min: 0, max: 200 }).withMessage("Los anios de trayectoria deben estar entre 0 y 200"),
  body("sector").trim().notEmpty().withMessage("El sector es obligatorio").isLength({ max: 100 }).withMessage("El sector no puede exceder 100 caracteres"),
  body("email").trim().isEmail().withMessage("Debes ingresar un correo valido"),
  body("phone").trim().notEmpty().withMessage("El telefono es obligatorio").isLength({ max: 30 }).withMessage("El telefono no puede exceder 30 caracteres"),
  body("contactName").trim().notEmpty().withMessage("El nombre del contacto es obligatorio").isLength({ max: 120 }).withMessage("El nombre del contacto no puede exceder 120 caracteres"),
  body("contactPosition").optional().trim().isLength({ max: 120 }).withMessage("El cargo del contacto no puede exceder 120 caracteres"),
  body("address").trim().notEmpty().withMessage("La direccion es obligatoria").isLength({ max: 180 }).withMessage("La direccion no puede exceder 180 caracteres"),
  body("municipality").optional().trim().isLength({ max: 80 }).withMessage("El municipio no puede exceder 80 caracteres"),
  body("department").optional().trim().isLength({ max: 80 }).withMessage("El departamento no puede exceder 80 caracteres"),
  body("boothInterest").optional().isBoolean().withMessage("El interes en stand debe ser booleano"),
  body("notes").optional().trim().isLength({ max: 400 }).withMessage("Las observaciones no pueden exceder 400 caracteres"),
  body("status").optional().trim().toLowerCase().isIn(statusValues).withMessage("El estado debe ser activo o inactivo"),
];

export const updateCompanyValidator = [
  param("id").isMongoId().withMessage("El id de la empresa no es valido"),
  body("businessName").optional().trim().notEmpty().withMessage("El nombre de la empresa no puede ir vacio"),
  body("commercialName").optional().trim().isLength({ max: 120 }).withMessage("El nombre comercial no puede exceder 120 caracteres"),
  body("taxId").optional().trim().notEmpty().withMessage("El NIT no puede ir vacio").isLength({ max: 30 }).withMessage("El NIT no puede exceder 30 caracteres"),
  body("category").optional().trim().notEmpty().withMessage("La categoria no puede ir vacia").isLength({ max: 80 }).withMessage("La categoria no puede exceder 80 caracteres"),
  body("impactLevel").optional().trim().toLowerCase().isIn(impactValues).withMessage("El nivel de impacto debe ser bajo, medio o alto"),
  body("yearsInMarket").optional().isInt({ min: 0, max: 200 }).withMessage("Los anios de trayectoria deben estar entre 0 y 200"),
  body("sector").optional().trim().notEmpty().withMessage("El sector no puede ir vacio").isLength({ max: 100 }).withMessage("El sector no puede exceder 100 caracteres"),
  body("email").optional().trim().isEmail().withMessage("Debes ingresar un correo valido"),
  body("phone").optional().trim().notEmpty().withMessage("El telefono no puede ir vacio").isLength({ max: 30 }).withMessage("El telefono no puede exceder 30 caracteres"),
  body("contactName").optional().trim().notEmpty().withMessage("El nombre del contacto no puede ir vacio").isLength({ max: 120 }).withMessage("El nombre del contacto no puede exceder 120 caracteres"),
  body("contactPosition").optional().trim().isLength({ max: 120 }).withMessage("El cargo del contacto no puede exceder 120 caracteres"),
  body("address").optional().trim().notEmpty().withMessage("La direccion no puede ir vacia").isLength({ max: 180 }).withMessage("La direccion no puede exceder 180 caracteres"),
  body("municipality").optional().trim().isLength({ max: 80 }).withMessage("El municipio no puede exceder 80 caracteres"),
  body("department").optional().trim().isLength({ max: 80 }).withMessage("El departamento no puede exceder 80 caracteres"),
  body("boothInterest").optional().isBoolean().withMessage("El interes en stand debe ser booleano"),
  body("notes").optional().trim().isLength({ max: 400 }).withMessage("Las observaciones no pueden exceder 400 caracteres"),
  body("status").optional().trim().toLowerCase().isIn(statusValues).withMessage("El estado debe ser activo o inactivo"),
];

export const companyIdValidator = [
  param("id").isMongoId().withMessage("El id de la empresa no es valido"),
];

export const companyQueryValidator = [
  query("page").optional().isInt({ min: 1 }).withMessage("La pagina debe ser un entero mayor a 0"),
  query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("El limite debe estar entre 1 y 100"),
  query("minYears").optional().isInt({ min: 0, max: 200 }).withMessage("El minimo de anios debe estar entre 0 y 200"),
  query("maxYears").optional().isInt({ min: 0, max: 200 }).withMessage("El maximo de anios debe estar entre 0 y 200"),
  query("impactLevel").optional().trim().toLowerCase().isIn(impactValues).withMessage("El nivel de impacto debe ser bajo, medio o alto"),
  query("status").optional().trim().toLowerCase().isIn(statusValues).withMessage("El estado debe ser activo o inactivo"),
  query("sortBy").optional().trim().isIn(["businessName", "category", "yearsInMarket", "createdAt"]).withMessage("sortBy no es valido"),
  query("sortOrder").optional().trim().toLowerCase().isIn(["asc", "desc"]).withMessage("sortOrder debe ser asc o desc"),
  query("alphabetical").optional().trim().toLowerCase().isIn(["az", "za"]).withMessage("alphabetical debe ser az o za"),
];