import { ref, reactive } from 'vue'
import type { ContactForm } from '@/types'

export function useContact() {
  const form = reactive<ContactForm>({ name: '', email: '', subject: '', message: '' })
  const status = ref<'idle'|'sending'|'success'|'error'>('idle')
  const error = ref('')

  async function submit() {
    if (!form.name || !form.email || !form.message) {
      error.value = 'Mohon isi semua field yang wajib.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      error.value = 'Format email tidak valid.'
      return
    }
    error.value = ''
    status.value = 'sending'
    // Simulate API call
    await new Promise(r => setTimeout(r, 2000))
    status.value = 'success'
    Object.assign(form, { name: '', email: '', subject: '', message: '' })
    setTimeout(() => { status.value = 'idle' }, 4000)
  }

  return { form, status, error, submit }
}
