document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. FUNCIONES MATEMÁTICAS INTERNAS (HELPERS)
    // ==========================================

    // Verifica de forma matemática pura si un número es primo
    function esPrimo(num) {
        if (num < 2) return false;
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) return false;
        }
        return true;
    }

    // Genera los números primos derivados de la sucesión de Fibonacci
    function obtenerPrimosFibonacci(cantidad) {
        let primosFib = [];
        let a = 0n, b = 1n;
        
        while (primosFib.length < cantidad) {
            let siguiente = a + b;
            a = b;
            b = siguiente;
            
            let numEval = Number(siguiente);
            if (esPrimo(numEval) && !primosFib.includes(numEval)) {
                primosFib.push(numEval);
            }
            // Salvaguarda por desbordamiento numérico
            if (siguiente > 2000000000n || primosFib.length > 100) {
                let p = primosFib.length > 0 ? primosFib[primosFib.length - 1] + 1 : 2;
                while (primosFib.length < cantidad) {
                    if (esPrimo(p)) primosFib.push(p);
                    p++;
                }
            }
        }
        return primosFib;
    }

    // ==========================================
    // 2. LOGICA: [02] CIFRADO POSICIONAL
    // ==========================================
    const btnCifrar = document.getElementById("btnCifrar");
    if (btnCifrar) {
        btnCifrar.addEventListener("click", () => {
            const texto = document.getElementById("palabraInput").value;
            const resultadoDiv = document.getElementById("resultadoCifrado");
            
            if (!texto) {
                resultadoDiv.innerText = "ERROR: INPUT VACÍO";
                return;
            }

            const primosDesplazamiento = obtenerPrimosFibonacci(texto.length);
            let resultadoCifrado = "";

            for (let i = 0; i < texto.length; i++) {
                let asciiOriginal = texto.charCodeAt(i);
                let asciiCifrado = (asciiOriginal + primosDesplazamiento[i]) % 256; 
                resultadoCifrado += String.fromCharCode(asciiCifrado);
            }

            resultadoDiv.innerText = btoa(unescape(encodeURIComponent(resultadoCifrado)));
        });
    }

    // ==========================================
    // 3. LOGICA: [03] DECODIFICACIÓN
    // ==========================================
    const btnDescifrar = document.getElementById("btnDescifrar");
    if (btnDescifrar) {
        btnDescifrar.addEventListener("click", () => {
            const textoBase64 = document.getElementById("codigoInput").value;
            const resultadoDiv = document.getElementById("resultadoDescifrado");

            if (!textoBase64) {
                resultadoDiv.innerText = "ERROR: INPUT VACÍO";
                return;
            }

            try {
                const textoCifrado = decodeURIComponent(escape(atob(textoBase64.split(" ")[0])));
                const primosDesplazamiento = obtenerPrimosFibonacci(textoCifrado.length);
                let resultadoDescifrado = "";

                for (let i = 0; i < textoCifrado.length; i++) {
                    let asciiCifrado = textoCifrado.charCodeAt(i);
                    let asciiOriginal = (asciiCifrado - primosDesplazamiento[i]) % 256;
                    if (asciiOriginal < 0) asciiOriginal += 256; 

                    resultadoDescifrado += String.fromCharCode(asciiOriginal);
                }

                resultadoDiv.innerText = resultadoDescifrado;
            } catch (e) {
                resultadoDiv.innerText = "ERROR: DATA CORRUPTA";
            }
        });
    }

    // ==========================================
    // 4. LOGICA: [04] MATRIZ PRIMA (ROJO ALERTA)
    // ==========================================
    const btnPatronPrimo = document.getElementById("btnPatronPrimo");
    if (btnPatronPrimo) {
        btnPatronPrimo.addEventListener("click", () => {
            const primoBase = parseInt(document.getElementById("selectPrimo").value);
            const resultadoDiv = document.getElementById("resultadoPatronPrimo");
            
            if (isNaN(primoBase)) {
                resultadoDiv.innerText = "ERROR: SELECCIÓN INVÁLIDA";
                return;
            }

            let patron = [];
            let acumulador = primoBase;

            // Genera la secuencia caótica a partir del primo seleccionado
            for (let i = 0; i < 6; i++) {
                acumulador = (acumulador * 3) + 1;
                while (!esPrimo(acumulador)) {
                    acumulador++; 
                }
                patron.push(acumulador);
            }

            // Renderiza el patrón en la interfaz usando el rayo separador
            resultadoDiv.innerText = `[${primoBase}] -> ` + patron.join(" ⚡ ");
        });
    }

    // ==========================================
    // 5. LOGICA: [05] VECTOR 16-BIT (ROJO ATERRADOR)
    // ==========================================
    const btnFibonacciBinario = document.getElementById("btnFibonacciBinario");
    if (btnFibonacciBinario) {
        btnFibonacciBinario.addEventListener("click", () => {
            const posicion = parseInt(document.getElementById('fibonacciInput').value);
            const resultadoDiv = document.getElementById('resultadoFibonacciBinario');
            
            if (isNaN(posicion) || posicion < 1 || posicion > 40) {
                resultadoDiv.innerText = "CRITICAL_ERROR: OUT OF BOUNDS (1-40)";
                return;
            }

            // 1. Generar la secuencia nativamente con BigInt (n)
            let fib = [0n, 1n];
            for (let i = 2; i <= posicion; i++) {
                fib[i] = fib[i - 1] + fib[i - 2];
            }

            // 2. Multiplicar de manera segura los valores de la secuencia
            let multiplicacion = 1n;
            let huboFactores = false;

            for (let i = 1; i < posicion; i++) {
                if (fib[i] !== 0n) { 
                    multiplicacion *= fib[i];
                    huboFactores = true;
                }
            }

            if (!huboFactores) multiplicacion = 1n;

            // 3. Conversión estricta a base binaria
            let binario = multiplicacion.toString(2);

            // 4. NORMALIZACIÓN ESTRICTA A BLOQUE DE 16 BITS
            // Si la cadena es más corta, se rellena con ceros a la izquierda hasta llegar a 16.
            // Si es más larga (lo habitual al avanzar en la secuencia), extrae los últimos 16 bits.
            if (binario.length < 24) {
                binario = binario.padStart(24, '0');
            } else {
                binario = binario.slice(-24); 
            }

            // 5. Traducir los pulsos de datos a la máscara visual (* y _)
            let codigoHack = binario.replace(/0/g, '_').replace(/1/g, '*');

            // Renderizado en la interfaz de terminal
            resultadoDiv.innerText = codigoHack;
        });
    }

});

