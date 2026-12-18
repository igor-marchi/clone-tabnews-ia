import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("servidor de produção", () => {
  test("a home retorna 200 e mostra 'Em construção'", async () => {
    const response = await fetch(baseUrl);

    expect(response.status).toBe(200);
    // Olha o <h1>: o <title> do layout também tem "Em construção".
    expect(await response.text()).toMatch(/<h1[^>]*>Em construção<\/h1>/);
  });

  test("um endereço inexistente retorna erro de cliente", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
