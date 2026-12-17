export interface AgreementInstallmentInput {
  amount: number
  due_date?: string | null
}

export interface AgreementDiscountInput {
  amount: number
  reason: string
}

export interface AgreementRenderData {
  serviceName?: string | null
  totalFee?: number | null
  baseFee?: number | null
  discounts?: AgreementDiscountInput[] | null
  installments?: AgreementInstallmentInput[] | null
  clientName?: string | null
  clientBirthDate?: string | null
  clientNationality?: string | null
  clientAddress?: string | null
  clientEmail?: string | null
  purposeOfResidence?: string | null
  city?: string | null
  caseNumber?: string | null
  authority?: string | null
  selectedPackage?: string | null
  dataProtectionContact?: string | null
  signedAt?: string | null
}

const DATA_PROTECTION_CONTACT = 'connect@foreigners.pl'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function blank(value: string | null | undefined, underscores = 28) {
  const v = (value || '').trim()
  if (v) return `<span class="filled">${escapeHtml(v)}</span>`
  return `<span class="blank">${'_'.repeat(underscores)}</span>`
}

function money(value: number | null | undefined, locale: 'pl' | 'en') {
  const n = Number(value || 0)
  return new Intl.NumberFormat(locale === 'pl' ? 'pl-PL' : 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n)
}

function dateLike(value?: string | null) {
  if (!value) return ''
  const d = new Date(value.length === 10 ? `${value}T12:00:00` : value)
  if (Number.isNaN(d.getTime())) return value
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  return `${dd}.${mm}.${d.getFullYear()}`
}

function dateTimeLike(value?: string | null) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleString('pl-PL', { timeZone: 'Europe/Warsaw' })
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']
const LETTERS = 'abcdefghijklmnopqrstuvwxyz'

function installmentRows(installments: AgreementInstallmentInput[] | null | undefined, locale: 'pl' | 'en') {
  const rows = (installments || [])
    .filter(i => Number(i.amount) > 0)
    .map((inst, idx) => {
      const letter = LETTERS[idx] || String(idx + 1)
      const numeral = ROMAN[idx] || String(idx + 1)
      const amount = money(inst.amount, locale)
      const due = dateLike(inst.due_date)
      const text = locale === 'pl'
        ? `${letter}) ${numeral} rata: ${amount} PLN – płatna ${due || 'zgodnie z fakturą'}${due ? ' r.' : ''};`
        : `${letter}) ${numeral} installment: PLN ${amount} – due on ${due || 'the invoice due date'};`
      return `<div class="installment-line">${text}</div>`
    })
  if (rows.length) return rows.join('')
  return locale === 'pl'
    ? '<div class="installment-line">płatne jednorazowo zgodnie z fakturą.</div>'
    : '<div class="installment-line">payable in one payment according to the invoice.</div>'
}

function feeBreakdown(
  baseFee: number,
  discounts: AgreementDiscountInput[],
  finalFee: number,
  locale: 'pl' | 'en'
) {
  const rows: string[] = []
  rows.push(`<div class="fee-line"><span>${locale === 'pl' ? 'Wynagrodzenie podstawowe brutto' : 'Base gross fee'}:</span> <strong>${money(baseFee, locale)} PLN</strong></div>`)

  if (discounts.length) {
    for (const discount of discounts) {
      const label = locale === 'pl' ? 'Rabat' : 'Discount'
      rows.push(`<div class="fee-line discount-line"><span>${label} — ${escapeHtml(discount.reason)}:</span> <strong>−${money(discount.amount, locale)} PLN</strong></div>`)
    }
  } else {
    rows.push(`<div class="fee-line discount-line"><span>${locale === 'pl' ? 'Rabaty' : 'Discounts'}:</span> <strong>${locale === 'pl' ? 'brak' : 'none'}</strong></div>`)
  }

  rows.push(`<div class="fee-line fee-final"><span>${locale === 'pl' ? 'Wynagrodzenie końcowe brutto' : 'Final gross fee'}:</span> <strong>${money(finalFee, locale)} PLN</strong></div>`)
  return `<div class="fee-breakdown">${rows.join('')}</div>`
}

/** Staff-authored HTML is trusted, but strip active content before rendering it publicly. */
export function sanitizeAgreementTemplate(html: string) {
  return html
    .replace(/<\s*script[\s\S]*?<\s*\/\s*script\s*>/gi, '')
    .replace(/<\s*(iframe|object|embed|form)[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["']?)\s*javascript:[^"'>\s]*\2/gi, '$1="#"')
}

/** Substitutes contract variables. Client-supplied values are always escaped. */
export function renderAgreementHtml(templateHtml: string, data: AgreementRenderData) {
  const discounts = (data.discounts || [])
    .map(d => ({ amount: Math.round(Number(d.amount) * 100) / 100, reason: (d.reason || '').trim() }))
    .filter(d => Number.isFinite(d.amount) && d.amount > 0 && d.reason)
  const discountTotal = discounts.reduce((sum, d) => sum + d.amount, 0)
  const storedFinalFee = data.totalFee == null ? null : Math.round(Number(data.totalFee) * 100) / 100
  const finalFee = storedFinalFee != null
    ? storedFinalFee
    : Math.max(0, Math.round((Number(data.baseFee || 0) - discountTotal) * 100) / 100)
  const baseFee = data.baseFee == null
    ? Math.round((finalFee + discountTotal) * 100) / 100
    : Math.round(Number(data.baseFee) * 100) / 100
  const balanceDue = finalFee

  const values: Record<string, string> = {
    service_name: blank(data.serviceName, 24),
    service_name_text: escapeHtml(data.serviceName || 'Selected service'),
    total_fee_pl: money(finalFee, 'pl'),
    total_fee_en: money(finalFee, 'en'),
    base_fee_pl: money(baseFee, 'pl'),
    base_fee_en: money(baseFee, 'en'),
    final_fee_pl: money(finalFee, 'pl'),
    final_fee_en: money(finalFee, 'en'),
    fee_breakdown_pl: feeBreakdown(baseFee, discounts, finalFee, 'pl'),
    fee_breakdown_en: feeBreakdown(baseFee, discounts, finalFee, 'en'),
    balance_due_pl: money(balanceDue, 'pl'),
    balance_due_en: money(balanceDue, 'en'),
    installments_pl: installmentRows(data.installments, 'pl'),
    installments_en: installmentRows(data.installments, 'en'),
    client_name: blank(data.clientName),
    client_birth_date: blank(data.clientBirthDate ? dateLike(data.clientBirthDate) : null, 12),
    client_nationality: blank(data.clientNationality, 12),
    client_address: blank(data.clientAddress, 36),
    client_email: blank(data.clientEmail, 24),
    purpose_of_residence: blank(data.purposeOfResidence, 28),
    city: blank(data.city, 24),
    case_number: blank(data.caseNumber, 24),
    authority: blank(data.authority, 24),
    selected_package: blank(data.selectedPackage, 24),
    data_protection_contact: escapeHtml(data.dataProtectionContact || DATA_PROTECTION_CONTACT),
    acceptance_datetime: blank(data.signedAt ? dateTimeLike(data.signedAt) : null, 24),
  }

  let out = sanitizeAgreementTemplate(templateHtml)
  for (const [key, value] of Object.entries(values)) {
    out = out.replace(new RegExp(`{{\\s*${key}\\s*}}`, 'g'), value)
  }
  // Any unknown placeholder becomes a visible blank rather than raw template syntax.
  out = out.replace(/{{\s*[a-z0-9_]+\s*}}/gi, '<span class="blank">____________________________</span>')
  return out
}
