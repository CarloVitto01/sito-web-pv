# sito-web-pv — istruzioni per Claude

Rispondi sempre in **italiano**. Progetto: stampe.photoandvision.it (stampe, pagamenti PayPal): frontend React/Vite in `frontend/` (porta 3000), backend Spring Boot in `backend/` (porta 8080).

## Avvio in locale

Si avvia sempre con il comando dello studio, dalla cartella del progetto:

```bash
avvia            # tutte le parti insieme; Ctrl+C ferma tutto
avvia --lista    # cosa avvia, da quale cartella, con quali .env
```

| Parte | Cartella | Comando |
|---|---|---|
| `backend` | `backend/` | `./mvnw (o mvn) spring-boot:run` |
| `sito` | `frontend/` | `npm run dev` |

`avvia` carica i `.env` giusti e in sviluppo spegne mail, Telegram e pagamenti veri: non avviare le parti a mano con valori diversi.

- Database locale (Postgres 18, `localhost:5432`): `pvstampe_db`. Copia aggiornata dalla produzione: `aggiorna-db pvstampe_db` (sovrascrive i dati locali).
- Foto e file caricati: `aggiorna-media` (li scarica dal server in `backend/data/pv-stampe/`, cartella ignorata da git).
- File `.env` (non sono su git e non vanno mai committati): `backend/.env`.

## Regole dello studio

- **In locale si usano solo il backend e il database locali.** Mai indirizzi, password o token di produzione nel codice o nelle impostazioni di sviluppo.
- **In sviluppo niente mail, Telegram o pagamenti veri**: i dati locali sono una copia di quelli reali e contengono clienti veri.
- Password e token solo nei `.env` (sul server `.env.prod`), mai nel codice, nei commit o in chat.
- **Il push sul ramo `master` va online da solo** su https://stampe.photoandvision.it/ entro circa 2 minuti (deploy automatico sul server, con ritorno alla versione precedente se il sito non risponde). Per lavori non finiti usare un ramo a parte (`git switch -c <nome>/<lavoro>`) e fare push di quello.
- Prima di iniziare `git pull`; commit piccoli e chiari; prima di un commit controllare `git status` (niente `.env`, media o cartelle di build).
- I file di produzione (`compose.prod.yml`, `.env.prod`) stanno solo sul server e non sono in questo repository: non crearne copie qui.
- Lo schema del database cambia solo con le migrazioni del progetto, mai a mano.

## Da sapere

- In locale PayPal punta alla sandbox: i pagamenti non funzionano, è voluto.
