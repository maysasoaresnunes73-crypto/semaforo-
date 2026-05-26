const luzVerde = document.getElementById('verde');
const luzAmarelo = document.getElementById('amarelo');
const luzVermelho = document.getElementById('vermelho');

function mudarSinal() {
    setTimeout(() => {
        luzVerde.classList.remove('active');
        luzAmarelo.classList.add('active');
        
        setTimeout(() => {
            luzAmarelo.classList.remove('active');
            luzVermelho.classList.add('active');
            
            setTimeout(() => {
                luzVermelho.classList.remove('active');
                luzVerde.classList.add('active');
                
                mudarSinal();
                 
            }, 5000);

        }, 5000);

    }, 20000);

}

mudarSinal();