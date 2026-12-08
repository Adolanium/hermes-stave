// Stave's own strings that name a place in the app. The two shells name that place differently:
// classic has a Models tab in Settings; the redesigned shell keeps helper models with each agent.
// MESSAGES is what classic reads; REDESIGN holds only the strings the redesigned shell words differently.
export const MESSAGES = {
  en: {
    modelNoteWhere: 'in Settings ▸ Models. A fast model keeps edits quick.',
    noModel: 'Hermes has no model configured for this. Pick one in Settings, then try again.'
  }
}

export const REDESIGN = {
  en: {
    modelNoteWhere: 'in your agent’s AI model settings, under Advanced ▸ Auxiliary models. A fast model keeps edits quick.',
    noModel: 'Hermes has no AI model set up for this. Add one in Settings ▸ Providers & Keys, then try again.'
  }
}

// Outside React (and on a Hermes without plugin strings) fall back to the classic English.
let translate = key => MESSAGES.en[key] ?? key
export const tr = key => translate(key)

export function registerStrings(ctx) {
  if (!ctx.i18n?.register) return
  ctx.i18n.register(MESSAGES, { redesign: REDESIGN })
  if (typeof ctx.i18n.t === 'function') translate = key => ctx.i18n.t(key)
}
