# Sistema di Gestione Notizie  
## Documentazione Architetturale  

Il progetto è una **single-page application** sviluppata in **Angular 20** per la visualizzazione e la gestione di notizie recuperate da un’API REST:  
- `/v1/news/mobile`  
- `/v1/news/{id}/mobile`  

L’app fornisce:  
- navigazione fluida lista/dettaglio  
- ricerca  
- gestione dei preferiti  
- condivisione  

---

## Scelte architetturali principali  

- **Utilizzo di componenti standalone**  
- **Signals** per:  
  - aggiornamento automatico dei dati  
  - gestione degli stati di *loading* (con indicatore visivo)  
  - gestione degli stati di *error* (con messaggio visibile in pagina)  
- **Interceptor** per aggiungere gli header richiesti dall’API  
- **Tre Services dedicati** per la logica business:  
  - `NewsService` → interrogazione delle API, gestione della cache e degli stati  
  - `FavoritesService` → salvataggio in `localStorage` dei preferiti  
  - `ShareService` → condivisione delle notizie  
- **Gestione della cache**:  
  - *in-memory*, sia lista totale che dettaglio notizia  
  - se già caricate, blocca nuove chiamate API migliorando la performance  
- **Persistenza dei preferiti**: tramite `localStorage`  
- **Rotte di navigazione**:  
  - `/` → componente con lista delle notizie  
  - `/news/:id` → componente con dettaglio di una notizia  
- **UI/UX**:  
  - utilizzo di componenti **Angular Material**  
  - fogli di stile **SCSS** per semplicità e rapidità  

---

## Note aggiuntive

La funzionalità di **condivisione** sfrutta la **Web Share API** (`navigator.share`).  
Tale API non è supportata dal browser desktop che uso (Chrome).  
Per testarla ho utilizzato **ngrok** per esporre l’applicazione, lanciato l'app con lo script:
```bash
npm run start:ngrok
```
definito in package.json e raggiunto l'app dal **browser mobile** del mio cellulare, dove la funzionalità risulta correttamente funzionante.