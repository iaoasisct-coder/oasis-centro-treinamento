// Simulação básica da função twMerge para evitar a instalação do pacote completo
// O pacote real 'tailwind-merge' é complexo, então para fins de empacotamento,
// vamos usar uma função placeholder, assumindo que o usuário instalará o 'tailwind-merge'
// ou que o código-fonte original não dependia fortemente dele para o layout atual.

export function twMerge(className) {
  return className.join(' ');
}
