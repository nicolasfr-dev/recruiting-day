//Calculadora juros compostos
let juros = 25
let capital = 1500
let periodo = 2

function calcJuros(capital, juros) {
  let jurosDecimal = juros / 100
  let montante = capital * Math.pow(1 + jurosDecimal, periodo)
  return montante.toFixed(2);
}

console.log(`Montante: R$ ${calcJuros(capital, juros, periodo)}`)

//Validação, Organização de Carteiras e transações
function validarCarteiraEOrganizar(carteira) {
  // Validação do endereço (deve ter entre 26 e 35 caracteres, como BTC)
  if (!carteira.endereco || typeof carteira.endereco !== "string" || carteira.endereco.length < 26 || carteira.endereco.length > 35) {
    return { erro: "Endereço de carteira inválido" };
  }

  // Validação das transações
  if (!Array.isArray(carteira.transacoes)) {
    return { erro: "Lista de transações inválida" };
  }

  let transacoesValidas = carteira.transacoes.filter(tx => {
    return tx && typeof tx.valor === "number" && tx.valor > 0 && typeof tx.moeda === "string";
  });

  // Ordenando do maior para o menor valor
  transacoesValidas.sort((a, b) => b.valor - a.valor);

  return {
    endereco: carteira.endereco,
    transacoes: transacoesValidas
  };
}

// Modifique esses dados paa exemplos
let carteira = {
  endereco: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
  transacoes: [
    { id: 1, valor: 3.5, moeda: "BTC" },
    { id: 2, valor: 2.0, moeda: "ETH" },
    { id: 3, valor: 1.2, moeda: "BTC" },
  ]
};

console.log(validarCarteiraEOrganizar(carteira));

//Verificação força de senha
function verificarForcaSenha(senha) {
  if (typeof senha !== "string" || senha.length === 0) {
    return "Senha inválida";
  }

  const soLetras = /^[A-Za-z]+$/;
  const letrasENumeros = /^[A-Za-z0-9]+$/;
  const contemLetra = /[A-Za-z]/;
  const contemNumero = /[0-9]/;
  const contemSimbolo = /[^A-Za-z0-9]/;

  // Fraca: apenas letras
  if (soLetras.test(senha)) {
    return "Nível da senha: Fraca (Tente adicionar números, símbolos e letras maiúsculas e minúsculas para uma senha forte)";
  }

  // Mediana: letras + números (sem símbolos)
  if (letrasENumeros.test(senha) && contemLetra.test(senha) && contemNumero.test(senha)) {
    return "Nível da senha: Mediana (Tente adicionar números, símbolos e letras maiúsculas e minúsculas para uma senha forte)";
  }

  // Forte: letras + números + símbolos
  if (contemLetra.test(senha) && contemNumero.test(senha) && contemSimbolo.test(senha)) {
    return "Nível da senha: Forte";
  }

  // Caso não se encaixe (ex: só símbolos ou só números)
  return "Nível da senha: Fraca (Tente adicionar números, símbolos e letras maiúsculas e minúsculas para uma senha forte)";
}

// Exemplos de uso
console.log(verificarForcaSenha("senha"));      // Deve retornar fraca
console.log(verificarForcaSenha("senha123"));   // Deve retornar mediana
console.log(verificarForcaSenha("123456"));     // Deve retornar fraca
console.log(verificarForcaSenha("!@#"));        // Deve retornar fraca
console.log(verificarForcaSenha("Senha@123"));  // Deve retornar forte
