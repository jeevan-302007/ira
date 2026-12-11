export function maskPhone(phone: string): string {
  const digits = phone.replace(/\s+/g, "");
  if (digits.length <= 4) return "****";
  if (digits.startsWith("+91") && digits.length === 13) {
    return `+91******${digits.slice(-4)}`;
  }
  return `${digits.slice(0, 2)}${"*".repeat(Math.max(4, digits.length - 6))}${digits.slice(-4)}`;
}

export function maskEmail(email: string): string {
  const [local, domain] = email.trim().split("@");
  if (!local || !domain) return "***";
  const prefix = local.slice(0, 1);
  return `${prefix}***@${domain}`;
}

export function maskIdentifier(
  channel: "EMAIL" | "SMS" | "email" | "sms",
  identifier: string
): string {
  return channel === "EMAIL" || channel === "email"
    ? maskEmail(identifier)
    : maskPhone(identifier);
}
