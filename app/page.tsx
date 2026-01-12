// Esta linha é MUITO IMPORTANTE - ela diz ao React/Next.js que este componente precisa rodar no navegador
// Sem isso, recursos como useState, eventos de formulário e manipulação do DOM não funcionam
// 'use client' significa "use este código no cliente (navegador)", não no servidor
'use client'

// Importa o hook useState do React
// useState é uma "ferramenta mágica" que permite criar variáveis que quando mudam,
// o React automaticamente atualiza o que aparece na tela
// É a base da reatividade do React
import { useState } from 'react'

// Importa o arquivo de estilos CSS específico para esta página
// './login.css' significa "busque o arquivo login.css na mesma pasta deste arquivo"
// Isso aplica todos os estilos do login.css nesta página
import './login.css'

// Define a função principal do componente de Login
// export default = esta é a função principal que será exportada e usada pelo Next.js
// LoginPage é o nome da função - você poderia chamar de qualquer coisa
// Esta função retorna o HTML/JSX que será exibido na tela
export default function LoginPage() {
  // Cria uma "variável especial" chamada email usando useState
  // useState('') cria uma variável que começa vazia (string vazia)
  // email = o valor atual da variável (começa como '')
  // setEmail = função para mudar o valor do email
  // Exemplo: setEmail('teste@email.com') atualiza email para 'teste@email.com'
  // Quando email muda, o React atualiza automaticamente todos os lugares que usam email
  const [email, setEmail] = useState('')
  
  // Mesma coisa para a senha - cria uma variável senha que começa vazia
  // setSenha é a função para mudar o valor da senha
  // [senha, setSenha] = desestruturação de array (destructuring)
  // useState retorna um array [valor, funçãoParaMudarValor]
  const [senha, setSenha] = useState('')

  // Define uma função que será executada quando o usuário clicar no botão "Entrar"
  // handleSubmit é o nome da função (poderia ser qualquer coisa)
  // (e: React.FormEvent) = recebe um parâmetro 'e' que é um evento de formulário
  // React.FormEvent é o tipo TypeScript - diz que 'e' é um evento de formulário
  function handleSubmit(e: React.FormEvent) {
    // Previne o comportamento padrão do formulário
    // Por padrão, quando você envia um formulário HTML, a página recarrega
    // e.preventDefault() impede que isso aconteça
    // Sem isso, toda vez que clicasse em "Entrar", a página recarregaria e perderia tudo
    e.preventDefault()
    
    // Mostra um alerta na tela com a mensagem 'Login enviado'
    // Isso é temporário - depois você vai enviar os dados para um servidor
    // alert é uma função nativa do navegador que mostra uma popup
    alert('Login enviado')
  }

  // O return é o que aparece na tela - é o "HTML" que será renderizado
  // Tudo que está dentro do return é o que o usuário vai ver no navegador
  // JSX (JavaScript XML) = mistura de JavaScript com HTML
  return (
    // Cria uma div (caixa/container) principal
    // className="container" aplica o estilo CSS definido para a classe "container"
    // Isso faz a tela se dividir em duas partes (esquerda e direita)
    // className é igual a "class" em HTML, mas usa className no React porque "class" é palavra reservada em JavaScript
    <div className="container">
      {/* Comentário JSX - dentro do return precisa usar comentários JSX ao invés de // */}
      {/* LADO ESQUERDO */}
      
      {/* Cria a div do lado esquerdo (onde fica o formulário de login) */}
      {/* className="left" aplica os estilos CSS definidos para a classe "left" */}
      {/* No CSS, .left tem width: 40%, então ocupa 40% da largura da tela */}
      <div className="left">
        {/* Cria a caixa que contém o formulário de login */}
        {/* className="login-box" aplica os estilos da caixa de login */}
        {/* No CSS, .login-box tem width: 320px e centraliza o conteúdo */}
        <div className="login-box">
          {/* Título principal - aparece como "Faça seu login." na tela */}
          {/* h1 = heading 1 = título de nível 1 (maior título) */}
          {/* No CSS, .login-box h1 define a cor branca e tamanho da fonte */}
          <h1>Faça seu login.</h1>

          {/* Cria um formulário HTML */}
          {/* onSubmit={handleSubmit} significa: quando o usuário enviar o formulário, */}
          {/* chame a função handleSubmit que definimos acima */}
          {/* onSubmit é um evento - é acionado quando você clica no botão submit */}
          <form onSubmit={handleSubmit}>
            {/* Cria um rótulo (label) para o campo de email */}
            {/* Label é o texto "Email" que aparece acima do campo de digitação */}
            {/* Label ajuda na acessibilidade - quando você clica no label, foca no input */}
            <label>Email</label>
            
            {/* Cria o campo de entrada para o email */}
            {/* type="email" - diz ao navegador que este campo é para email */}
            {/* O navegador valida automaticamente se é um email válido */}
            {/* placeholder - texto cinza que aparece quando o campo está vazio */}
            {/* value={email} - o valor mostrado no campo é o que está na variável email */}
            {/* Quando você digita, o value muda porque o onChange atualiza email */}
            {/* onChange={(e) => setEmail(e.target.value)} - quando o usuário digita, esta função é chamada */}
            {/* (e) = o evento que contém informações sobre a digitação */}
            {/* e.target = o elemento input que foi digitado */}
            {/* e.target.value = o texto que foi digitado */}
            {/* setEmail(...) = atualiza a variável email com o novo texto */}
            {/* Quando email muda, o React atualiza o campo automaticamente (re-renderiza) */}
            <input
              type="email"
              placeholder="Digite seu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {/* Mesma coisa para a senha - cria um rótulo */}
            {/* Label ajuda o usuário a entender o que deve digitar */}
            <label>Senha</label>
            
            {/* Campo de entrada para a senha */}
            {/* type="password" - esconde o que está sendo digitado */}
            {/* Mostra bolinhas (•) ou asteriscos (*) ao invés das letras */}
            {/* Todos os outros atributos funcionam igual ao campo de email acima */}
            {/* value={senha} conecta o campo com a variável senha */}
            {/* onChange atualiza senha quando você digita */}
            <input
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />

            {/* Botão para enviar o formulário */}
            {/* type="submit" - quando clicado, envia o formulário e chama handleSubmit */}
            {/* O texto "Entrar" é o que aparece dentro do botão */}
            {/* Quando você clica neste botão, o evento onSubmit do form é acionado */}
            <button type="submit">Entrar</button>
          </form>

          {/* Cria um link "Esqueceu sua senha?" */}
          {/* <a> = anchor = link HTML */}
          {/* href="#" significa link vazio (não vai para lugar nenhum ainda) */}
          {/* # é um placeholder - depois você pode colocar href="/esqueci-senha" para ir para outra página */}
          {/* No CSS, .login-box a define a cor e remove o sublinhado */}
          <a href="#">Esqueceu sua senha?</a>
        </div>
      </div>

      {/* LADO DIREITO */}
      {/* Cria a div do lado direito (onde fica a imagem de fundo) */}
      {/* className="right" aplica os estilos para o lado direito */}
      {/* No CSS, .right tem width: 60% e mostra a imagem bg-login.png */}
      {/* Esta div está vazia (sem conteúdo), só mostra a imagem de fundo definida no CSS */}
      <div className="right"></div>
    </div>
  )
}
