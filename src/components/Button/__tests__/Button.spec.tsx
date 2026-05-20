import { beforeEach, describe, expect, it, test, vi } from "vitest";
import { render, screen } from "@testing-library/react"
import { Button } from "../Button";
import userEvent from "@testing-library/user-event"

describe("Testes do componente Button.", () => {
    let user, handleClick, renderResult;

    beforeEach(() => {
        user = userEvent.setup();
        handleClick = vi.fn();
        renderResult = render(<Button onClick={handleClick}>Clique aqui.</Button>)
    })

    //test ou it é a mesma coisa, mas é mais comum usar it quando for fazer vários testes.
    it("O botão deve chamar a função ao ser clicado.", async () => {
        const buttonElement = screen.getAllByRole("button", {
            name: /clique aqui/i,
        });

        await user.click(buttonElement);

        expect(handleClick).toHaveBeenCalled();

    });

    it("Não deve ser clivável quando estiver desabilitado.", async () => {
        renderResult.rerender(<Button onClick={handleClick} disabled>Clique aqui.</Button>)

        const buttonElement = screen.getAllByRole("button", {
            name: /clique aqui/i,
        });

        await user.click(buttonElement);

        expect(handleClick).not.toHaveBeenCalled();
    })

    it("Deve renderizar corretamente o texto.", () => {
        render(<Button>Teste</Button>)

        const buttonElement = screen.getByRole("button", { name: /clique aqui/i, })

        expect(buttonElement).toBeInTheDocument();
    })
})