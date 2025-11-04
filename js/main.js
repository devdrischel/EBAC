$(document).ready(function () {

  $('#telefone').mask('(00) 00000-0000', { placeholder: '(DDD) 12345-6789' });
  $('#cpf').mask('000.000.000-00', { placeholder: '123.456.789-00' });
  $('#cep').mask('00000-000', { placeholder: '01234-567' });

  $('#form').validate({
    rules: {
      nome: {
        required: true
      },
      email: {
        required: true,
        email: true
      },
      telefone: {
        required: true
      },
      endereco: {
        required: true
      },
      cep: {
        required: true
      },
      cpf: {
        required: true
      }
    },
    messages: {
      nome: "Por favor, insira seu nome completo.",
      email: "Por favor, insira um e-mail válido.",
      telefone: "Informe o número de telefone.",
      endereco: "Informe o endereço completo.",
      cep: "Informe o CEP.",
      cpf: "Informe o CPF."
    },
    submitHandler: function (form) {
      alert("Sua requisição foi enviada para análise. Parabéns pela aquisição!");
      form.reset();
    },
    invalidHandler: function () {
      alert("Por favor, preencha todos os campos corretamente antes de prosseguir!");
    }
  });
});
