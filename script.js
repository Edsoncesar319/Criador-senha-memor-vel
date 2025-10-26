// Palavras português para criar senhas memoráveis
const substantivos = ['casa', 'porta', 'janela', 'mesa', 'cadeira', 'livro', 'flor', 'arvore', 'sol', 'lua', 
                     'mar', 'riacho', 'montanha', 'caminho', 'rua', 'carro', 'porto', 'barco', 'nave', 'estrela',
                     'horizonte', 'vento', 'tempestade', 'furacao', 'relampago', 'raio', 'oceano', 'costa', 
                     'porto', 'quebra', 'onda', 'mare', 'correnteza', 'banco', 'areia', 'pedra', 'rocha',
                     'penhasco', 'falésia', 'colina', 'vale', 'planicie', 'campo', 'vinha', 'jardim', 'parque'];

const adjetivos = ['grande', 'pequeno', 'alto', 'baixo', 'longo', 'curto', 'frio', 'quente', 'novo', 'antigo',
                   'forte', 'fraco', 'duro', 'mole', 'rapido', 'lento', 'bom', 'mau', 'belo', 'feio',
                   'claro', 'escuro', 'brilhante', 'opaco', 'leve', 'pesado', 'limpo', 'sujo', 'calmo',
                   'agitado', 'suave', 'áspero', 'doce', 'amargo', 'alegre', 'triste', 'puro', 'impuro'];

const verbos = ['correr', 'caminhar', 'nadar', 'voar', 'subir', 'descer', 'pular', 'pensar', 'falar', 'ouvir',
                'ver', 'sentir', 'tocar', 'cheirar', 'provar', 'construir', 'destruir', 'criar', 'cuidar',
                'proteger', 'defender', 'atacar', 'escapar', 'agarrar', 'soltar', 'abrir', 'fechar'];

// Símbolos e números para adicionar complexidade
const simbolos = ['!', '@', '#', '$', '%', '&', '*'];
const numeros = '0123456789';

// Função para escolher elemento aleatório de um array
function elementoAleatorio(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Função para capitalizar palavra
function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Função para gerar uma senha semântica e memorável
function gerarSenha(tamanho) {
    let senha = '';
    const numPalavras = Math.floor(tamanho / 8); // Aproximadamente 8 caracteres por palavra
    
    if (tamanho >= 8 && tamanho <= 16) {
        // 8-16: 1-2 palavras + número + símbolo
        const palavra1 = elementoAleatorio(substantivos);
        senha = capitalizar(palavra1) + elementoAleatorio(numeros) + elementoAleatorio(simbolos) + elementoAleatorio(numeros);
        
        if (tamanho >= 12) {
            const palavra2 = elementoAleatorio(adjetivos);
            senha = capitalizar(palavra1) + palavra2 + elementoAleatorio(numeros) + elementoAleatorio(simbolos) + elementoAleatorio(numeros);
        }
    } 
    else if (tamanho >= 16 && tamanho <= 24) {
        // 16-24: 2-3 palavras com símbolos e números
        const palavra1 = elementoAleatorio(substantivos);
        const palavra2 = elementoAleatorio(adjetivos);
        const simbolo = elementoAleatorio(simbolos);
        const numero = Math.floor(Math.random() * 9000) + 1000; // Número entre 1000-9999
        
        senha = capitalizar(palavra1) + simbolo + palavra2 + numero.toString();
        
        if (tamanho >= 20) {
            const palavra3 = elementoAleatorio(verbos);
            senha = capitalizar(palavra1) + palavra2 + palavra3 + numero.toString() + elementoAleatorio(simbolos);
        }
    }
    else {
        // 24+: Combinação de substantivo + adjetivo + verbo + número + símbolos
        const palavra1 = elementoAleatorio(substantivos);
        const palavra2 = elementoAleatorio(adjetivos);
        const palavra3 = elementoAleatorio(verbos);
        const numero1 = Math.floor(Math.random() * 900) + 100;
        const numero2 = Math.floor(Math.random() * 100);
        
        senha = capitalizar(palavra1) + palavra2 + capitalizar(palavra3) + numero1.toString() + elementoAleatorio(simbolos) + numero2.toString();
    }

    // Se a senha for menor que o tamanho desejado, adiciona elementos
    while (senha.length < tamanho) {
        senha += elementoAleatorio(numeros);
    }
    
    // Se a senha for maior, trunca
    if (senha.length > tamanho) {
        senha = senha.substring(0, tamanho);
    }

    // Atualiza a área onde a senha será exibida com efeito visual
    const passwordElement = document.getElementById('password');
    const placeholder = passwordElement.querySelector('.placeholder');
    
    if (placeholder) {
        placeholder.remove();
    }
    
    passwordElement.textContent = senha;
    passwordElement.classList.add('active');
    passwordElement.classList.add('success');
    
    setTimeout(() => {
        passwordElement.classList.remove('success');
    }, 500);
}

// Função para copiar a senha gerada para a área de transferência
function copiarSenha() {
    const senhaElement = document.getElementById('password');
    const senha = senhaElement.textContent.trim();
    const copyBtn = document.getElementById('copy-btn');

    // Verifica se já tem uma senha gerada (sem o placeholder)
    if (!senhaElement.textContent.includes('Clique em gerar uma senha!') && 
        senhaElement.classList.contains('active')) {
        
        navigator.clipboard.writeText(senha)
            .then(() => {
                // Feedback visual
                const originalHTML = copyBtn.innerHTML;
                copyBtn.innerHTML = '<span class="copy-icon">✓</span><span class="copy-text">Copiado!</span>';
                copyBtn.classList.add('copied');
                
                setTimeout(() => {
                    copyBtn.innerHTML = originalHTML;
                    copyBtn.classList.remove('copied');
                }, 2000);
            })
            .catch(err => {
                alert('Erro ao copiar a senha: ' + err);
            });
    } else {
        // Feedback se não houver senha
        copyBtn.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            copyBtn.style.animation = '';
        }, 500);
        
        alert('Por favor, gere uma senha primeiro!');
    }
}

