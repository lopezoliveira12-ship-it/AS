const nome = document.getElementById('nome')
const posicao = document.getElementById('posicao')
const prelista = document.getElementById('prelista')
const convocados = document.getElementById('convocados')
const pendentes = document.getElementById('pendentes')
const concluidas = document.getElementById('concluidas')

function atualizarContadores() {
    pendentes.textContent = prelista.children.length
    concluidas.textContent = convocados.children.length
}

function adicionar() {
    const li = document.createElement('li')
    li.textContent = nome.value

    const btnExcluir = document.createElement('button')
    btnExcluir.textContent = "Excluir"

    btnExcluir.addEventListener('click', function () {
        li.remove()
        atualizarContadores()
    })

    const btnConvocar = document.createElement('button')
    btnConvocar.textContent = "Concluir"

    btnConvocar.addEventListener('click', function () {
        const data = new Date()

        const dia = String(data.getDate()).padStart(2, '0')
        const mes = String(data.getMonth() + 1).padStart(2, '0')
        const hora = String(data.getHours()).padStart(2, '0')
        const minuto = String(data.getMinutes()).padStart(2, '0')

        const span = document.createElement('span')
        span.textContent = ` ${dia}/${mes} ${hora}:${minuto}`

        li.appendChild(span)

        convocados.appendChild(li)

        atualizarContadores()

        btnConvocar.remove()
    })

    li.appendChild(btnConvocar)
    li.appendChild(btnExcluir)

    li.classList.add('border', 'flex', 'gap-3', 'p-3')

    if (posicao.value == "alta") {
        li.classList.add('bg-red-500')
    } else if (posicao.value == "media") {
        li.classList.add('bg-yellow-500')
    } else if (posicao.value == "baixa") {
        li.classList.add('bg-green-500')
    }

    if (nome.value != "") {
        prelista.appendChild(li)
        atualizarContadores()
    } else {
        alert("Informe o nome da Tarefa")
        nome.focus()
    }
}

atualizarContadores()
