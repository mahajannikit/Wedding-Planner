import { resolveMessage } from "./messageResolver";

export function OK(res, result, message = "", code = true) {
  res.status(200).json({
    code,
    message: message || "",
    result: result || null,
  });
}

export function ERROR(res, result, message = "Error", code = false) {
  res.status(200).json({
    code,
    message: message || "",
    result,
  });
}

export function UNAUTHORIZED(res, result, message = "", code = false) {
  res.status(401).json({
    code,
    message: message || resolveMessage("errors.unauthorized"),
    result,
  });
}

export function BAD(res, result, message = "Error", code = false) {
  res.status(400).json({
    code,
    result,
    message: message || "",
  });
}

export function UNKNOWN(res, result, message = "", code = false) {
  res.status(500).json({
    code,
    result,
    message: message || resolveMessage("errors.serverError"),
  });
}
