//----------------------------------------------------
// 1. Contar palabras
//----------------------------------------------------
function contarPalabras(texto){
    var count = 0;
    var dentro = false;

    for(var i=0; i<texto.length; i++){
        var c = texto[i];

        if(c !== " " && c !== "\n"){
            if(!dentro){
                count++;
                dentro = true;
            }
        }else{
            dentro = false;
        }
    }
    return count;
}

//----------------------------------------------------
// 2. Contar signos de puntuación .,;:!?¿¡"
//----------------------------------------------------
function contarSignos(texto){
    var signos = ['.',',',';',':','!','?','¿','¡','"'];
    var count = 0;

    for(var i=0;i<texto.length;i++){
        var c = texto[i];
        for(var j=0;j<signos.length;j++){
            if(c === signos[j]){
                count++;
            }
        }
    }
    return count;
}

//----------------------------------------------------
// 3. Contar vocales
//----------------------------------------------------
function contarVocales(texto){
    var vocales = ['a','e','i','o','u','A','E','I','O','U'];
    var count = 0;

    for(var i=0;i<texto.length;i++){
        var c = texto[i];
        for(var j=0;j<vocales.length;j++){
            if(c === vocales[j]){
                count++;
            }
        }
    }
    return count;
}

//----------------------------------------------------
// 4. Contar consonantes
//----------------------------------------------------
function contarConsonantes(texto){
    var vocales = ['a','e','i','o','u','A','E','I','O','U'];
    var count = 0;

    for(var i=0;i<texto.length;i++){
        var c = texto[i];

        // revisar si es letra (A–Z, a–z)
        if( (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') ){
            var esVocal = false;

            for(var j=0;j<vocales.length;j++){
                if(c === vocales[j]){
                    esVocal = true;
                }
            }
            if(!esVocal){
                count++;
            }
        }
    }
    return count;
}

//----------------------------------------------------
// 5. Contar dígitos
//----------------------------------------------------
function contarDigitos(texto){
    var count = 0;
    for(var i=0;i<texto.length;i++){
        if(texto[i] >= '0' && texto[i] <= '9'){
            count++;
        }
    }
    return count;
}

//----------------------------------------------------
// 6. Contar palabras que empiezan en mayúscula
//----------------------------------------------------
function palabrasMayus(texto){
    var count = 0;
    var nueva = true;

    for(var i=0;i<texto.length;i++){
        var c = texto[i];

        if(c !== " " && c !== "\n"){
            if(nueva && (c >= 'A' && c <= 'Z')){
                count++;
            }
            nueva = false;
        }else{
            nueva = true;
        }
    }
    return count;
}

//----------------------------------------------------
// 7. Palabras que empiezan en minúscula
//----------------------------------------------------
function palabrasMinus(texto){
    var count = 0;
    var nueva = true;

    for(var i=0;i<texto.length;i++){
        var c = texto[i];

        if(c !== " " && c !== "\n"){
            if(nueva && (c >= 'a' && c <= 'z')){
                count++;
            }
            nueva = false;
        }else{
            nueva = true;
        }
    }
    return count;
}

//----------------------------------------------------
// 8. Contar párrafos
//----------------------------------------------------
function contarParrafos(texto){
    if(texto.length === 0) return 0;

    var count = 1;
    for(var i=0;i<texto.length;i++){
        if(texto[i] === "\n"){
            count++;
        }
    }
    return count;
}

//----------------------------------------------------
// 9. Invertir texto
//----------------------------------------------------
function invertirTexto(texto){
    var nuevo = "";

    for(var i=texto.length-1; i>=0; i--){
        nuevo = nuevo + texto[i];
    }
    return nuevo;
}

//----------------------------------------------------
// 10. Contar todos los caracteres
//----------------------------------------------------
function contarCaracteres(texto){
    return texto.length;
}

//----------------------------------------------------
// 11. Buscar palabra en el texto
// (sin indexOf, sin split)
//----------------------------------------------------
function buscarPalabra(texto, palabra){
    var actual = "";
    for(var i=0;i<texto.length;i++){
        var c = texto[i];

        if(c !== " " && c !== "\n"){
            actual = actual + c;
        }else{
            if(actual === palabra){
                return true;
            }
            actual = "";
        }
    }

    if(actual === palabra){
        return true;
    }

    return false;
}

//----------------------------------------------------
// 12. Contar carácter específico
//----------------------------------------------------
function contarCaracter(texto, caracter){
    var count = 0;

    for(var i=0;i<texto.length;i++){
        if(texto[i] === caracter){
            count++;
        }
    }
    return count;
}

//----------------------------------------------------
// 13. Caracteres en posiciones pares
//----------------------------------------------------
function caracteresPares(texto){
    var count = 0;
    for(var i=0;i<texto.length;i++){
        if(i % 2 === 0){
            count++;
        }
    }
    return count;
}

//----------------------------------------------------
// 14. Caracteres en posiciones impares
//----------------------------------------------------
function caracteresImpares(texto){
    var count = 0;
    for(var i=0;i<texto.length;i++){
        if(i % 2 !== 0){
            count++;
        }
    }
    return count;
}

//----------------------------------------------------
// 15. Añadir texto al inicio y al final
//----------------------------------------------------
function agregarInicio(texto, frag){
    return frag + " " + texto;
}

function agregarFinal(texto, frag){
    return texto + " " + frag;
}
