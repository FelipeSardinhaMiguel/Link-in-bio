import { test, expect, describe } from "vitest"
import { multiplicacao, soma, subtracao } from "../Calculadora"



//describe("descrição do conjunto (meu switch de testes) de testes que eu terei dentro dele")
describe("Teste para a calculadora", () => {

    //test("aqui tem uma breve descrição do que o meu test faz que aparecerá no terminal")
    test("Verifica se a soma de dois e três é igual a cinco.", () => {
        const result = soma(2, 3)

        expect(result).toBe(5)
    })

    test("Verifica se a subtração de dois e três é igual a um negativo.", () => {
        const result = subtracao(2, 3)

        expect(result).toBe(-1)
    })

    test("Verifica se a multiplicação de dois e três é igual a seis.", () => {
        const result = multiplicacao(2, 3)

        expect(result).toBe(6)
    })

})