const cepInput = document.getElementById('cep');
const alerta = document.getElementById('alert');
const cardResultado = document.getElementById('cardResultado');

function mostrarAlerta(mensagem){
    alerta.textContent = mensagem
    alerta.classList.remove('d-none')
    cardResultado.classList.add('d-none')
    setTimeout(() =>{
            alerta.classList.add('d-none')
    }, 5000)
}

cepInput.addEventListener('blur', ()=>{
    let cep = cepInput.value.replace(/\D/g, '')
    if(cep.length !==8){
        mostrarAlerta('CEP inválido. Deve conter 8 dígitos.')
        return
    }
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(response => response.json()) // responder ou alcançar o formato json
    .then(dados =>{
        if(dados.erro){
            mostrarAlerta('CEP não encontrado.') // quando vai na API e não encontra o cep digitado pelo usuário
            return
        }
        alerta.classList.add('d-none')
        //preencher os inputs
        document.getElementById('logradouro').textContent = dados.logradouro
        document.getElementById('bairro').textContent = dados.bairro
        document.getElementById('cidade').textContent = dados.localidade
        document.getElementById('uf').textContent = dados.uf

        //preencher o card
        document.getElementById('resCep').textContent = cep
        document.getElementById('resLogradouro').textContent = dados.logradouro
        document.getElementById('resBairro').textContent = dados.bairro
        document.getElementById('resCidade').textContent = dados.localidade
        document.getElementById('resUf').textContent = dados.uf

        cardResultado.classList.remove('d-none')
    }).catch(()=>{
        mostrarAlerta('Erro ao buscar o CEP. Tente novamente mais tarde.')
    })
})
