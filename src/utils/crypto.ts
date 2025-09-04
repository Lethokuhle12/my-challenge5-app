const SECRET = "simple-secret-key"; // for assignment only

export function encrypt(text: string) {

    
  const x = btoa(`${text}::${SECRET}`);
  return x;
}

export function decrypt(enc: string) {
  try {
    const raw = atob(enc);
    if (!raw.includes("::")) return "";
    const [text, secret] = raw.split("::");
    if (secret !== SECRET) return "";
    return text;
  } catch {
    return "";
  }
}
