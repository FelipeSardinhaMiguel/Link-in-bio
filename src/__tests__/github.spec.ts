import { describe, expect, test } from "vitest";
import { getGithubUser } from "../services/github";

describe("Testes de conexão com o GitHub.", () => {
    test("Deve retornar todos os dados do usuario do GitHub.", async () => {
        const username = "FelipeSardinhaMiguel"
        const userData = await getGithubUser(username)
        
        expect(userData).toHaveProperty("name");
        expect(userData).toHaveProperty("login");
        expect(userData).toHaveProperty("avatar_url");
        expect(userData).toHaveProperty("login");
        expect(userData).toHaveProperty("public_repos");

        expect(userData.login).toBe(username);
    })

})