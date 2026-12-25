export interface AuthFormInput {
  email: string
  password: string
  displayName?: string
}

export interface AddressFormInput {
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  streetLine: string
}

export interface PaymentFormInput {
  cardHolder: string
  cardNumber: string
  expiry: string
  cvv: string
}

export function useFormValidation() {
  function validateAuth(input: AuthFormInput, isRegister = false): Record<string, string> {
    const errors: Record<string, string> = {}
    if (!input.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      errors.email = 'Geçerli bir e-posta adresi girin.'
    }
    if (input.password.length < 6) {
      errors.password = 'Şifre en az 6 karakter olmalıdır.'
    }
    if (isRegister && (!input.displayName || input.displayName.trim().length < 2)) {
      errors.displayName = 'Ad soyad en az 2 karakter olmalıdır.'
    }
    return errors
  }

  function validateAddress(input: AddressFormInput): Record<string, string> {
    const errors: Record<string, string> = {}
    if (!input.title.trim()) errors.title = 'Adres başlığı zorunludur.'
    if (!input.fullName.trim()) errors.fullName = 'Ad soyad zorunludur.'
    if (!/^[0-9+\s()-]{10,15}$/.test(input.phone.trim())) {
      errors.phone = 'Geçerli bir telefon numarası girin.'
    }
    if (!input.city.trim()) errors.city = 'İl seçin.'
    if (!input.district.trim()) errors.district = 'İlçe girin.'
    if (input.streetLine.trim().length < 5) errors.streetLine = 'Açık adres en az 5 karakter olmalıdır.'
    return errors
  }

  function validatePayment(input: PaymentFormInput): Record<string, string> {
    const errors: Record<string, string> = {}
    const digits = input.cardNumber.replace(/\s+/g, '')
    if (input.cardHolder.trim().length < 3) errors.cardHolder = 'Kart üzerindeki ad zorunludur.'
    if (!/^\d{16}$/.test(digits)) errors.cardNumber = 'Kart numarası 16 haneli olmalıdır.'
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(input.expiry.trim())) {
      errors.expiry = 'SKT AA/YY formatında olmalıdır.'
    }
    if (!/^\d{3,4}$/.test(input.cvv.trim())) errors.cvv = 'CVV 3 veya 4 haneli olmalıdır.'
    return errors
  }

  return {
    validateAuth,
    validateAddress,
    validatePayment
  }
}
