import { Browser, Builder, until, By } from "selenium-webdriver";

describe("Teste das notas válidas para aprovação", () => {
  let driver;

  beforeAll(async ()=>{
    driver = await new Builder().forBrowser(Browser.CHROME).build()
    await driver.get("http://127.0.0.1:5500/index.html")
  })

  afterAll(async() =>{
    if(driver)
      await driver.quit()
  })

  test('deveria estar exibindo o title corretamente', async () => {
    const titulo = await driver.getTitle() //Sistema de Lançamento de Notas
    expect(titulo).toBe("Sistema de Lançamento de Notas")
   });

   test('deveria estar retornando valores corretos para notas válidas para aprovação', async () => {
    const campoNota1 = await driver.wait(until.elementLocated(By.id("nota1up")))
    await campoNota1.sendKeys(8.0)

    const campoNota2 = await driver.wait(until.elementLocated(By.id("nota2up")))
    await campoNota2.sendKeys(9.0)

    const btnCalcular = await driver.wait(until.elementLocated(By.id("calculo")))
    await btnCalcular.click()

    const media = await driver.wait(until.elementLocated(By.id("media")))
    const campoMedia = await media.getText()

    expect(campoMedia).toBe("8.5")

    const status = await driver.wait(until.elementLocated(By.id("status")))
    const campoStatus = await status.getText()

    expect(campoStatus).toBe("Aprovado por média")

    const mensagem = await driver.wait(until.elementLocated(By.id("mensagem")))
    const campoMensagem = await mensagem.getText()

    expect(campoMensagem).toBe("A operação foi realizada com sucesso")
   });

});

describe("Teste das notas válidas para aguardar a final", () => {
  let driver;

  beforeAll(async ()=>{
    driver = await new Builder().forBrowser(Browser.CHROME).build()
    await driver.get("http://127.0.0.1:5500/index.html")
  })

  afterAll(async() =>{
    if(driver)
      await driver.quit()
  })

 
   test('deveria estar retornando valores corretos para notas válidas para aprovação', async () => {
    const campoNota1 = await driver.wait(until.elementLocated(By.id("nota1up")))
    await campoNota1.sendKeys(5.0)

    const campoNota2 = await driver.wait(until.elementLocated(By.id("nota2up")))
    await campoNota2.sendKeys(4.5)

    const btnCalcular = await driver.wait(until.elementLocated(By.id("calculo")))
    await btnCalcular.click()

    const media = await driver.wait(until.elementLocated(By.id("media")))
    const campoMedia = await media.getText()

    expect(campoMedia).toBe("4.8")

    const status = await driver.wait(until.elementLocated(By.id("status")))
    const campoStatus = await status.getText()

    expect(campoStatus).toBe("Aguardando a final")

    const mensagem = await driver.wait(until.elementLocated(By.id("mensagem")))
    const campoMensagem = await mensagem.getText()

    expect(campoMensagem).toBe("A operação foi realizada com sucesso")
   });

});