const bolinha = document.getElementById('theme1')
const bolinha2 = document.getElementById('theme2')
const bolinha3 = document.getElementById('theme3')

const theme = document.getElementById('themah1')
const theme2 = document.getElementById('themah2')
const theme3 = document.getElementById('themah3')
const theme4 = document.getElementById('themah4')

const display = document.getElementById('display')
const containerDisplay = document.getElementById('container-display')
const calculadora = document.getElementById('calculador')
const mover = document.getElementById('slider-bolinha')
const topo = document.getElementById('topo')




bolinha.addEventListener('click', () => {
    mover.style.left = '4px' 

    topo.style.backgroundColor = ''
    topo.style.color = 'white'
    theme.style.color = 'white'
    theme2.style.color = 'white'
    theme3.style.color = 'white'
    theme4.style.color = 'white'

    display.style.backgroundColor = ''
    display.style.color = 'white'
    containerDisplay.style.backgroundColor = ''
    calculadora.style.backgroundColor = ''
})


bolinha2.addEventListener('click', () => {
    mover.style.left = '26px' 

    topo.style.backgroundColor = '#E6E6E6'
    topo.style.color = '#37372D'
    theme.style.color = '#37372D'
    theme2.style.color = '#37372D'
    theme3.style.color = '#37372D'
    theme4.style.color = '#37372D'

    display.style.backgroundColor = '#EEEEEE'
    display.style.color = '#37372D'
    containerDisplay.style.backgroundColor = '#E6E6E6'
    calculadora.style.backgroundColor = '#D2CDCD'
})


bolinha3.addEventListener('click', () => {
    mover.style.left = '48px' 

    topo.style.backgroundColor = '#17062A'
    topo.style.color = '#FFE53D'
    theme.style.color = '#FFE53D'
    theme2.style.color = '#FFE53D'
    theme3.style.color = '#FFE53D'
    theme4.style.color = '#FFE53D'

    display.style.backgroundColor = '#1E0836'
    display.style.color = '#FFE53D'
    containerDisplay.style.backgroundColor = '#17062A'
    calculadora.style.backgroundColor = '#1E0836'
})



function addCaracteres(num) {
    if (display.value === '0') {
        display.value = num;
    } else {
        display.value += num;
    }
}

function reset() {
    display.value = '0'; 
}

function calcular() {
    try {
        
        if (display.value !== '') {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = 'Erro'; 
    }
}

function deletar() {
    display.value = display.value.slice(0, -1);

    
    if (display.value === '') {
        display.value = '0';
    }
}
