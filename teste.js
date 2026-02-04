const {Builder, By, Key, until} = require('selenium-webdriver');

async function iniciarTeste() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        console.log("Iniciando Testes Automatizados.....");
        await driver.get('https://online.sp.senai.br/');
        await driver.manage().window().maximize();
        try {
            let botaoCookie = await driver.wait(until.elementLocated(By.css('.dp-bar-button, #btn-aceite-cookie')), 5000);
            await botaoCookie.click();
            console.log("--> Sucesso: Banner de Cookies fechado.");
            await driver.sleep(1000);
        } catch (erro) {
            console.log("--> Aviso: Banner de Cookies não apareceu. Segue o jogo.");
        }
        console.log("\n=== Iniciando Teste 02: Busca de Cursos ===");
        let campoBusca = await driver.wait(until.elementLocated(By.id('pesquisa')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);", campoBusca);
        await campoBusca.sendKeys('Excel', Key.RETURN);
        await driver.wait(until.urlContains('pesquisa'), 5000);
        console.log("--> Sucesso: Pagina realizada e pagina de resultados carregada.");
        await driver.get('https://online.sp.senai.br/');
        console.log("\n=== Iniciando Teste 03: Menu Unidades ===");
        let LinkUnidades = await driver.wait(until.elementLocated(By.linkText('Unidades')), 5000);
        await LinkUnidades.click();
        await driver.sleep(2000);
        console.log("--> Sucesso: Pagina de Unidades acessada.");
        await driver.navigate().back();
        console.log("\n=== Iniciando Teste 04: Carregamento do Rodapé ===");
        let rodape = await driver.wait(until.elementLocated(By.id('rodape')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);", rodape);
        console.log("--> Sucesso: Rodapé carregado e visivel.");
        await driver.sleep(2000);
        console.log("\n=== Iniciando Teste 05: Validação do Link da Home===");
        await driver.executeScript("window.scrollTo(0, 0);");
        let logoHome = await driver.wait(until.elementLocated(By.className('navbar-brand')), 5000);
        await logoHome.click();
        await driver.wait(until.urlContains('sp.senai.br'), 10000);
        let urlAtual = await driver.getCurrentUrl();
        if (urlAtual.includes('online.sp.senai.br')) {
            console.log("--> Atenção: Continuamos no Portal Online.")
        } else {
            console.log("--> Sucesso: Redirecionado para a Home do SENAI SP");
        }
    } catch (erro) {
        console.error("!!! OCORREU UM ERRO NO TESTE !!!");
        console.error("Motivo do erro: ", erro);
    } finally {
        console.log("\nTestes concluidos. Finalizando o navegador.");
        await driver.sleep(2000);
        await driver.quit();
    }
}
iniciarTeste();