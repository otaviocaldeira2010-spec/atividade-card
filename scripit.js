let itens = [
    {
        title: 'título 1',
        content: 'conteúdo 1',
    }
]
let card = document.createElement('div')
card.className = 'card' 
card.appendChild(h2)
card.appendChild(p)

let h2 = document.createElement('h2')
h2.textContent = itens[0].title

let p = document.createElement('p')
p.textContent = itens[0].content

card.appendChild (h2)
card.appendChild (p)

let container = document.getElementById('container')
container.appendChild(card)