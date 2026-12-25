export function useDebounce<T>(value: Ref<T>, delayMs = 300): Ref<T> {
  const debounced = ref(value.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | null = null

  watch(
    value,
    (next) => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        debounced.value = next
      }, delayMs)
    },
    { immediate: true }
  )

  onBeforeUnmount(() => {
    if (timer) clearTimeout(timer)
  })

  return debounced
}
