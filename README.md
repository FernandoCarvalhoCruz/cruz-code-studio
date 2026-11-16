# Cruz Code Studio

Portfólio publicado no Cloudflare Workers como `portfolio-cruzcode`, com domínio `cruzcodestudio.com`.

## Arquivos

O site completo está em `public/`. O arquivo `wrangler.jsonc` aponta para essa pasta e mantém o nome do Worker existente.

## Atualizar o site

Edite os arquivos em `public/`, faça commit e envie para `main`. Após a integração, o Cloudflare Workers Builds publica automaticamente no mesmo Worker e domínio.

```sh
git add public
git commit -m "Update portfolio"
git push origin main
```

Comando de deploy no Cloudflare: `npx wrangler deploy`.
Não é necessário build para este site estático. Nenhuma credencial deve ser salva no repositório.

Os ZIPs locais ficam fora do controle de versão. O formulário de contato abre o aplicativo de email; não há backend de envio.
