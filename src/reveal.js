const observer = globalThis.IntersectionObserver && new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue
    target.classList.add('is-visible')
    observer.unobserve(target)
  }
})

export const reveal = {
  beforeMount(el, { value = 0 }) {
    el.classList.add('reveal')
    el.style.setProperty('--delai', `${value}ms`)
  },
  mounted(el) {
    observer.observe(el)
  },
  unmounted(el) {
    observer.unobserve(el)
  },
  getSSRProps({ value = 0 }) {
    return { class: 'reveal', style: { '--delai': `${value}ms` } }
  },
}
