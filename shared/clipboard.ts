export async function copyTextReliable(text: string): Promise<boolean> {
  if (!text) return false

  try {
    const clip = globalThis.navigator?.clipboard
    if (clip && typeof clip.writeText === "function") {
      await clip.writeText(text)
      return true
    }
  } catch {
    // Fallback below
  }

  try {
    const doc = globalThis.document
    if (!doc?.body) return false
    const textarea = doc.createElement("textarea")
    textarea.value = text
    textarea.setAttribute("readonly", "")
    textarea.style.position = "fixed"
    textarea.style.opacity = "0"
    textarea.style.insetInlineStart = "-9999px"
    doc.body.appendChild(textarea)
    textarea.select()
    const ok = doc.execCommand("copy")
    doc.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export function copyTextImmediate(text: string): boolean {
  if (!text) return false
  let ok = false
  try {
    const doc = globalThis.document
    if (doc?.body) {
      const textarea = doc.createElement("textarea")
      textarea.value = text
      textarea.setAttribute("readonly", "")
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      textarea.style.insetInlineStart = "-9999px"
      doc.body.appendChild(textarea)
      textarea.select()
      ok = doc.execCommand("copy")
      doc.body.removeChild(textarea)
    }
  } catch {
    // Fallback below
  }
  try {
    const clip = globalThis.navigator?.clipboard
    if (clip && typeof clip.writeText === "function") {
      void clip.writeText(text).catch(() => {})
      ok = true
    }
  } catch {
    // Ignore clipboard rejection when execCommand succeeded
  }
  return ok
}
