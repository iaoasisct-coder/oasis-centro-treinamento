export function clsx(...inputs) {
  let str = ''
  let i = 0
  let tmp
  let k
  for (; i < inputs.length; i++) {
    if (tmp = inputs[i]) {
      if (typeof tmp === 'string') {
        str += (str && ' ') + tmp
      } else if (typeof tmp === 'object') {
        for (k in tmp) {
          if (tmp[k]) {
            str += (str && ' ') + k
          }
        }
      }
    }
  }
  return str
}
