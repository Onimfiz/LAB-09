const editor = document.querySelector('#editor')
const preview = document.querySelector('#preview')
const btnGenerar = document.querySelector('#btnGenerar')
const btnGenerarMobile = document.querySelector('#btnGenerarMobile')

function generarVistaPrevia() {
    const contenido = editor.value
    if (contenido === '') {
        preview.innerText = 'No hay contenido para mostrar'
        return
    }

    let html = contenido;
    if (html.indexOf('# ') !== -1) {
        html = html.split('# ').join('<h1>').split('\n').join('</h1>\n');
    }
    if (html.indexOf('## ') !== -1) {
        html = html.split('## ').join('<h2>').split('\n').join('</h2>\n');
    }
    html = html.split('**').join('<strong>').split('**').join('</strong>');
    html = html.split('*').join('<em>').split('*').join('</em>');

    if (html.indexOf('- ') !== -1) {
        html = html.split('- ').join('<li>');
        html = '<ul>' + html + '</ul>';
    }
    preview.innerHTML = html;

    const titulos = preview.querySelectorAll('h1')
    titulos.forEach((titulo) => {
        titulo.style.color = 'black'
        titulo.style.fontSize = '24px'
        titulo.style.fontWeight = 'bold'
    })
    
    const subtitulos = preview.querySelectorAll('h2')
    subtitulos.forEach((subtitulo) => {
        subtitulo.style.color = 'black'
        subtitulo.style.fontSize = '20px'
        subtitulo.style.fontWeight = 'bold'
    })
    
    const negritas = preview.querySelectorAll('strong')
    negritas.forEach((negrita) => {
        negrita.style.fontWeight = 'bold'
        negrita.style.color = 'black'
    })
    
    const cursivas = preview.querySelectorAll('em')
    cursivas.forEach((cursiva) => {
        cursiva.style.fontStyle = 'italic'
        cursiva.style.color = '#166'
    })
    
    const listas = preview.querySelectorAll('ul')
    listas.forEach((lista) => {
        lista.style.marginLeft = '20px'
        lista.style.listStyleType = 'disc'
    })
    
    console.log('Vista previa generada')
}
btnGenerar.addEventListener('click', generarVistaPrevia)
btnGenerarMobile.addEventListener('click', generarVistaPrevia)

console.log('Editor de Markdown cargado')
console.log('Elementos seleccionados:')
console.log(editor)
console.log(preview)
console.log(btnGenerar)
console.log(btnGenerarMobile)