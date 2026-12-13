export async function buscarProjetos() {
  const resposta = await fetch('/projetos.json')
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar os projetos')
  }
  return resposta.json()
}