"use strict";

import jwt from "jsonwebtoken";

const normalizeValue = (value) => String(value || "").trim().toLowerCase();

const getAdminRoleNames = () => {
  const configuredRoles = process.env.ADMIN_ROLE_NAME || "admin,administrador";

  return configuredRoles
    .split(",")
    .map((role) => normalizeValue(role))
    .filter(Boolean);
};

const extractRoles = (payload) => {
  const possibleRoleSources = [
    payload?.role,
    payload?.rol,
    payload?.roles,
    payload?.authorities,
    payload?.user?.role,
    payload?.user?.rol,
    payload?.user?.roles,
    payload?.user?.authorities,
  ];

  return possibleRoleSources
    .flatMap((source) => {
      if (Array.isArray(source)) {
        return source;
      }

      if (typeof source === "string") {
        return source.split(",");
      }

      return [];
    })
    .map((role) => normalizeValue(role))
    .filter(Boolean);
};

const hasAdminAccess = (payload) => {
  if (payload?.isAdmin === true || payload?.user?.isAdmin === true) {
    return true;
  }

  const adminRoleNames = getAdminRoleNames();
  const roles = extractRoles(payload);

  return roles.some((role) =>
    adminRoleNames.some(
      (adminRole) =>
        role === adminRole ||
        role.includes(adminRole) ||
        role.endsWith(`_${adminRole}`) ||
        role.endsWith(`:${adminRole}`),
    ),
  );
};

const verifyToken = (token) => {
  const jwtOptions = {};

  if (process.env.JWT_ISSUER) {
    jwtOptions.issuer = process.env.JWT_ISSUER;
  }

  if (process.env.JWT_AUDIENCE) {
    jwtOptions.audience = process.env.JWT_AUDIENCE;
  }

  try {
    return jwt.verify(token, process.env.JWT_SECRET, jwtOptions);
  } catch (error) {
    const hasAudienceValidation = Object.prototype.hasOwnProperty.call(
      jwtOptions,
      "audience",
    );
    const isAudienceError =
      typeof error?.message === "string" &&
      error.message.toLowerCase().includes("jwt audience invalid");

    if (!hasAudienceValidation || !isAudienceError) {
      throw error;
    }

    const fallbackOptions = { ...jwtOptions };
    delete fallbackOptions.audience;

    return jwt.verify(token, process.env.JWT_SECRET, fallbackOptions);
  }
};

export const validateJWT = (req, res, next) => {
  const authorization = req.headers.authorization || "";

  if (!authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authorization token is required",
    });
  }

  const token = authorization.slice(7).trim();

  try {
    const payload = verifyToken(token);

    if (!hasAdminAccess(payload)) {
      return res.status(403).json({
        success: false,
        message: "Admin role is required",
      });
    }

    req.auth = payload;
    req.token = token;
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
      error: error.message,
    });
  }
};