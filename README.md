# Moje přijímačky – 5. třída

Statická PWA pro každodenní procvičování jedné matematické a jedné české úlohy.

## Publikování přes GitHub + Cloudflare Pages

1. Na GitHubu vytvoř nový veřejný nebo soukromý repozitář, například `moje-prijimacky`.
2. Nahraj do kořenové složky všechny soubory z tohoto balíčku.
3. V Cloudflare otevři **Workers & Pages → Create → Pages → Connect to Git**.
4. Vyber GitHub účet a repozitář `moje-prijimacky`.
5. Framework preset nastav na **None**.
6. Build command nech prázdný a Build output directory nastav na `/` (kořen repozitáře).
7. Klikni na **Save and Deploy**. Cloudflare vytvoří adresu `*.pages.dev`.

## Důležité limity této první verze

- Obsahuje nově vytvořené ukázkové úlohy, nikoli oficiální kopie TAU/CERMAT.
- Úlohy se vybírají z malé vestavěné sady; nejde zatím o automatické denní stahování TAU.
- Výsledky se ukládají pouze v daném prohlížeči/telefonu. Nejsou synchronizované mezi zařízeními.
- Přihlášení, sdílená databáze, notifikace a ověřené napojení na zdroj TAU nejsou zatím implementovány.

Před veřejným použitím rozšiřte a zkontrolujte banku úloh; nepoužívejte chybně formulované zadání.
