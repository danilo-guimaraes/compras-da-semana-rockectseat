
const inputText = document.querySelector('#additems');
const botaoAdd = document.querySelector('#btnAdd');
const listadeItem = document.querySelector('#itemList');

const capitalizeText = (text) => {
    return text
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
}

inputText.addEventListener('input', () => {

    const hasCharactersRegex = /\d+/g
    inputText.value = inputText.value.replace(hasCharactersRegex, "")

})
botaoAdd.addEventListener('click', () => {
    const texto = inputText.value
    if (texto.trim() === '') {
        alert('Porfavor digite um produto')
        return
    }

    const novaLinha = document.createElement('li')
    novaLinha.classList.add('list-item')

    const checkBox = document.createElement('input')
    checkBox.type = 'checkbox'

    const spanTexto = document.createElement('span')
    spanTexto.textContent = capitalizeText(texto)

    const botaoDelet = document.createElement('button')
    botaoDelet.type = 'button'

    const icone = document.createElement('i')
    icone.className = 'fa-regular fa-trash-can trash-icon'

    botaoDelet.appendChild(icone)
    novaLinha.append(checkBox, spanTexto, botaoDelet)
    listadeItem.prepend(novaLinha)

    inputText.value = ''
})

listadeItem.addEventListener('change', (event) => {
    const checkBox = event.target.closest('input[type="checkbox"]')

    if (!checkBox) {
        return
    }

    const itemDaLista = checkBox.closest('.list-item')
    if (itemDaLista) {
        itemDaLista.classList.toggle('completed', checkBox.checked)
    }
})

listadeItem.addEventListener('click', (event) => {
    const botaoOuIconeDeletar = event.target.closest('button, .trash-icon')

    if (!botaoOuIconeDeletar) {
        return
    }

    const itemDaLista = botaoOuIconeDeletar.closest('.list-item')
    if (itemDaLista) {
        itemDaLista.remove()
    }
    const alert = document.querySelector('#alert')
    alert.style.display = 'block'
    setTimeout(() => {
        alert.style.display = 'none'
    }, 2000);

})
